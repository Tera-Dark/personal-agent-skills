import React, { useState } from 'react';
import { Lock, RefreshCw, Search } from 'lucide-react';
import { parseTagInputList } from '../lib/tagGate';
import { SegmentedControl } from './CupertinoControls';
import type { RepoManifest, TagGroup, TagVerificationResult } from '../lib/types';

interface TagGateViewProps {
  manifest: RepoManifest;
  onPinVerifiedTag: (canonicalTag: string) => void;
}

const GROUPS: Array<{ id: TagGroup; label: string }> = [
  { id: 'characters', label: '角色' },
  { id: 'series', label: '作品' },
  { id: 'general', label: '通用视觉' },
  { id: 'artists', label: '画师' },
  { id: 'meta', label: '元标签' },
];

const QUICK_TESTS: Array<{ label: string; group: TagGroup; input: string }> = [
  {
    label: '角色别名与防幻觉测试',
    group: 'characters',
    input: 'haachama, hatsune_miku, frieren, unverified_oc_princess',
  },
  {
    label: '常见构图与服饰标签',
    group: 'general',
    input: 'transparent_umbrella, pleated_skirt, side_lighting, rain_window_fake_tag',
  },
  {
    label: '作品名规范化测试',
    group: 'series',
    input: 'sousou_no_frieren, blue_archive, genshin_impact',
  },
];

export function TagGateView({ manifest, onPinVerifiedTag }: TagGateViewProps) {
  const [group, setGroup] = useState<TagGroup>('characters');
  const [rawInput, setRawInput] = useState(
    'haachama, hatsune_miku, frieren, unverified_oc_princess'
  );
  const [results, setResults] = useState<TagVerificationResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pinnedSet, setPinnedSet] = useState<Set<string>>(new Set());

  const runVerification = async (overrideGroup?: TagGroup, overrideInput?: string) => {
    const activeGroup = overrideGroup ?? group;
    const activeRaw = overrideInput ?? rawInput;
    const candidates = parseTagInputList(activeRaw);

    if (candidates.length === 0) {
      setError('请至少输入一个英文候选标签，支持逗号或换行分隔。');
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      const response = await fetch('/api/tags/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repo: manifest.repo,
          sha: manifest.commitSha,
          tags: candidates.map((candidate) => ({ candidate, group: activeGroup })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '标签核验失败');
      }
      setResults(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : '核验请求失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePin = (tag: string) => {
    onPinVerifiedTag(tag);
    setPinnedSet((prev) => new Set(prev).add(tag));
  };

  const groupMeta = manifest.tag_index?.groups[group];

  return (
    <div className="space-y-7">
      {/* Open Canvas Header */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-[66ch]">
          {manifest.tag_index && (
            <div className="text-xs font-medium text-[var(--label-tertiary)] tabular-nums">
              索引总量 {manifest.tag_index.total_tags.toLocaleString()} 标签
              {groupMeta
                ? ` · 当前分组 ${groupMeta.tag_count.toLocaleString()} 标签 / ${groupMeta.shard_count.toLocaleString()} 分片`
                : ''}
            </div>
          )}
          <h1 className="apple-page-title">Danbooru 标签核验门 (Tag Gate)</h1>
          <p className="text-[14px] text-[var(--label-secondary)] leading-relaxed">
            直连仓库分片 JSON 索引执行精确/别名核验，拒绝多义自动晋升，未命中标签自动给出自然语言降级短语。
          </p>
        </div>

        <button
          type="button"
          onClick={() => runVerification()}
          disabled={isLoading}
          className="apple-btn-primary apple-focus inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isLoading ? '正在读取分片索引...' : '执行实库核验'}</span>
        </button>
      </header>

      {/* Query Surface */}
      <section className="apple-surface p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--label-secondary)]">标签分组隔离</span>
          <SegmentedControl
            layoutId="tag-gate-group"
            ariaLabel="标签分组"
            value={group}
            onChange={setGroup}
            options={GROUPS}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--label-tertiary)]">快速试测</span>
          {QUICK_TESTS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setGroup(sample.group);
                setRawInput(sample.input);
                runVerification(sample.group, sample.input);
              }}
              className="apple-btn-subtle apple-focus px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="tag-gate-input" className="font-medium text-[var(--label-secondary)]">
              待核验候选标签（逗号或换行分隔，单次最多 30 条）
            </label>
            <span className="text-[var(--label-tertiary)] hidden sm:inline">
              group_isolation = true · exact → alias
            </span>
          </div>
          <textarea
            id="tag-gate-input"
            rows={3}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="例如：haachama, hatsune_miku, frieren"
            className="apple-input w-full px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-[10px] bg-[var(--semantic-red-tint)] text-xs text-[var(--semantic-red)] font-medium"
          >
            {error}
          </div>
        )}
      </section>

      {/* Results Grouped Table */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-[13px] font-medium text-[var(--label-secondary)]">核验结果明细</span>
          <span className="text-xs text-[var(--label-tertiary)] tabular-nums">
            共 {results.length} 条
          </span>
        </div>

        <div className="apple-surface overflow-hidden">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center text-xs text-[var(--label-secondary)]">
              点击右上角「执行实库核验」或任意快速试测，系统将实时拉取对应前缀 JSON 分片并输出规范标签。
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[var(--separator-hairline)] bg-[var(--surface-secondary)] text-[var(--label-secondary)]">
                    <th className="py-3 px-4 font-medium">输入候选</th>
                    <th className="py-3 px-4 font-medium">核验结论</th>
                    <th className="py-3 px-4 font-medium">可用输出（规范标签 / NL 降级）</th>
                    <th className="py-3 px-4 font-medium text-right">引用量</th>
                    <th className="py-3 px-4 font-medium">命中分片路径</th>
                    <th className="py-3 px-4 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--separator-hairline)]">
                  {results.map((item) => {
                    const usable = item.canonical ?? item.nlFallback;
                    const isPinned = pinnedSet.has(usable);
                    return (
                      <tr
                        key={`${item.group}-${item.candidate}`}
                        className="hover:bg-[var(--surface-secondary)] transition-colors"
                      >
                        <td className="py-3 px-4 font-mono text-[var(--label-primary)]">
                          {item.candidate}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              item.status === 'exact'
                                ? 'text-[var(--semantic-green)]'
                                : item.status === 'alias'
                                  ? 'text-[var(--accent)]'
                                  : item.status === 'ambiguous'
                                    ? 'text-[var(--semantic-red)]'
                                    : 'text-[var(--semantic-amber)]'
                            }`}
                          >
                            {item.status === 'exact'
                              ? '精确命中'
                              : item.status === 'alias'
                                ? '别名规范化'
                                : item.status === 'ambiguous'
                                  ? '多义拦截'
                                  : '降级自然语言'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-mono text-[var(--label-primary)]">{usable}</div>
                          <div className="text-[11px] text-[var(--label-tertiary)] mt-0.5">
                            {item.note}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-[var(--label-secondary)]">
                          {typeof item.count === 'number' ? item.count.toLocaleString() : '—'}
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-[var(--label-tertiary)]">
                          {item.shardPath}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handlePin(usable)}
                            aria-label={`将 ${usable} 加入设计锁`}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-[8px] transition-colors cursor-pointer apple-focus ${
                              isPinned
                                ? 'bg-[var(--semantic-green-tint)] text-[var(--semantic-green)]'
                                : 'apple-btn-subtle'
                            }`}
                          >
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            <span>{isPinned ? '已锁入' : '加入设计锁'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
