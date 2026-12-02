import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, RefreshCw } from 'lucide-react';
import {
  buildPinnedRawUrl,
  buildWebBootstrapPrompt,
  getSelectedResourcePaths,
} from '../lib/bootstrapBuilder';
import { calculateTokenBudget } from '../lib/routerEngine';
import { SegmentedControl } from './CupertinoControls';
import type {
  CompileMode,
  DesignLock,
  RepoManifest,
  TargetModel,
  TaskPackId,
  WebPlatform,
} from '../lib/types';

interface WebLauncherViewProps {
  manifest: RepoManifest;
  brief: string;
  targetModel: TargetModel;
  taskPack: TaskPackId;
  mode: CompileMode;
  aestheticModules: string[];
  locks: DesignLock[];
  includeFixedNai5Meta: boolean;
}

const PLATFORMS: Array<{ id: WebPlatform; label: string; hint: string }> = [
  {
    id: 'chatgpt',
    label: 'ChatGPT 网页端',
    hint: '适合新对话首条发送。若 ChatGPT 网页抓取漏读管线，建议直接切换到「免抓取实装打包」。',
  },
  {
    id: 'gemini',
    label: 'Gemini 网页端',
    hint: '精确锁定同一 Commit SHA 避免缓存旧版本，并前置约束输出格式。',
  },
  {
    id: 'aistudio',
    label: 'Google AI Studio',
    hint: '使用 bundle/AISTUDIO.md 专用入口，请在右侧 Tools 中打开 URL Context 后直接发送。',
  },
  {
    id: 'claude',
    label: 'Claude 网页端',
    hint: '推荐使用「免抓取实装打包」，只需粘贴一次轻量切片即可避免外链访问限制。',
  },
];

export function WebLauncherView({
  manifest,
  brief,
  targetModel,
  taskPack,
  mode,
  aestheticModules,
  locks,
  includeFixedNai5Meta,
}: WebLauncherViewProps) {
  const [platform, setPlatform] = useState<WebPlatform>('chatgpt');
  const [deliveryStyle, setDeliveryStyle] = useState<'links' | 'inline'>('links');
  const [inlineSlices, setInlineSlices] = useState<Array<{ label: string; content: string }>>([]);
  const [loadingSlices, setLoadingSlices] = useState(false);
  const [sliceError, setSliceError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedResources = useMemo(
    () =>
      getSelectedResourcePaths(manifest, taskPack, targetModel, aestheticModules, platform),
    [manifest, taskPack, targetModel, aestheticModules, platform]
  );

  const tokenBudget = useMemo(
    () => calculateTokenBudget(manifest, taskPack, targetModel, aestheticModules),
    [manifest, taskPack, targetModel, aestheticModules]
  );

  const assembledPrompt = useMemo(
    () =>
      buildWebBootstrapPrompt({
        platform,
        deliveryStyle,
        manifest,
        targetModel,
        taskPack,
        mode,
        aestheticModules,
        locks,
        userBrief: brief,
        includeFixedNai5Meta,
        inlineSlices,
      }),
    [
      platform,
      deliveryStyle,
      manifest,
      targetModel,
      taskPack,
      mode,
      aestheticModules,
      locks,
      brief,
      includeFixedNai5Meta,
      inlineSlices,
    ]
  );

  const handleLoadInlinePack = async () => {
    setLoadingSlices(true);
    setSliceError(null);
    try {
      const response = await fetch('/api/repo/slices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          paths: selectedResources,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '拉取 GitHub 切片失败');
      }
      const validSlices = (data.slices || [])
        .filter((s: { loaded: boolean }) => s.loaded)
        .map((s: { label: string; content: string }) => ({
          label: s.label,
          content: s.content,
        }));
      if (validSlices.length === 0) {
        throw new Error('未能从 GitHub 拉取到有效切片内容，请检查网络或切换为链接模式。');
      }
      setInlineSlices(validSlices);
      setDeliveryStyle('inline');
    } catch (error) {
      setSliceError(error instanceof Error ? error.message : '切片打包失败');
    } finally {
      setLoadingSlices(false);
    }
  };

  const handleDeliveryChange = (next: 'links' | 'inline') => {
    if (next === 'inline') {
      handleLoadInlinePack();
    } else {
      setDeliveryStyle('links');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSliceError('剪贴板写入受限，请手动全选下方文本框复制。');
    }
  };

  const currentPlatformInfo = PLATFORMS.find((p) => p.id === platform) ?? PLATFORMS[0];

  return (
    <div className="space-y-7">
      {/* Open Canvas Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-[66ch]">
          <div className="text-xs font-medium text-[var(--label-tertiary)] tabular-nums">
            锁定提交 {manifest.shortSha} · 对比完整包节省 {tokenBudget.savedPercent}% 上下文
          </div>
          <h1 className="apple-page-title">网页端 AI 轻量启动打包器</h1>
          <p className="text-[14px] text-[var(--label-secondary)] leading-relaxed">
            解决 ChatGPT / Gemini 网页端多跳抓取漏文件、缓存旧版本或直接喂 HARNESS-FULL 导致注意力稀释的问题。
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="apple-btn-primary apple-focus inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{copied ? '已复制，可粘贴到网页 AI' : '一键复制启动指令'}</span>
        </button>
      </header>

      {/* Configuration Surface */}
      <section className="apple-surface p-6 space-y-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--label-secondary)]">目标网页端平台</span>
            <SegmentedControl
              layoutId="launcher-platform"
              ariaLabel="目标网页端平台"
              value={platform}
              onChange={setPlatform}
              options={PLATFORMS.map((p) => ({ id: p.id, label: p.label }))}
            />
          </div>
          <p className="text-xs text-[var(--label-tertiary)]">{currentPlatformInfo.hint}</p>
        </div>

        <div className="h-px bg-[var(--separator-hairline)]" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--label-secondary)]">加载与打包方式</span>
          <SegmentedControl
            layoutId="launcher-delivery"
            ariaLabel="打包模式"
            value={deliveryStyle}
            onChange={handleDeliveryChange}
            options={[
              { id: 'links', label: 'SHA 精准链接模式（极简）' },
              {
                id: 'inline',
                label: loadingSlices ? '正在从 GitHub 拼接切片...' : '免抓取实装打包（100% 稳定）',
                icon: loadingSlices ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                ),
                disabled: loadingSlices,
              },
            ]}
          />
        </div>

        {sliceError && (
          <div
            role="alert"
            className="p-3.5 rounded-[10px] bg-[var(--semantic-red-tint)] text-xs text-[var(--semantic-red)] font-medium"
          >
            {sliceError}
          </div>
        )}
      </section>

      {/* Split Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-[336px_minmax(0,1fr)] gap-7 items-start">
        <section className="space-y-2">
          <div className="apple-section-kicker">
            本次按需挂载清单 · {selectedResources.length} 份
          </div>
          <div className="apple-surface overflow-hidden">
            <ul className="divide-y divide-[var(--separator-hairline)]">
              {selectedResources.map((item) => {
                const rawUrl = buildPinnedRawUrl(manifest.repo, manifest.commitSha, item.path);
                return (
                  <li key={item.path} className="px-4 py-3 space-y-1">
                    <div className="text-xs font-medium text-[var(--label-primary)]">
                      {item.label}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[var(--label-tertiary)] truncate">
                        {item.path}
                      </span>
                      <a
                        href={rawUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`查看 ${item.path} 源文件`}
                        className="text-[var(--label-tertiary)] hover:text-[var(--accent)] shrink-0 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="px-4 py-3 border-t border-[var(--separator-hairline)] bg-[var(--surface-secondary)] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[var(--label-secondary)]">当前打包字数</span>
                <span className="font-mono tabular-nums text-[var(--label-primary)]">
                  {assembledPrompt.length.toLocaleString()} 字符
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--label-secondary)]">预计占用</span>
                <span className="font-mono tabular-nums text-[var(--accent)] font-medium">
                  {tokenBudget.totalPackTokens.toLocaleString()} /{' '}
                  {tokenBudget.fullHarnessTokens.toLocaleString()} tokens
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-2 min-w-0">
          <div className="flex items-center justify-between px-1">
            <label
              htmlFor="web-launcher-preview"
              className="text-[13px] font-medium text-[var(--label-secondary)]"
            >
              {deliveryStyle === 'inline'
                ? '免抓取实装指令预览（已嵌入真实仓库切片）'
                : 'SHA 精准链接启动指令预览'}
            </label>
            <span className="text-xs text-[var(--label-tertiary)]">新对话首条直接发送</span>
          </div>
          <div className="apple-surface p-4">
            <textarea
              id="web-launcher-preview"
              readOnly
              rows={18}
              value={assembledPrompt}
              className="apple-input w-full p-4 font-mono text-[12px] leading-[1.65]"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
