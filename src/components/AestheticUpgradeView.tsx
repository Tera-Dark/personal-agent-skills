import React, { useMemo, useState } from 'react';
import {
  Check,
  Columns2,
  Copy,
  Download,
  FileCode2,
  FlaskConical,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import {
  AB_TEST_PRESETS,
  AESTHETIC_LADDER_TIERS,
  UPGRADE_FILES,
  buildGitHubCommitBundle,
  estimateMarkdownTokens,
  validateSkillFrontmatter,
  type UpgradeFileSpec,
} from '../lib/aestheticUpgradePack';
import {
  CUPERTINO_DOC_ALIGNMENT_FILES,
  CUPERTINO_PERFECTION_TIERS,
  CUPERTINO_REPO,
  CUPERTINO_UPGRADE_FILES,
} from '../lib/cupertinoUpgradePack';
import {
  ALIGNMENT_AND_DOCS_FILES,
  MULTI_DOMAIN_UPGRADE_FILES,
} from '../lib/multiDomainPack';
import { SegmentedControl, type UndoToastItem } from './CupertinoControls';
import type { RepoManifest } from '../lib/types';

interface AestheticUpgradeViewProps {
  manifest: RepoManifest;
  onShowToast?: (toast: Omit<UndoToastItem, 'id'>) => void;
}

type PackTab = 'cupertino' | 'skills';

interface AbComparisonResult {
  oldResult: {
    prompt: string;
    aestheticNote: string;
  };
  newResult: {
    prompt: string;
    aestheticNote: string;
    keyElevations: string[];
  };
  loadedLiveOldFiles: boolean;
}

const ALL_CUPERTINO_FILES: UpgradeFileSpec[] = [
  ...CUPERTINO_UPGRADE_FILES,
  ...CUPERTINO_DOC_ALIGNMENT_FILES,
];
const ALL_SKILLS_FILES: UpgradeFileSpec[] = [
  ...UPGRADE_FILES,
  ...MULTI_DOMAIN_UPGRADE_FILES,
  ...ALIGNMENT_AND_DOCS_FILES,
];
const ALL_PACK_FILES: UpgradeFileSpec[] = [...ALL_CUPERTINO_FILES, ...ALL_SKILLS_FILES];

export function AestheticUpgradeView({ manifest, onShowToast }: AestheticUpgradeViewProps) {
  const [activePack, setActivePack] = useState<PackTab>('cupertino');
  const [selectedByPack, setSelectedByPack] = useState<Record<PackTab, string>>({
    cupertino: ALL_CUPERTINO_FILES[0].id,
    skills: ALL_SKILLS_FILES[0].id,
  });
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(ALL_PACK_FILES.map((f) => [f.id, f.upgradedContent]))
  );
  const [viewMode, setViewMode] = useState<'edit' | 'compare'>('edit');
  const [liveOriginals, setLiveOriginals] = useState<Record<string, string>>({});
  const [loadingOriginal, setLoadingOriginal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedBundle, setCopiedBundle] = useState(false);

  // Live A/B Test State (for personal-agent-skills aesthetic comparison)
  const [abBrief, setAbBrief] = useState(AB_TEST_PRESETS[0].brief);
  const [abModel, setAbModel] = useState<'nai5' | 'anima' | 'moss'>('nai5');
  const [runningAb, setRunningAb] = useState(false);
  const [abError, setAbError] = useState<string | null>(null);
  const [abResult, setAbResult] = useState<AbComparisonResult | null>(null);
  const [copiedAbPrompt, setCopiedAbPrompt] = useState<'old' | 'new' | null>(null);

  const activeFiles = activePack === 'cupertino' ? ALL_CUPERTINO_FILES : ALL_SKILLS_FILES;
  const activeRepo = activePack === 'cupertino' ? CUPERTINO_REPO : manifest.repo;
  const activeSha = activePack === 'cupertino' ? 'main' : manifest.commitSha;
  const activeShortSha = activePack === 'cupertino' ? 'main' : manifest.shortSha;

  const selectedFile = useMemo(() => {
    const targetId = selectedByPack[activePack];
    return activeFiles.find((f) => f.id === targetId) ?? activeFiles[0];
  }, [activePack, activeFiles, selectedByPack]);

  const activeDraft = drafts[selectedFile.id] ?? selectedFile.upgradedContent;
  const draftTokens = useMemo(() => estimateMarkdownTokens(activeDraft), [activeDraft]);
  const draftSizeKb = useMemo(
    () => (new Blob([activeDraft]).size / 1024).toFixed(1),
    [activeDraft]
  );
  const frontmatterCheck = useMemo(
    () =>
      selectedFile.requiresFrontmatter
        ? validateSkillFrontmatter(activeDraft)
        : { valid: true, missing: [] },
    [selectedFile.requiresFrontmatter, activeDraft]
  );

  const originalCacheKey = `${activeRepo}:${selectedFile.repoPath}`;

  const fetchLiveOriginal = async (repo: string, sha: string, repoPath: string) => {
    const cacheKey = `${repo}:${repoPath}`;
    if (liveOriginals[cacheKey]) return;
    setLoadingOriginal(true);
    try {
      const response = await fetch('/api/repo/slices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo,
          sha,
          paths: [{ label: repoPath, path: repoPath }],
        }),
      });
      const data = await response.json();
      const first = data?.slices?.[0];
      if (first?.loaded) {
        setLiveOriginals((prev) => ({ ...prev, [cacheKey]: first.content }));
      } else {
        setLiveOriginals((prev) => ({
          ...prev,
          [cacheKey]:
            '（该文件为本次全新补全/新增模块，GitHub 现网仓库尚无旧版，可直接新建路径并提交生效。）',
        }));
      }
    } catch {
      setLiveOriginals((prev) => ({
        ...prev,
        [cacheKey]: '（网络请求失败，暂未读取到现网原版，请稍后重试）',
      }));
    } finally {
      setLoadingOriginal(false);
    }
  };

  const handleSwitchPack = async (nextPack: PackTab) => {
    setActivePack(nextPack);
    setCopiedBundle(false);
    if (viewMode === 'compare') {
      const files = nextPack === 'cupertino' ? ALL_CUPERTINO_FILES : ALL_SKILLS_FILES;
      const target = files.find((f) => f.id === selectedByPack[nextPack]) ?? files[0];
      await fetchLiveOriginal(
        nextPack === 'cupertino' ? CUPERTINO_REPO : manifest.repo,
        nextPack === 'cupertino' ? 'main' : manifest.commitSha,
        target.repoPath
      );
    }
  };

  const handleToggleCompare = async (nextMode: 'edit' | 'compare') => {
    setViewMode(nextMode);
    if (nextMode === 'compare') {
      await fetchLiveOriginal(activeRepo, activeSha, selectedFile.repoPath);
    }
  };

  const handleSelectFile = async (id: string) => {
    setSelectedByPack((prev) => ({ ...prev, [activePack]: id }));
    const target = activeFiles.find((f) => f.id === id);
    if (target && viewMode === 'compare') {
      await fetchLiveOriginal(activeRepo, activeSha, target.repoPath);
    }
  };

  const handleRevertDraft = () => {
    const previousDraft = activeDraft;
    const fileId = selectedFile.id;
    setDrafts((prev) => ({
      ...prev,
      [fileId]: selectedFile.upgradedContent,
    }));
    onShowToast?.({
      message: `已将 ${selectedFile.title} 还原为建议稿`,
      undoLabel: '撤销还原',
      onUndo: () => {
        setDrafts((prev) => ({ ...prev, [fileId]: previousDraft }));
      },
    });
  };

  const handleCopyFile = async () => {
    try {
      await navigator.clipboard.writeText(activeDraft);
      setCopiedId(selectedFile.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadSingleFile = () => {
    const filename = selectedFile.repoPath.split('/').pop() || 'SKILL.md';
    const mime = filename.endsWith('.css')
      ? 'text/css;charset=utf-8'
      : filename.endsWith('.json')
        ? 'application/json;charset=utf-8'
        : filename.endsWith('.tsx') || filename.endsWith('.py')
          ? 'text/plain;charset=utf-8'
          : 'text/markdown;charset=utf-8';
    const blob = new Blob([activeDraft], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const buildCurrentBundle = () => {
    const payload = activeFiles.map((f) => ({
      repoPath: f.repoPath,
      content: drafts[f.id] ?? f.upgradedContent,
    }));
    if (activePack === 'cupertino') {
      return buildGitHubCommitBundle(payload, {
        title: 'Tera-Dark/cupertino-craft · v2.1 满分补全与文档对齐提交包（7 份）',
        repoUrl: `https://github.com/${CUPERTINO_REPO}`,
        commands: [
          'git add README.md cupertino-craft/',
          'git commit -m "feat: v2.1 perfection pack, unified tokens, starter component & README alignment"',
          'git push',
        ],
      });
    }
    return buildGitHubCommitBundle(payload, {
      title: 'Tera-Dark/personal-agent-skills · v8.5 美学跃迁、四域专辑与 CI 全对齐提交包（18 份）',
      repoUrl: `https://github.com/${manifest.repo}`,
      commands: [
        'python3 scripts/validate_skills.py',
        'python3 scripts/build.py',
        'python3 scripts/validate_skills.py --check-bundle',
        "python3 -m unittest discover -s tests -p 'test_*.py' -v",
        'git add -A && git commit -m "feat: v8.5 aesthetic elevation, 4-domain prompt album, map & README sync" && git push',
      ],
    });
  };

  const handleCopyFullBundle = async () => {
    const bundle = buildCurrentBundle();
    try {
      await navigator.clipboard.writeText(bundle);
      setCopiedBundle(true);
      setTimeout(() => setCopiedBundle(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleDownloadFullBundle = () => {
    const bundle = buildCurrentBundle();
    const blob = new Blob([bundle], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      activePack === 'cupertino'
        ? 'cupertino-craft-v2.1-perfection-pack.md'
        : 'personal-agent-skills-v8.5-multi-domain-upgrade.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRunAbTest = async () => {
    if (!abBrief.trim()) {
      setAbError('请输入一条测试需求，或点击上方对比预设。');
      return;
    }
    setAbError(null);
    setRunningAb(true);
    try {
      const response = await fetch('/api/upgrade/ab-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          brief: abBrief.trim(),
          targetModel: abModel,
          upgradedSmallArtist: drafts['small-artist-brain'],
          upgradedDirector: drafts['aesthetic-director-core'],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'A/B 对比运行失败');
      }
      setAbResult(data);
    } catch (err) {
      setAbError(err instanceof Error ? err.message : '对比请求出错，请稍后重试');
    } finally {
      setRunningAb(false);
    }
  };

  const handleCopyAb = async (side: 'old' | 'new', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAbPrompt(side);
      setTimeout(() => setCopiedAbPrompt(null), 1800);
    } catch {
      // ignore
    }
  };

  const isDirty = activeDraft !== selectedFile.upgradedContent;
  const activeTiers =
    activePack === 'cupertino' ? CUPERTINO_PERFECTION_TIERS : AESTHETIC_LADDER_TIERS;

  const renderFileTabButton = (file: UpgradeFileSpec) => {
    const active = file.id === selectedFile.id;
    const tokens = estimateMarkdownTokens(drafts[file.id] ?? file.upgradedContent);
    return (
      <button
        key={file.id}
        type="button"
        role="tab"
        aria-selected={active}
        onClick={() => handleSelectFile(file.id)}
        className={`w-full text-left px-3 py-2.5 rounded-[10px] transition-colors duration-150 cursor-pointer apple-focus ${
          active ? 'bg-[var(--accent-tint)]' : 'hover:bg-[var(--separator-hairline)]'
        }`}
      >
        <div
          className={`text-[13px] font-semibold leading-snug ${
            active ? 'text-[var(--accent)]' : 'text-[var(--label-primary)]'
          }`}
        >
          {file.title}
        </div>
        <div className="text-[11px] font-mono text-[var(--label-tertiary)] truncate mt-0.5">
          {file.repoPath}
        </div>
        <div className="text-[11px] text-[var(--label-tertiary)] mt-0.5 tabular-nums">
          {file.tierLabel} · ~{tokens.toLocaleString()} tokens
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Pack Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          layoutId="upgrade-repo-pack"
          ariaLabel="选择目标 GitHub 仓库升级包"
          value={activePack}
          onChange={handleSwitchPack}
          options={[
            {
              id: 'cupertino',
              label: `cupertino-craft · v2.1 满分提交包 (${ALL_CUPERTINO_FILES.length} 份)`,
            },
            {
              id: 'skills',
              label: `personal-agent-skills · v8.5 全对齐包 (${ALL_SKILLS_FILES.length} 份)`,
            },
          ]}
        />
        <span className="text-xs text-[var(--label-tertiary)] tabular-nums">
          {activeRepo} · 基准 {activeShortSha}
        </span>
      </div>

      {/* Open Canvas Page Header */}
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-[68ch] space-y-2">
          <div className="text-xs font-medium text-[var(--label-tertiary)] tabular-nums">
            {activePack === 'cupertino'
              ? '直击 4 项初学者痛点 + 双 README 同步 · 共 7 份即刻可提交文件'
              : '6 份美学跃迁 + 7 份四域专辑 + 5 份地图/README/harness/CI 对齐 · 共 18 份全绿提交包'}
          </div>
          <h1 className="apple-page-title">
            {activePack === 'cupertino'
              ? 'Cupertino Craft v2.1 满分补全包'
              : 'Personal Agent Skills v8.5 多域提示词专辑'}
          </h1>
          <p className="text-[14.5px] text-[var(--label-secondary)] leading-[1.65]">
            {activePack === 'cupertino' ? (
              <>
                逐项补齐初学者实测发现的 4 个短板：新增{' '}
                <span className="font-medium text-[var(--label-primary)]">~9KB 网页极速直粘版</span>
                、统一{' '}
                <code className="font-mono text-[12.5px] text-[var(--label-primary)] bg-[var(--surface-grouped)] px-1.5 py-0.5 rounded-[6px]">
                  --surface-*
                </code>{' '}
                与 Tailwind v4 语义类、将零依赖 CSS 曲线升格为默认动效，并附带 5 分钟抄作业参考组件。
              </>
            ) : (
              <>
                在保留直接甩 GitHub 链接给网页端 AI 即读的基础上，将仓库进化为覆盖
                <span className="font-medium text-[var(--label-primary)]">
                  「AI 绘画 · 电影感视频脚本 · 游戏文档开发 · AI 音乐提示词」
                </span>
                的个人多轮动态提示词专辑，写回后运行{' '}
                <code className="font-mono text-[12.5px] text-[var(--label-primary)] bg-[var(--surface-grouped)] px-1.5 py-0.5 rounded-[6px]">
                  python3 scripts/build.py
                </code>{' '}
                即可全量生效。
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyFullBundle}
            className="apple-btn-secondary apple-focus inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedBundle ? (
              <Check className="w-3.5 h-3.5 text-[var(--semantic-green)]" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[var(--label-secondary)]" aria-hidden="true" />
            )}
            <span>
              {copiedBundle ? `已复制 ${activeFiles.length} 份文件合集` : '复制当前全量包'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleDownloadFullBundle}
            className="apple-btn-primary apple-focus inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>下载当前全量包</span>
          </button>
        </div>
      </header>

      {/* Section 1: 4-Column Elevation / Fix Ladder */}
      <section className="space-y-2.5">
        <div className="apple-section-kicker">
          {activePack === 'cupertino' ? '四项初学者痛点 → 10 分满分闭环' : '四阶美学与多域专辑跃迁路径'}
        </div>
        <div className="apple-surface overflow-hidden grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--separator-hairline)]">
          {activeTiers.map((item) => (
            <div key={item.tier} className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-[11.5px] font-mono text-[var(--accent)] font-medium break-words">
                  {item.tier} · {item.targetFiles}
                </div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--label-primary)] leading-snug">
                  {item.title}
                </h2>
                <p className="text-[12.5px] text-[var(--label-secondary)] leading-relaxed">
                  <span className="font-medium text-[var(--label-primary)]">
                    {activePack === 'cupertino' ? '原痛点：' : '旧版卡点：'}
                  </span>
                  {item.before}
                </p>
              </div>
              <p className="text-[12.5px] text-[var(--label-primary)] leading-relaxed pt-3 border-t border-[var(--separator-hairline)]">
                <span className="font-semibold text-[var(--accent)]">
                  {activePack === 'cupertino' ? 'v2.1 满分修复：' : 'v8.5 跃迁：'}
                </span>
                {item.after}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Unified macOS Split File Inspector + Live GitHub Diff */}
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="text-[13px] font-medium text-[var(--label-secondary)]">
            待写回 {activeRepo} 的文件 · 共 {activeFiles.length} 份
          </div>
          <div className="text-xs text-[var(--label-tertiary)] tabular-nums">
            现网对比源 {activeRepo}@{activeShortSha}
          </div>
        </div>

        <div className="apple-surface overflow-hidden grid grid-cols-1 lg:grid-cols-[288px_minmax(0,1fr)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--separator-hairline)]">
          {/* Left File Rail */}
          <div className="bg-[var(--surface-secondary)] flex flex-col justify-between">
            <div
              className="p-3 space-y-0.5 max-h-[560px] overflow-y-auto"
              role="tablist"
              aria-label="升级文件列表"
            >
              {activePack === 'cupertino' ? (
                <>
                  <div className="px-3 pt-1 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
                    四痛点满分补全 · {CUPERTINO_UPGRADE_FILES.length} 份
                  </div>
                  {CUPERTINO_UPGRADE_FILES.map(renderFileTabButton)}
                  <div className="mx-3 my-2.5 h-px bg-[var(--separator-hairline)]" />
                  <div className="px-3 pt-1 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
                    README 与目录地图对齐 · {CUPERTINO_DOC_ALIGNMENT_FILES.length} 份
                  </div>
                  {CUPERTINO_DOC_ALIGNMENT_FILES.map(renderFileTabButton)}
                </>
              ) : (
                <>
                  <div className="px-3 pt-1 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
                    审美跃迁与核心松绑 · {UPGRADE_FILES.length} 份
                  </div>
                  {UPGRADE_FILES.map(renderFileTabButton)}
                  <div className="mx-3 my-2.5 h-px bg-[var(--separator-hairline)]" />
                  <div className="px-3 pt-1 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
                    绘/影/游/乐多域专辑 · {MULTI_DOMAIN_UPGRADE_FILES.length} 份
                  </div>
                  {MULTI_DOMAIN_UPGRADE_FILES.map(renderFileTabButton)}
                  <div className="mx-3 my-2.5 h-px bg-[var(--separator-hairline)]" />
                  <div className="px-3 pt-1 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
                    README、项目地图与 CI 对齐 · {ALIGNMENT_AND_DOCS_FILES.length} 份
                  </div>
                  {ALIGNMENT_AND_DOCS_FILES.map(renderFileTabButton)}
                </>
              )}
            </div>

            {/* Integrated Commit Command Block */}
            <div className="p-4 border-t border-[var(--separator-hairline)] space-y-2">
              <div className="text-xs font-medium text-[var(--label-secondary)]">
                回写仓库校验与推送命令
              </div>
              <pre className="font-mono text-[11px] bg-[var(--surface-code)] text-[var(--surface-code-ink)] p-3 rounded-[10px] overflow-x-auto leading-relaxed">
                {activePack === 'cupertino'
                  ? `git add README.md cupertino-craft/
git commit -m "feat: v2.1 perfection & README"
git push`
                  : `python3 scripts/validate_skills.py
python3 scripts/build.py
python3 -m unittest discover -s tests -p 'test_*.py'
git commit -am "feat: v8.5 multi-domain & docs"
git push`}
              </pre>
            </div>
          </div>

          {/* Right Workspace */}
          <div className="p-6 space-y-5 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--label-tertiary)] font-mono">
                  <FileCode2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate text-[var(--label-primary)] font-medium">
                    {selectedFile.repoPath}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {draftSizeKb} KB · ~{draftTokens.toLocaleString()} tokens
                  </span>
                  {selectedFile.requiresFrontmatter && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-sans font-medium ${
                          frontmatterCheck.valid
                            ? 'text-[var(--semantic-green)]'
                            : 'text-[var(--semantic-red)]'
                        }`}
                      >
                        {frontmatterCheck.valid
                          ? 'Frontmatter 契约通过'
                          : `缺少字段: ${frontmatterCheck.missing.join(', ')}`}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[13px] text-[var(--label-secondary)] leading-relaxed max-w-[66ch]">
                  {selectedFile.oldVersionSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <SegmentedControl
                  layoutId="upgrade-view-mode"
                  ariaLabel="编辑或对比视图切换"
                  compact
                  value={viewMode}
                  onChange={handleToggleCompare}
                  options={[
                    { id: 'edit', label: '编辑升级版' },
                    {
                      id: 'compare',
                      label: '对比 GitHub 现网原版',
                      icon: <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />,
                    },
                  ]}
                />

                <button
                  type="button"
                  onClick={handleCopyFile}
                  className="apple-btn-subtle apple-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === selectedFile.id ? (
                    <Check className="w-3.5 h-3.5 text-[var(--semantic-green)]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--label-secondary)]" aria-hidden="true" />
                  )}
                  <span>{copiedId === selectedFile.id ? '已复制' : '复制本文件'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSingleFile}
                  aria-label={`下载 ${selectedFile.repoPath}`}
                  className="apple-btn-secondary apple-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--label-secondary)]" aria-hidden="true" />
                  <span>下载</span>
                </button>
              </div>
            </div>

            {/* Unboxed Key Upgrades separated by hairlines */}
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 py-3.5 border-y border-[var(--separator-hairline)] text-[12.5px] text-[var(--label-secondary)] leading-relaxed">
              {selectedFile.upgradeHighlights.map((point, idx) => (
                <li key={idx} className="space-y-1">
                  <span className="text-[11px] font-medium text-[var(--accent)] tabular-nums">
                    升级要点 {idx + 1}
                  </span>
                  <div className="text-[var(--label-primary)]">{point}</div>
                </li>
              ))}
            </ul>

            {/* Editor or Side-by-Side Original vs Upgraded */}
            {viewMode === 'edit' ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="upgrade-file-editor"
                    className="font-medium text-[var(--label-secondary)]"
                  >
                    {activePack === 'cupertino'
                      ? 'v2.1 满分补全版源码（可直接微调后复制或打包提交）'
                      : 'v8.5 升级版源码（可直接按个人喜好微调，下方 A/B 实验室实时生效）'}
                  </label>
                  <button
                    type="button"
                    onClick={handleRevertDraft}
                    disabled={!isDirty}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] disabled:text-[var(--label-quaternary)] disabled:cursor-not-allowed cursor-pointer transition-colors apple-focus rounded px-1.5 py-0.5"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>还原建议稿</span>
                  </button>
                </div>
                <textarea
                  id="upgrade-file-editor"
                  rows={18}
                  value={activeDraft}
                  onChange={(e) =>
                    setDrafts((prev) => ({ ...prev, [selectedFile.id]: e.target.value }))
                  }
                  className="apple-input w-full p-4 font-mono text-[12.5px] leading-[1.65]"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
                <div className="space-y-2 min-w-0 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-[var(--label-secondary)]">
                    <span className="font-medium">
                      GitHub 现网原版（{activeRepo}@{activeShortSha}）
                    </span>
                    {loadingOriginal && (
                      <span className="text-[var(--accent)]">正在拉取原版...</span>
                    )}
                  </div>
                  <pre className="h-[430px] overflow-auto rounded-[12px] border border-[var(--separator-hairline)] bg-[var(--surface-secondary)] p-4 font-mono text-[12px] leading-[1.65] text-[var(--label-secondary)] whitespace-pre-wrap break-words">
                    {liveOriginals[originalCacheKey] ||
                      (loadingOriginal ? '正在从 GitHub 读取现网原版...' : '点击刷新读取现网原版')}
                  </pre>
                </div>
                <div className="space-y-2 min-w-0 flex flex-col">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--label-primary)]">
                      {activePack === 'cupertino'
                        ? 'v2.1 满分补全版（可直接新建/覆盖）'
                        : 'v8.5 多域美学跃迁版（放权创意 + 轻量即读）'}
                    </span>
                    <span className="text-[var(--semantic-green)] font-medium">可提交</span>
                  </div>
                  <pre className="h-[430px] overflow-auto rounded-[12px] border border-[var(--accent-border)] bg-[var(--surface-primary)] p-4 font-mono text-[12px] leading-[1.65] text-[var(--label-primary)] whitespace-pre-wrap break-words">
                    {activeDraft}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Live A/B Aesthetic Comparison Lab (shown on personal-agent-skills pack) */}
      {activePack === 'skills' && (
        <section className="space-y-2.5">
          <div className="apple-section-kicker">
            实测 A/B 审美对比实验室 · GitHub 现网旧版 vs v8.5 升级版
          </div>
          <div className="apple-surface p-6 space-y-5">
            <div className="space-y-1 max-w-[68ch]">
              <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--label-primary)]">
                推送前实测出词差距
              </h2>
              <p className="text-[13px] text-[var(--label-secondary)] leading-relaxed">
                用同一条需求让模型分别按「你仓库现网旧版 Skill」与「v8.5 小画师六感 + 美学总监」出词，直观验收审美跃迁。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[var(--label-tertiary)] mr-0.5">实测场景</span>
              {AB_TEST_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setAbBrief(preset.brief);
                    setAbModel(preset.targetModel);
                  }}
                  className="apple-btn-subtle apple-focus px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ab-brief-input"
                className="block text-xs font-medium text-[var(--label-secondary)]"
              >
                对比测试需求
              </label>
              <textarea
                id="ab-brief-input"
                rows={2}
                value={abBrief}
                onChange={(e) => setAbBrief(e.target.value)}
                className="apple-input w-full px-3.5 py-2.5 text-[14px] leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <SegmentedControl
                layoutId="ab-model-selector"
                ariaLabel="A/B 测试目标模型"
                value={abModel}
                onChange={setAbModel}
                options={[
                  { id: 'nai5', label: 'NAI5' },
                  { id: 'anima', label: 'Anima' },
                  { id: 'moss', label: 'MOSS' },
                ]}
              />

              <button
                type="button"
                onClick={handleRunAbTest}
                disabled={runningAb}
                className="apple-btn-primary apple-focus inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {runningAb ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{runningAb ? '正在实时双路出词对比...' : '运行旧版 vs v8.5 实测对比'}</span>
              </button>
            </div>

            {abError && (
              <div
                role="alert"
                className="p-3.5 rounded-[10px] bg-[var(--semantic-red-tint)] text-xs text-[var(--semantic-red)] font-medium"
              >
                {abError}
              </div>
            )}

            {abResult && (
              <div className="space-y-5 pt-5 border-t border-[var(--separator-hairline)]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  <div className="space-y-3 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-[var(--label-secondary)]">
                        A · 现网旧版 GitHub Skill 出词
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyAb('old', abResult.oldResult.prompt)}
                        className="text-xs font-medium text-[var(--label-secondary)] hover:text-[var(--label-primary)] cursor-pointer apple-focus rounded px-1.5 py-0.5"
                      >
                        {copiedAbPrompt === 'old' ? '已复制' : '复制 A'}
                      </button>
                    </div>
                    <div className="flex-1 p-4 rounded-[12px] bg-[var(--surface-secondary)] border border-[var(--separator-hairline)] font-mono text-[12px] leading-[1.65] text-[var(--label-secondary)] whitespace-pre-wrap">
                      {abResult.oldResult.prompt}
                    </div>
                    <p className="text-xs text-[var(--label-secondary)] leading-relaxed">
                      {abResult.oldResult.aestheticNote}
                    </p>
                  </div>

                  <div className="space-y-3 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-[var(--accent)]">
                        B · v8.5 升级版（真·小画师六感 + 创意放权）
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyAb('new', abResult.newResult.prompt)}
                        className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer apple-focus rounded px-1.5 py-0.5"
                      >
                        {copiedAbPrompt === 'new' ? '已复制' : '复制 B'}
                      </button>
                    </div>
                    <div className="flex-1 p-4 rounded-[12px] bg-[var(--surface-code)] font-mono text-[12px] leading-[1.65] text-[var(--surface-code-ink)] whitespace-pre-wrap">
                      {abResult.newResult.prompt}
                    </div>
                    <p className="text-xs text-[var(--label-primary)] leading-relaxed">
                      {abResult.newResult.aestheticNote}
                    </p>
                  </div>
                </div>

                {abResult.newResult.keyElevations.length > 0 && (
                  <div className="pt-4 border-t border-[var(--separator-hairline)] space-y-2 text-xs">
                    <div className="font-semibold text-[var(--label-primary)]">
                      本次审美跃迁差异亮点
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[var(--label-secondary)] leading-relaxed">
                      {abResult.newResult.keyElevations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
