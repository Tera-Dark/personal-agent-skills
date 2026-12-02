import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Film,
  Gamepad2,
  Image as ImageIcon,
  Lock,
  Music,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Trash2,
  Wand2,
} from 'lucide-react';
import { analyzePromptIntent, calculateTokenBudget } from '../lib/routerEngine';
import { validatePromptOutput } from '../lib/outputContract';
import { CREATIVE_DOMAINS } from '../lib/multiDomainPack';
import { SegmentedControl } from './CupertinoControls';
import type {
  CompileMode,
  CompiledPromptResult,
  CreativeDomain,
  DesignLock,
  RepoManifest,
  TagVerificationResult,
  TargetModel,
  TaskPackId,
} from '../lib/types';

interface PromptStudioViewProps {
  manifest: RepoManifest;
  domain: CreativeDomain;
  onChangeDomain: (next: CreativeDomain) => void;
  brief: string;
  setBrief: (val: string) => void;
  targetModel: TargetModel;
  setTargetModel: (val: TargetModel) => void;
  taskPack: TaskPackId;
  setTaskPack: (val: TaskPackId) => void;
  mode: CompileMode;
  setMode: (val: CompileMode) => void;
  aestheticModules: string[];
  setAestheticModules: React.Dispatch<React.SetStateAction<string[]>>;
  includeFixedNai5Meta: boolean;
  setIncludeFixedNai5Meta: (val: boolean) => void;
  locks: DesignLock[];
  onToggleLock: (id: string) => void;
  onAddLock: (category: DesignLock['category'], label: string) => void;
  onRemoveLock: (id: string) => void;
  onJumpToLauncher: () => void;
}

const TASK_PACK_OPTIONS: Array<{ id: TaskPackId; label: string }> = [
  { id: 'portrait', label: '肖像 / 人设' },
  { id: 'cinematic-duo', label: '双人电影感' },
  { id: 'concept-poster', label: '概念海报' },
  { id: 'fast-variant', label: '单变量微调' },
];

const MODE_OPTIONS: Array<{ id: CompileMode; label: string }> = [
  { id: 'FULL_CREATIVE', label: 'Full Creative' },
  { id: 'FAST_VARIANT', label: 'Fast Variant' },
  { id: 'PROMPT_ONLY', label: 'Prompt Only' },
];

const AESTHETIC_OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'small-artist-brain', label: '小画师审美' },
  { id: 'japanese-cinematic-composition', label: '日系电影构图' },
  { id: 'editorial-layout-design', label: '编辑式排版' },
  { id: 'character-design-engine', label: '角色服设工程' },
  { id: 'aesthetic-director-core', label: '审美总监核心' },
];

const LOCK_CATEGORY_LABEL: Record<DesignLock['category'], string> = {
  identity: '核心身份 / 主题',
  outfit: '服设 / 视觉锚点',
  composition: '构图 / 运镜 / 结构',
  tag: '已核验标签 / 音色',
  avoid: '规避禁区',
};

const BRIEF_TRIAD_LABELS: Record<CreativeDomain, [string, string, string]> = {
  image: ['画面核心命题', '机位与空间留白', '光源色块与材质'],
  video: ['镜头情绪气压', '物理运镜与三拍节拍', '动态光影与环境声景'],
  game: ['核心玩家幻想', '三层循环与系统骨架', '资源张力与 MVP 边界'],
  music: ['听觉情绪与温度', '律动 BPM 与能量弧线', '核心音色与混音空间'],
};

const BRIEF_INPUT_LABELS: Record<CreativeDomain, string> = {
  image: '画面与角色需求（用自然中文直接描述）',
  video: '镜头场景、角色情绪与运镜需求（自然中文描述）',
  game: '游戏灵感、系统边界或世界观设定需求（自然中文描述）',
  music: '音乐氛围、参考情境、乐器或人声偏好（自然中文描述）',
};

export function PromptStudioView({
  manifest,
  domain,
  onChangeDomain,
  brief,
  setBrief,
  targetModel,
  setTargetModel,
  taskPack,
  setTaskPack,
  mode,
  setMode,
  aestheticModules,
  setAestheticModules,
  includeFixedNai5Meta,
  setIncludeFixedNai5Meta,
  locks,
  onToggleLock,
  onAddLock,
  onRemoveLock,
  onJumpToLauncher,
}: PromptStudioViewProps) {
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileError, setCompileError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<CompiledPromptResult | null>(null);
  const [history, setHistory] = useState<CompiledPromptResult[]>([]);
  const [fastDelta, setFastDelta] = useState('');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [verifyingTags, setVerifyingTags] = useState(false);
  const [verifiedTagResults, setVerifiedTagResults] = useState<TagVerificationResult[] | null>(
    null
  );

  const [newLockCategory, setNewLockCategory] = useState<DesignLock['category']>('outfit');
  const [newLockLabel, setNewLockLabel] = useState('');

  const domainConfig = CREATIVE_DOMAINS[domain];
  const isImageDomain = domain === 'image';

  const routeRecommendation = useMemo(
    () => analyzePromptIntent(brief, targetModel, taskPack),
    [brief, targetModel, taskPack]
  );

  const hasRouteDiff = useMemo(() => {
    if (!isImageDomain || !brief.trim()) return false;
    const sameModules =
      routeRecommendation.aestheticModules.length === aestheticModules.length &&
      routeRecommendation.aestheticModules.every((m) => aestheticModules.includes(m));
    return (
      routeRecommendation.targetModel !== targetModel ||
      routeRecommendation.taskPack !== taskPack ||
      routeRecommendation.mode !== mode ||
      !sameModules
    );
  }, [isImageDomain, brief, routeRecommendation, targetModel, taskPack, mode, aestheticModules]);

  const tokenBudget = useMemo(
    () =>
      calculateTokenBudget(
        manifest,
        taskPack,
        targetModel,
        isImageDomain ? aestheticModules : []
      ),
    [manifest, taskPack, targetModel, isImageDomain, aestheticModules]
  );

  const contractChecks = useMemo(() => {
    if (!currentResult || !isImageDomain) return [];
    return validatePromptOutput(currentResult.promptBlock, {
      targetModel: currentResult.targetModel,
      includeFixedNai5Meta,
      multiCharacter: currentResult.taskPack === 'cinematic-duo',
      locks,
    });
  }, [currentResult, isImageDomain, includeFixedNai5Meta, locks]);

  const applyRecommendedRoute = () => {
    setTargetModel(routeRecommendation.targetModel);
    setTaskPack(routeRecommendation.taskPack);
    setMode(routeRecommendation.mode);
    setAestheticModules(routeRecommendation.aestheticModules);
  };

  const toggleAesthetic = (id: string) => {
    setAestheticModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectPreset = (preset: (typeof domainConfig.presets)[number]) => {
    setBrief(preset.brief);
    setTargetModel(preset.targetModel);
    setTaskPack(preset.taskPack);
    if (isImageDomain) {
      const rec = analyzePromptIntent(preset.brief, preset.targetModel, preset.taskPack);
      setMode(rec.mode);
      setAestheticModules(rec.aestheticModules);
    }
  };

  const runCompile = async (isVariant = false) => {
    if (isVariant && !fastDelta.trim()) {
      setCompileError('请输入本轮要动态微调的单一变量（例如：只把氛围/运镜/难度/配器调整一点）。');
      return;
    }
    if (!isVariant && !brief.trim()) {
      setCompileError('请先输入你的创作需求，或点击上方常用场景预设。');
      return;
    }

    setCompileError(null);
    setIsCompiling(true);
    setVerifiedTagResults(null);

    const effectiveMode: CompileMode = isVariant ? 'FAST_VARIANT' : mode;
    const effectiveTaskPack: TaskPackId = isVariant
      ? isImageDomain
        ? 'fast-variant'
        : domainConfig.defaultTaskPack
      : taskPack;

    try {
      const response = await fetch('/api/prompt/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          domain,
          brief,
          targetModel,
          taskPack: effectiveTaskPack,
          mode: effectiveMode,
          aestheticModules: isImageDomain ? aestheticModules : [],
          locks,
          includeFixedNai5Meta,
          multiCharacter:
            isImageDomain && (taskPack === 'cinematic-duo' || routeRecommendation.multiCharacter),
          previousPrompt: isVariant && currentResult ? currentResult.promptBlock : '',
          fastVariantDelta: isVariant ? fastDelta.trim() : '',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '提示词编译失败');
      }

      const nextResult: CompiledPromptResult = {
        id: `compile-${Date.now()}`,
        createdAt: new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        brief: isVariant ? `[多轮微调] ${fastDelta.trim()}` : brief.trim(),
        targetModel,
        taskPack: effectiveTaskPack,
        mode: effectiveMode,
        promptBlock: data.promptBlock,
        visualBrief: data.visualBrief,
        candidateTags: data.candidateTags || [],
        appliedModules: data.appliedModules || [],
        iterationTip: data.iterationTip || '',
        usedLiveContext: Boolean(data.usedLiveContext),
      };

      setCurrentResult(nextResult);
      setHistory((prev) => [nextResult, ...prev].slice(0, 12));
      if (isVariant) {
        setFastDelta('');
      }
    } catch (error) {
      setCompileError(error instanceof Error ? error.message : '编译请求出错，请稍后重试');
    } finally {
      setIsCompiling(false);
    }
  };

  const handleCopyPrompt = async () => {
    if (!currentResult) return;
    try {
      await navigator.clipboard.writeText(currentResult.promptBlock);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCompileError('浏览器剪贴板受限，请手动选中上方内容复制。');
    }
  };

  const handleVerifyCandidateTags = async () => {
    if (!currentResult || currentResult.candidateTags.length === 0) return;
    setVerifyingTags(true);
    try {
      const response = await fetch('/api/tags/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          tags: currentResult.candidateTags,
        }),
      });
      const data = await response.json();
      if (response.ok && Array.isArray(data.results)) {
        setVerifiedTagResults(data.results);
      }
    } finally {
      setVerifyingTags(false);
    }
  };

  const handleCreateLock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLockLabel.trim()) return;
    onAddLock(newLockCategory, newLockLabel.trim());
    setNewLockLabel('');
  };

  const triadLabels = BRIEF_TRIAD_LABELS[domain];

  return (
    <div className="space-y-7">
      {/* 4-Domain Personal Prompt Album Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          layoutId="creative-domain-album"
          ariaLabel="选择个人提示词专辑创作域"
          value={domain}
          onChange={onChangeDomain}
          options={[
            {
              id: 'image',
              label: 'AI 绘画',
              icon: <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />,
            },
            {
              id: 'video',
              label: '视频脚本',
              icon: <Film className="w-3.5 h-3.5" aria-hidden="true" />,
            },
            {
              id: 'game',
              label: '游戏文档',
              icon: <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />,
            },
            {
              id: 'music',
              label: 'AI 音乐',
              icon: <Music className="w-3.5 h-3.5" aria-hidden="true" />,
            },
          ]}
        />
        <span className="text-xs text-[var(--label-tertiary)] tabular-nums">
          预计按需上下文 {tokenBudget.totalPackTokens.toLocaleString()} tokens · 节省{' '}
          {tokenBudget.savedPercent}%
        </span>
      </div>

      {/* Open Canvas Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-[66ch]">
          <div className="text-xs font-medium text-[var(--label-tertiary)]">
            个人多轮动态提示词专辑 · {domainConfig.label}
          </div>
          <h1 className="apple-page-title">{domainConfig.label}工作台</h1>
          <p className="text-[14px] text-[var(--label-secondary)] leading-relaxed">
            {domainConfig.tagline}
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onJumpToLauncher}
            className="apple-btn-secondary apple-focus px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            导出至网页端 AI
          </button>
          <button
            type="button"
            onClick={() => runCompile(false)}
            disabled={isCompiling}
            className="apple-btn-primary apple-focus inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isCompiling ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isCompiling ? '正在按专辑规范编译...' : '编译本轮内容'}</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_328px] gap-7 items-start">
        {/* Main Compilation Column */}
        <div className="space-y-7 min-w-0">
          {/* Composer Grouped Surface */}
          <section className="apple-surface p-6 space-y-5">
            {/* Domain Preset Quick Fillers */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[var(--label-tertiary)] mr-0.5">常用模板</span>
              {domainConfig.presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className="apple-btn-subtle apple-focus px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Brief Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="prompt-brief-input"
                  className="block text-xs font-medium text-[var(--label-secondary)]"
                >
                  {BRIEF_INPUT_LABELS[domain]}
                </label>
                <span className="text-[11px] text-[var(--label-tertiary)] hidden sm:inline">
                  Ctrl / ⌘ + Enter 快捷编译
                </span>
              </div>
              <textarea
                id="prompt-brief-input"
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    runCompile(false);
                  }
                }}
                placeholder={domainConfig.placeholder}
                className="apple-input w-full px-3.5 py-2.5 text-[14px] leading-relaxed resize-y"
              />
            </div>

            {/* Smart Route Recommendation Bar (Image Domain) */}
            {hasRouteDiff && (
              <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-3.5 rounded-[10px] bg-[var(--accent-tint)] text-xs">
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="font-medium text-[var(--label-primary)]">
                    检测到更匹配的路由：{routeRecommendation.targetModel.toUpperCase()} ·{' '}
                    {routeRecommendation.taskPack} · {routeRecommendation.mode}
                    {routeRecommendation.aestheticModules.length > 0
                      ? ` · ${routeRecommendation.aestheticModules.join(' / ')}`
                      : ''}
                  </div>
                  <div className="text-[var(--label-secondary)] truncate">
                    {routeRecommendation.reasons[0]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={applyRecommendedRoute}
                  className="apple-btn-secondary apple-focus px-3 py-1.5 text-xs font-medium text-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  一键采纳路由
                </button>
              </div>
            )}

            {/* Structured Controls with Apple Segmented Controls */}
            <div className="space-y-4 pt-2 border-t border-[var(--separator-hairline)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[var(--label-secondary)]">
                  {domain === 'game' ? '文档交付类型' : '目标引擎 / 规格'}
                </span>
                <SegmentedControl
                  layoutId={`studio-target-model-${domain}`}
                  ariaLabel="选择目标引擎或交付规格"
                  compact
                  value={targetModel}
                  onChange={setTargetModel}
                  options={domainConfig.targets}
                />
              </div>

              {isImageDomain && (
                <>
                  <div className="h-px bg-[var(--separator-hairline)]" />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[var(--label-secondary)]">
                      L2 任务卡
                    </span>
                    <SegmentedControl
                      layoutId="studio-task-pack"
                      ariaLabel="L2 任务卡"
                      compact
                      value={taskPack}
                      onChange={setTaskPack}
                      options={TASK_PACK_OPTIONS}
                    />
                  </div>
                </>
              )}

              <div className="h-px bg-[var(--separator-hairline)]" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[var(--label-secondary)]">
                  输出与迭代模式
                </span>
                <SegmentedControl
                  layoutId="studio-compile-mode"
                  ariaLabel="输出模式"
                  compact
                  value={mode}
                  onChange={setMode}
                  options={MODE_OPTIONS}
                />
              </div>

              {isImageDomain && (
                <>
                  <div className="h-px bg-[var(--separator-hairline)]" />

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[var(--label-secondary)]">
                      审美与构图叠加模块（建议 1–2 个）
                    </span>
                    <div className="flex flex-wrap gap-1.5" role="group" aria-label="审美叠加模块">
                      {AESTHETIC_OPTIONS.map((opt) => {
                        const active = aestheticModules.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleAesthetic(opt.id)}
                            aria-pressed={active}
                            className={`px-3 py-1.5 text-xs font-medium rounded-[8px] transition-colors whitespace-nowrap shrink-0 cursor-pointer apple-focus ${
                              active
                                ? 'bg-[var(--accent-tint)] text-[var(--accent)] ring-1 ring-inset ring-[var(--accent-border)]'
                                : 'bg-[var(--surface-grouped)] text-[var(--label-secondary)] hover:text-[var(--label-primary)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Habit Switch (NAI5 only in Image domain) */}
            {isImageDomain ? (
              <div className="pt-3.5 border-t border-[var(--separator-hairline)]">
                <label className="inline-flex items-center gap-2 text-xs text-[var(--label-secondary)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={!includeFixedNai5Meta}
                    onChange={(e) => setIncludeFixedNai5Meta(!e.target.checked)}
                    disabled={targetModel !== 'nai5'}
                    className="rounded accent-[var(--accent)]"
                  />
                  <span>
                    NAI5 默认省略界面固定的画师串、质量词与 Negative（2026-10-15 习惯）
                  </span>
                </label>
              </div>
            ) : (
              <div className="pt-3.5 border-t border-[var(--separator-hairline)] text-xs text-[var(--label-tertiary)]">
                已挂载右侧「设计锁」与多轮增量演化协议：生成首稿后，可直接在下方用单句话微调单一变量，锁定其余全部设定。
              </div>
            )}

            {compileError && (
              <div
                role="alert"
                className="p-3.5 rounded-[10px] bg-[var(--semantic-red-tint)] text-xs text-[var(--semantic-red)] font-medium"
              >
                {compileError}
              </div>
            )}
          </section>

          {/* Compiled Output Section */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <div className="text-[13px] font-medium text-[var(--label-secondary)]">
                {isImageDomain ? '编译结果与输出契约校验' : '编译结果与多轮动态精修'}
              </div>
              {currentResult && (
                <div className="text-xs text-[var(--label-tertiary)] tabular-nums">
                  {currentResult.targetModel.toUpperCase()} · {currentResult.mode} ·{' '}
                  {currentResult.createdAt}
                  {currentResult.usedLiveContext ? ' · GitHub 实时切片' : ''}
                </div>
              )}
            </div>

            <div className="apple-surface p-6 space-y-5">
              {!currentResult ? (
                <div className="py-10 px-4 text-center space-y-2">
                  <p className="text-[14.5px] font-medium text-[var(--label-primary)]">
                    尚未生成本轮内容
                  </p>
                  <p className="text-xs text-[var(--label-secondary)] max-w-md mx-auto leading-relaxed">
                    选择上方创作域与常用模板，或直接描述你的想法后点击「编译本轮内容」，即可生成可复制成果并开启多轮局部精修。
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--label-secondary)]">
                      {domain === 'game' ? '可直接沉淀的精炼游戏文档' : '可直接复制的成品提示词'}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="apple-btn-tinted apple-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedPrompt ? (
                        <Check className="w-3.5 h-3.5 text-[var(--semantic-green)]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedPrompt ? '已复制到剪贴板' : '复制成品内容'}</span>
                    </button>
                  </div>

                  <div className="rounded-[12px] bg-[var(--surface-code)] text-[var(--surface-code-ink)] p-4 font-mono text-[13px] leading-[1.65] whitespace-pre-wrap break-words select-all">
                    {currentResult.promptBlock}
                  </div>

                  {/* Multi-Round FAST VARIANT Single-Variable Tweaker (All 4 Domains) */}
                  <div className="pt-1 space-y-2">
                    <label
                      htmlFor="fast-variant-input"
                      className="block text-xs font-medium text-[var(--label-secondary)]"
                    >
                      多轮动态精修（Fast Variant · 严守设计锁，仅改动下面这一项）
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="fast-variant-input"
                        type="text"
                        value={fastDelta}
                        onChange={(e) => setFastDelta(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            runCompile(true);
                          }
                        }}
                        placeholder={
                          currentResult.iterationTip || domainConfig.fastVariantPlaceholder
                        }
                        className="apple-input flex-1 px-3.5 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => runCompile(true)}
                        disabled={isCompiling}
                        className="apple-btn-primary apple-focus inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>本轮微调</span>
                      </button>
                    </div>
                  </div>

                  {/* Output Contract Validation (Image Domain) */}
                  {isImageDomain && contractChecks.length > 0 && (
                    <div className="pt-4 border-t border-[var(--separator-hairline)] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <h3 className="font-semibold text-[var(--label-primary)]">输出契约自动核查</h3>
                        <span className="text-[var(--label-tertiary)]">
                          依据 personal-identity-profile 与目标模型规则
                        </span>
                      </div>
                      <div className="divide-y divide-[var(--separator-hairline)]">
                        {contractChecks.map((check) => (
                          <div
                            key={check.id}
                            className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`font-semibold shrink-0 ${
                                  check.status === 'pass'
                                    ? 'text-[var(--semantic-green)]'
                                    : check.status === 'warn'
                                      ? 'text-[var(--semantic-amber)]'
                                      : 'text-[var(--semantic-red)]'
                                }`}
                              >
                                {check.status === 'pass'
                                  ? '通过'
                                  : check.status === 'warn'
                                    ? '注意'
                                    : '违规'}
                              </span>
                              <span className="font-medium text-[var(--label-primary)]">
                                {check.label}
                              </span>
                            </div>
                            <span className="text-[var(--label-secondary)]">{check.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Inline Tag Gate Check (Image Domain) */}
                  {isImageDomain && currentResult.candidateTags.length > 0 && (
                    <div className="pt-4 border-t border-[var(--separator-hairline)] space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs">
                          <span className="font-semibold text-[var(--label-primary)]">
                            提取的核心候选标签
                          </span>
                          <span className="text-[var(--label-tertiary)] ml-2">
                            {currentResult.candidateTags.map((t) => t.candidate).join(' · ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleVerifyCandidateTags}
                          disabled={verifyingTags}
                          className="apple-btn-subtle apple-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{verifyingTags ? '正在查询分片...' : '一键过 Tag Gate 核验'}</span>
                        </button>
                      </div>

                      {verifiedTagResults && (
                        <div className="divide-y divide-[var(--separator-hairline)] text-xs">
                          {verifiedTagResults.map((res) => (
                            <div
                              key={`${res.group}-${res.candidate}`}
                              className="py-2 flex flex-wrap items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 font-mono">
                                <span className="text-[var(--label-primary)]">{res.candidate}</span>
                                {res.canonical && res.canonical !== res.candidate && (
                                  <span className="text-[var(--accent)]">→ {res.canonical}</span>
                                )}
                              </div>
                              <div className="flex items-center gap-3 text-[var(--label-secondary)]">
                                <span
                                  className={
                                    res.status === 'exact' || res.status === 'alias'
                                      ? 'text-[var(--semantic-green)] font-medium'
                                      : 'text-[var(--semantic-amber)] font-medium'
                                  }
                                >
                                  {res.status === 'exact'
                                    ? '精确命中'
                                    : res.status === 'alias'
                                      ? '别名规范化'
                                      : res.status === 'ambiguous'
                                        ? '多义拦截'
                                        : `降级 NL: ${res.nlFallback}`}
                                </span>
                                {typeof res.count === 'number' && (
                                  <span className="font-mono tabular-nums text-[var(--label-tertiary)]">
                                    {res.count.toLocaleString()} posts
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Creative Brief Triad */}
                  {currentResult.visualBrief ? (
                    <div className="pt-4 border-t border-[var(--separator-hairline)] grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
                      <div className="space-y-1">
                        <div className="font-semibold text-[var(--label-primary)]">
                          {triadLabels[0]}
                        </div>
                        <p className="text-[var(--label-secondary)] leading-relaxed">
                          {currentResult.visualBrief.thesis}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="font-semibold text-[var(--label-primary)]">
                          {triadLabels[1]}
                        </div>
                        <p className="text-[var(--label-secondary)] leading-relaxed">
                          {currentResult.visualBrief.framing}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="font-semibold text-[var(--label-primary)]">
                          {triadLabels[2]}
                        </div>
                        <p className="text-[var(--label-secondary)] leading-relaxed">
                          {currentResult.visualBrief.lightingAndColor}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-[var(--separator-hairline)] text-xs text-[var(--label-tertiary)]">
                      当前为 PROMPT ONLY 模式，已按习惯隐藏中间设计简报（内部检查仍正常执行）。
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right macOS Inspector Rail: Grouped Inset Lists */}
        <aside className="space-y-6">
          {/* Design Lock Manager */}
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--label-secondary)]">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>多轮设计锁 (Design Locks)</span>
              </div>
              <span className="text-xs text-[var(--label-tertiary)] tabular-nums">
                {locks.filter((l) => l.active).length} / {locks.length} 生效
              </span>
            </div>

            <div className="apple-surface overflow-hidden">
              <ul className="divide-y divide-[var(--separator-hairline)]">
                {locks.map((lock) => (
                  <li key={lock.id} className="px-4 py-3 flex items-start justify-between gap-2.5">
                    <label className="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
                      <input
                        type="checkbox"
                        checked={lock.active}
                        onChange={() => onToggleLock(lock.id)}
                        className="mt-0.5 rounded accent-[var(--accent)]"
                      />
                      <span className="text-xs leading-snug min-w-0">
                        <span className="text-[var(--label-tertiary)] mr-1">
                          {LOCK_CATEGORY_LABEL[lock.category]} ·
                        </span>
                        <span
                          className={
                            lock.active
                              ? 'text-[var(--label-primary)]'
                              : 'text-[var(--label-tertiary)] line-through'
                          }
                        >
                          {lock.label}
                        </span>
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => onRemoveLock(lock.id)}
                      aria-label={`移除设计锁 ${lock.label}`}
                      className="p-1 text-[var(--label-tertiary)] hover:text-[var(--semantic-red)] rounded-[6px] transition-colors cursor-pointer shrink-0 apple-focus"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              <form
                onSubmit={handleCreateLock}
                className="p-4 border-t border-[var(--separator-hairline)] bg-[var(--surface-secondary)] space-y-2"
              >
                <div className="flex gap-2">
                  <label htmlFor="lock-category-select" className="sr-only">
                    锁定类别
                  </label>
                  <select
                    id="lock-category-select"
                    value={newLockCategory}
                    onChange={(e) => setNewLockCategory(e.target.value as DesignLock['category'])}
                    className="apple-input px-2 py-1.5 text-xs"
                  >
                    <option value="identity">核心身份</option>
                    <option value="outfit">视觉锚点</option>
                    <option value="composition">构图结构</option>
                    <option value="tag">规范词</option>
                    <option value="avoid">规避禁区</option>
                  </select>
                  <label htmlFor="new-lock-input" className="sr-only">
                    新增设计锁内容
                  </label>
                  <input
                    id="new-lock-input"
                    type="text"
                    value={newLockLabel}
                    onChange={(e) => setNewLockLabel(e.target.value)}
                    placeholder="如：禁悬浮粒子 / 96 BPM"
                    className="apple-input flex-1 min-w-0 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="apple-btn-subtle apple-focus w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>添加到设计锁</span>
                </button>
              </form>
            </div>
          </section>

          {/* Token Budget Breakdown (Grouped Inset List) */}
          <section className="space-y-2">
            <div className="apple-section-kicker">当前路由 Token 预算</div>
            <div className="apple-surface overflow-hidden">
              <dl className="divide-y divide-[var(--separator-hairline)] text-xs">
                <div className="px-4 py-2.5 flex justify-between">
                  <dt className="text-[var(--label-secondary)]">L1 常驻核心</dt>
                  <dd className="font-mono tabular-nums text-[var(--label-primary)]">
                    {tokenBudget.coreTokens.toLocaleString()}
                  </dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between">
                  <dt className="text-[var(--label-secondary)]">L2 任务卡 ({taskPack})</dt>
                  <dd className="font-mono tabular-nums text-[var(--label-primary)]">
                    {tokenBudget.taskPackTokens.toLocaleString()}
                  </dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between">
                  <dt className="text-[var(--label-secondary)]">专家模块 ({targetModel})</dt>
                  <dd className="font-mono tabular-nums text-[var(--label-primary)]">
                    {tokenBudget.pipelineTokens.toLocaleString()}
                  </dd>
                </div>
                {isImageDomain && (
                  <div className="px-4 py-2.5 flex justify-between">
                    <dt className="text-[var(--label-secondary)]">
                      额外审美模块 ({aestheticModules.length})
                    </dt>
                    <dd className="font-mono tabular-nums text-[var(--label-primary)]">
                      {tokenBudget.extraModuleTokens.toLocaleString()}
                    </dd>
                  </div>
                )}
                <div className="px-4 py-3 flex justify-between font-medium bg-[var(--surface-secondary)]">
                  <dt className="text-[var(--label-primary)]">本次按需总计</dt>
                  <dd className="font-mono tabular-nums text-[var(--accent)]">
                    {tokenBudget.totalPackTokens.toLocaleString()} tokens
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Session History */}
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[13px] font-medium text-[var(--label-secondary)]">
                多轮迭代历史
              </span>
              <span className="text-xs text-[var(--label-tertiary)] tabular-nums">
                {history.length} 轮
              </span>
            </div>
            <div className="apple-surface overflow-hidden">
              {history.length === 0 ? (
                <p className="p-4 text-xs text-[var(--label-tertiary)] leading-relaxed">
                  每轮生成与 Fast Variant 微调版本都会自动沉淀在此，随时一键回溯对比。
                </p>
              ) : (
                <ul className="divide-y divide-[var(--separator-hairline)]">
                  {history.map((item) => {
                    const isSelected = currentResult?.id === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setCurrentResult(item)}
                          className={`w-full text-left px-4 py-3 transition-colors cursor-pointer apple-focus ${
                            isSelected
                              ? 'bg-[var(--accent-tint)]'
                              : 'hover:bg-[var(--surface-secondary)]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] text-[var(--label-tertiary)] tabular-nums">
                            <span>
                              {item.targetModel.toUpperCase()} · {item.mode}
                            </span>
                            <span>{item.createdAt}</span>
                          </div>
                          <div className="text-xs text-[var(--label-primary)] font-medium truncate mt-0.5">
                            {item.brief}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
