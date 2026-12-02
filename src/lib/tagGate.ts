import type { TagGroup, TagVerificationResult } from './types';

const WINDOWS_RESERVED_PREFIXES = new Set([
  'con',
  'prn',
  'aux',
  'nul',
  'com1',
  'com2',
  'com3',
  'com4',
  'com5',
  'com6',
  'com7',
  'com8',
  'com9',
  'lpt1',
  'lpt2',
  'lpt3',
  'lpt4',
  'lpt5',
  'lpt6',
  'lpt7',
  'lpt8',
  'lpt9',
]);

export interface TagShardExactEntry {
  canonical: string;
  count: number;
}

export interface TagShardAliasEntry {
  canonical: string;
  count: number;
  origin?: string;
}

export interface TagShardPayload {
  _meta?: {
    group: string;
    prefix: string;
    schema_version: number;
    source_sha256?: string;
  };
  exact?: Record<string, TagShardExactEntry>;
  aliases?: Record<string, TagShardAliasEntry[]>;
}

/**
 * Implements the exact prefix_rule & shard_filename_rule from
 * Tera-Dark/personal-agent-skills bundle/tag-index/manifest.json.
 */
export function computeTagShardPrefix(candidate: string, group: TagGroup): string {
  let routingCandidate = candidate.trim().toLowerCase();
  if (group === 'artists') {
    routingCandidate = routingCandidate.replace(/^(artist:|@)/, '');
  }

  const prefixLen = group === 'artists' ? 3 : 2;
  if (!routingCandidate || !/^[a-z0-9]/.test(routingCandidate[0])) {
    return '_special';
  }

  const slice = routingCandidate.slice(0, prefixLen);
  const sanitized = slice.replace(/[^a-z0-9_]/g, '_');
  return sanitized || '_special';
}

export function computeTagShardPath(candidate: string, group: TagGroup): string {
  const prefix = computeTagShardPrefix(candidate, group);
  const filename = WINDOWS_RESERVED_PREFIXES.has(prefix)
    ? `${prefix}-shard.json`
    : `${prefix}.json`;
  return `bundle/tag-index/${group}/${filename}`;
}

export function normalizeTagForLookup(candidate: string, group: TagGroup): string {
  let trimmed = candidate.trim().toLowerCase();
  if (group === 'artists') {
    trimmed = trimmed.replace(/^(artist:|@)/, '');
  }
  return trimmed.replace(/\s+/g, '_');
}

export function toNaturalLanguageFallback(candidate: string): string {
  return candidate
    .trim()
    .replace(/^(artist:|@)/i, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ');
}

export function lookupTagInShard(
  candidate: string,
  group: TagGroup,
  shard: TagShardPayload | null
): TagVerificationResult {
  const shardPath = computeTagShardPath(candidate, group);
  const normalized = normalizeTagForLookup(candidate, group);
  const nlFallback = toNaturalLanguageFallback(candidate);

  if (!shard) {
    return {
      candidate,
      group,
      shardPath,
      status: 'unverified_to_nl',
      nlFallback,
      note: '分片不存在或无法读取，按 danbooru-tag-gate 策略降级为自然语言描述。',
    };
  }

  const exactHit = shard.exact?.[normalized] ?? shard.exact?.[candidate.trim()];
  if (exactHit) {
    return {
      candidate,
      group,
      shardPath,
      status: 'exact',
      canonical: exactHit.canonical,
      count: exactHit.count,
      nlFallback,
      note: '精确命中规范标签，可直接作为硬标签输出。',
    };
  }

  const aliasHits = shard.aliases?.[normalized] ?? shard.aliases?.[candidate.trim()];
  if (aliasHits && aliasHits.length === 1) {
    return {
      candidate,
      group,
      shardPath,
      status: 'alias',
      canonical: aliasHits[0].canonical,
      count: aliasHits[0].count,
      nlFallback,
      note: `别名唯一映射至 ${aliasHits[0].canonical}，已自动规范化。`,
    };
  }

  if (aliasHits && aliasHits.length > 1) {
    return {
      candidate,
      group,
      shardPath,
      status: 'ambiguous',
      ambiguousCandidates: aliasHits.map((entry) => entry.canonical),
      nlFallback,
      note: '存在多义别名，按 ambiguous_alias 规则禁止自动晋升，请明确选择或改用自然语言。',
    };
  }

  return {
    candidate,
    group,
    shardPath,
    status: 'unverified_to_nl',
    nlFallback,
    note: '索引中未命中，禁止臆造标签，已降级为自然语言短语。',
  };
}

export function parseTagInputList(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(/[\n,，;；]+/)
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
    )
  );
}
