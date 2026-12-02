import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, RefreshCw, Sparkles } from 'lucide-react';
import { analyzeRepoDiagnostics } from '../lib/routerEngine';
import { SegmentedControl } from './CupertinoControls';
import type { RepoManifest, SkillAuditResult } from '../lib/types';

interface RepoDiagnosticsViewProps {
  manifest: RepoManifest;
}

export function RepoDiagnosticsView({ manifest }: RepoDiagnosticsViewProps) {
  const [layerFilter, setLayerFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [auditingModule, setAuditingModule] = useState<string | null>(null);
  const [auditResult, setAuditResult] = useState<SkillAuditResult | null>(null);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const diagnostics = useMemo(() => analyzeRepoDiagnostics(manifest), [manifest]);

  const layers = useMemo(() => {
    const unique = Array.from(new Set(manifest.modules.map((m) => m.layer))).sort();
    return ['all', ...unique];
  }, [manifest.modules]);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return manifest.modules.filter((mod) => {
      if (layerFilter !== 'all' && mod.layer !== layerFilter) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.triggers.toLowerCase().includes(q)
      );
    });
  }, [manifest.modules, layerFilter, searchQuery]);

  const handleAuditModule = async (moduleName: string) => {
    setAuditingModule(moduleName);
    setAuditError(null);
    try {
      const response = await fetch('/api/skills/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          moduleName,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '模块审计失败');
      }
      setAuditResult(data);
    } catch (err) {
      setAuditError(err instanceof Error ? err.message : '审计请求失败');
    } finally {
      setAuditingModule(null);
    }
  };

  const handleCopySnippet = async () => {
    if (!auditResult?.suggestedSnippet) return;
    try {
      await navigator.clipboard.writeText(auditResult.suggestedSnippet);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      setAuditError('剪贴板写入受限，请手动复制代码片段。');
    }
  };

  return (
    <div className="space-y-8">
      {/* Open Canvas Header */}
      <header className="space-y-1.5 max-w-[66ch]">
        <div className="text-xs font-medium text-[var(--label-tertiary)] tabular-nums">
          {manifest.repo} · {manifest.version} · 提交 {manifest.shortSha}
        </div>
        <h1 className="apple-page-title">仓库顺手度诊断与改造建议</h1>
        <p className="text-[14px] text-[var(--label-secondary)] leading-relaxed">
          基于实时 manifest.json 与模块 Token 分布，定位在 ChatGPT / Gemini 网页端写提示词时最容易触发的结构瓶颈。
        </p>
      </header>

      {/* Top 4-column Key Metrics Strip */}
      <section className="apple-surface overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--separator-hairline)]">
        <div className="p-5">
          <div className="text-xs text-[var(--label-secondary)]">已注册技能模块</div>
          <div className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--label-primary)] mt-1 tabular-nums">
            {manifest.modules.length}
          </div>
          <div className="text-xs text-[var(--label-tertiary)] mt-1">
            {manifest.version} · {manifest.shortSha}
          </div>
        </div>
        <div className="p-5">
          <div className="text-xs text-[var(--label-secondary)]">L1 常驻核心预算</div>
          <div className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--label-primary)] mt-1 tabular-nums">
            {manifest.core_tokens.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--label-tertiary)] mt-1">上限 6,600 tokens</div>
        </div>
        <div className="p-5">
          <div className="text-xs text-[var(--label-secondary)]">完整包 HARNESS-FULL</div>
          <div className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--label-primary)] mt-1 tabular-nums">
            {manifest.full_tokens.toLocaleString()}
          </div>
          <div className="text-xs text-[var(--label-tertiary)] mt-1">不建议直接整包喂网页 AI</div>
        </div>
        <div className="p-5">
          <div className="text-xs text-[var(--label-secondary)]">Danbooru 分片索引</div>
          <div className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--label-primary)] mt-1 tabular-nums">
            {(manifest.tag_index?.total_tags ?? 107459).toLocaleString()}
          </div>
          <div className="text-xs text-[var(--label-tertiary)] mt-1">5 大分组精确分片</div>
        </div>
      </section>

      {/* Automated Structural Diagnostics (Grouped Inset List — Zero Nested Cards) */}
      <section className="space-y-2.5">
        <div className="apple-section-kicker">自动结构体检 · {diagnostics.length} 项结论</div>
        <div className="apple-surface overflow-hidden divide-y divide-[var(--separator-hairline)]">
          {diagnostics.map((item) => (
            <div key={item.id} className="p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-xs font-semibold ${
                      item.severity === 'high'
                        ? 'text-[var(--semantic-red)]'
                        : item.severity === 'medium'
                          ? 'text-[var(--semantic-amber)]'
                          : 'text-[var(--accent)]'
                    }`}
                  >
                    {item.severity === 'high'
                      ? '高优先级'
                      : item.severity === 'medium'
                        ? '中优先级'
                        : '运行健康'}
                  </span>
                  <h2 className="text-[14.5px] font-semibold text-[var(--label-primary)]">
                    {item.title}
                  </h2>
                </div>
                <span className="text-xs font-mono text-[var(--label-tertiary)]">
                  {item.relatedModules.slice(0, 3).join(' · ')}
                </span>
              </div>
              <p className="text-[13px] text-[var(--label-secondary)] leading-relaxed max-w-[78ch]">
                {item.detail}
              </p>
              <p className="text-[13px] text-[var(--label-primary)] leading-relaxed">
                <span className="font-semibold text-[var(--accent)]">顺手化建议：</span>
                {item.actionableTip}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Skill Auditor Result */}
      {(auditResult || auditError) && (
        <section className="space-y-2.5">
          <div className="apple-section-kicker">AI 模块精修报告</div>
          <div className="apple-surface p-6 space-y-5">
            {auditError ? (
              <div
                role="alert"
                className="text-xs text-[var(--semantic-red)] bg-[var(--semantic-red-tint)] p-3.5 rounded-[10px] font-medium"
              >
                {auditError}
              </div>
            ) : (
              auditResult && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-[16px] font-semibold text-[var(--label-primary)]">
                        {auditResult.moduleName}
                      </h2>
                      <p className="text-xs text-[var(--label-tertiary)] mt-0.5">
                        {auditResult.estimatedTokenDelta}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="apple-btn-tinted apple-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedSnippet ? (
                        <Check className="w-3.5 h-3.5 text-[var(--semantic-green)]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedSnippet ? '已复制 Quick Contract' : '复制建议速查片段'}</span>
                    </button>
                  </div>

                  <p className="text-[14px] text-[var(--label-primary)] leading-relaxed max-w-[72ch]">
                    {auditResult.summary}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 border-y border-[var(--separator-hairline)] text-xs">
                    <div className="space-y-1.5">
                      <div className="font-semibold text-[var(--label-primary)]">
                        网页端 AI 执行卡点
                      </div>
                      <ul className="list-disc pl-4 space-y-1.5 text-[var(--label-secondary)] leading-relaxed">
                        {auditResult.webAiFrictionPoints.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-semibold text-[var(--label-primary)]">顺手化精修方案</div>
                      <ul className="list-disc pl-4 space-y-1.5 text-[var(--label-secondary)] leading-relaxed">
                        {auditResult.optimizationTips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-[var(--label-secondary)]">
                      建议置顶 Quick Contract（可直接粘贴回 {auditResult.moduleName}/SKILL.md）
                    </div>
                    <pre className="p-4 rounded-[12px] bg-[var(--surface-code)] text-[var(--surface-code-ink)] font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed">
                      {auditResult.suggestedSnippet}
                    </pre>
                  </div>
                </>
              )
            )}
          </div>
        </section>
      )}

      {/* Full Module Registry Table */}
      <section className="space-y-2.5">
        <div className="apple-section-kicker">
          全量模块索引 · 显示 {filteredModules.length} / {manifest.modules.length}
        </div>
        <div className="apple-surface overflow-hidden">
          <div className="p-4 border-b border-[var(--separator-hairline)] flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl
              layoutId="diagnostics-layer-filter"
              ariaLabel="按层级筛选模块"
              compact
              value={layerFilter}
              onChange={setLayerFilter}
              options={layers.map((layer) => ({
                id: layer,
                label: layer === 'all' ? '全部层级' : layer,
              }))}
            />

            <div className="w-full sm:w-64">
              <label htmlFor="module-search-input" className="sr-only">
                搜索技能模块或触发词
              </label>
              <input
                id="module-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索模块名或触发词..."
                className="apple-input w-full px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--separator-hairline)] bg-[var(--surface-secondary)] text-[var(--label-secondary)]">
                  <th className="py-3 px-4 font-medium">模块名称</th>
                  <th className="py-3 px-4 font-medium">层级 / 加载</th>
                  <th className="py-3 px-4 font-medium">核心触发词</th>
                  <th className="py-3 px-4 font-medium text-right">主文件 Tokens</th>
                  <th className="py-3 px-4 font-medium text-right">含参考全量</th>
                  <th className="py-3 px-4 font-medium text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--separator-hairline)]">
                {filteredModules.map((mod) => {
                  const isAuditing = auditingModule === mod.name;
                  return (
                    <tr
                      key={mod.name}
                      className="hover:bg-[var(--surface-secondary)] transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-mono font-medium text-[var(--label-primary)]">
                          {mod.name}
                        </div>
                        <div className="text-[11px] text-[var(--label-tertiary)] line-clamp-1 max-w-md mt-0.5">
                          {mod.description}
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-[var(--label-secondary)]">
                        {mod.layer} · {mod.load === 'always' ? '常驻' : '按需'}
                      </td>
                      <td className="py-3 px-4 text-[var(--label-tertiary)] max-w-xs truncate">
                        {mod.triggers}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[var(--label-primary)]">
                        {mod.tokens_skill.toLocaleString()}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono tabular-nums ${
                          mod.tokens_full_bundle > 15000
                            ? 'text-[var(--semantic-amber)] font-medium'
                            : 'text-[var(--label-secondary)]'
                        }`}
                      >
                        {mod.tokens_full_bundle.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleAuditModule(mod.name)}
                            disabled={auditingModule !== null}
                            aria-label={`AI 精修审计 ${mod.name}`}
                            className="apple-btn-tinted apple-focus inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium disabled:opacity-45 cursor-pointer"
                          >
                            {isAuditing ? (
                              <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />
                            ) : (
                              <Sparkles className="w-3 h-3" aria-hidden="true" />
                            )}
                            <span>{isAuditing ? '审计中...' : 'AI 精修'}</span>
                          </button>
                          <a
                            href={mod.source_url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`在 GitHub 打开 ${mod.name}`}
                            className="p-1 text-[var(--label-tertiary)] hover:text-[var(--label-primary)] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
