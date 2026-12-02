export type CreativeDomain = 'image' | 'video' | 'game' | 'music';

export type TargetModel =
  | 'nai5'
  | 'anima'
  | 'moss'
  | 'moss-tags'
  | 'general'
  | 'veo'
  | 'kling'
  | 'sora'
  | 'storyboard'
  | 'gdd-core'
  | 'world-bible'
  | 'narrative-script'
  | 'suno'
  | 'udio'
  | 'lyria';

export type TaskPackId =
  | 'portrait'
  | 'cinematic-duo'
  | 'concept-poster'
  | 'fast-variant'
  | 'video-script'
  | 'game-doc'
  | 'music-prompt';

export type CompileMode = 'FULL_CREATIVE' | 'FAST_VARIANT' | 'PROMPT_ONLY';

export type TagGroup = 'characters' | 'series' | 'general' | 'artists' | 'meta';

export type WebPlatform = 'chatgpt' | 'gemini' | 'aistudio' | 'claude';

export interface ModuleReferenceFile {
  path: string;
  bundle_path: string;
  bundle_url: string;
  tokens: number;
}

export interface RepoModule {
  name: string;
  layer: string;
  load: 'always' | 'on-demand';
  status: string;
  version: string;
  description: string;
  triggers: string;
  path: string;
  source_url: string;
  bundle_url: string;
  references?: string[];
  reference_files?: ModuleReferenceFile[];
  tokens_skill: number;
  tokens_bundle: number;
  tokens_full_bundle: number;
}

export interface TaskPackInfo {
  source: string;
  modules: string[];
  tokens: number;
  bundle_url: string;
}

export interface PipelinePackInfo {
  modules: string[];
  fetches_as: number;
  bundle_url: string;
}

export interface TagIndexGroupMeta {
  manifest: string;
  path_group: string;
  prefix_length: number;
  shard_count: number;
  tag_count: number;
}

export interface RepoManifest {
  version: string;
  commitSha: string;
  shortSha: string;
  repo: string;
  branch: string;
  fetchedAt: string;
  sourceMode: 'live-github' | 'cached-fallback';
  handshake: string;
  core_tokens: number;
  aistudio_tokens: number;
  full_tokens: number;
  harness_url: string;
  aistudio_url: string;
  harness_full_url: string;
  task_packs: Partial<Record<TaskPackId, TaskPackInfo>>;
  pipeline_packs: Record<'nai5' | 'anima' | 'moss' | 'moss-tags', PipelinePackInfo>;
  modules: RepoModule[];
  tag_index?: {
    total_tags: number;
    groups: Record<TagGroup, TagIndexGroupMeta>;
  };
}

export interface DesignLock {
  id: string;
  category: 'identity' | 'outfit' | 'composition' | 'tag' | 'avoid';
  label: string;
  active: boolean;
}

export interface RouteRecommendation {
  targetModel: TargetModel;
  taskPack: TaskPackId;
  mode: CompileMode;
  aestheticModules: string[];
  reasons: string[];
  multiCharacter: boolean;
}

export interface ContractCheckItem {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

export interface CompiledPromptResult {
  id: string;
  createdAt: string;
  brief: string;
  targetModel: TargetModel;
  taskPack: TaskPackId;
  mode: CompileMode;
  promptBlock: string;
  visualBrief: {
    thesis: string;
    framing: string;
    lightingAndColor: string;
    preservedLocks: string[];
  } | null;
  candidateTags: Array<{ candidate: string; group: TagGroup }>;
  appliedModules: string[];
  iterationTip: string;
  usedLiveContext: boolean;
}

export interface TagVerificationResult {
  candidate: string;
  group: TagGroup;
  shardPath: string;
  status: 'exact' | 'alias' | 'ambiguous' | 'unverified_to_nl' | 'error';
  canonical?: string;
  count?: number;
  ambiguousCandidates?: string[];
  nlFallback: string;
  note: string;
}

export interface DiagnosticFinding {
  id: string;
  severity: 'high' | 'medium' | 'info';
  title: string;
  detail: string;
  actionableTip: string;
  relatedModules: string[];
}

export interface SkillAuditResult {
  moduleName: string;
  summary: string;
  webAiFrictionPoints: string[];
  optimizationTips: string[];
  suggestedSnippet: string;
  estimatedTokenDelta: string;
}
