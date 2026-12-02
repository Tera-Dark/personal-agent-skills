import type {
  CompileMode,
  DesignLock,
  RepoManifest,
  TargetModel,
  TaskPackId,
  WebPlatform,
} from './types';

export interface BootstrapBuildParams {
  platform: WebPlatform;
  deliveryStyle: 'links' | 'inline';
  manifest: RepoManifest;
  targetModel: TargetModel;
  taskPack: TaskPackId;
  mode: CompileMode;
  aestheticModules: string[];
  locks: DesignLock[];
  userBrief: string;
  includeFixedNai5Meta: boolean;
  inlineSlices?: Array<{ label: string; content: string }>;
}

const TARGET_LABEL: Record<TargetModel, string> = {
  nai5: 'NAI5',
  anima: 'Anima',
  moss: 'MOSS-Image (Caption)',
  'moss-tags': 'MOSS-Image (Verified Tags)',
  general: '通用生图模型',
  veo: 'Veo 3 电影感视频',
  kling: 'Kling 可灵视频',
  sora: 'Sora 电影镜头',
  storyboard: '多镜导演分镜脚本',
  'gdd-core': '游戏核心循环 GDD',
  'world-bible': '游戏世界观圣经',
  'narrative-script': '游戏叙事与对话树',
  suno: 'Suno v4 风格+结构',
  udio: 'Udio 精细编曲',
  lyria: 'Lyria 器乐配乐',
};

const MODE_INSTRUCTION: Record<CompileMode, string> = {
  FULL_CREATIVE: 'FULL CREATIVE：允许在未锁定维度做有作者感的新构图与设计决策。',
  FAST_VARIANT: 'FAST VARIANT：仅修改本次明确指定的单一变量，其余已锁定条件一字不动保留。',
  PROMPT_ONLY: 'PROMPT ONLY：内部仍执行全部检查，但最终回复只输出单块可复制英文提示词，不展示 Brief 或解释。',
};

export function buildPinnedRawUrl(repo: string, sha: string, repoPath: string): string {
  const cleanPath = repoPath.replace(/^\/+/, '');
  return `https://raw.githubusercontent.com/${repo}/${sha}/${cleanPath}`;
}

export function getSelectedResourcePaths(
  manifest: RepoManifest,
  taskPack: TaskPackId,
  targetModel: TargetModel,
  aestheticModules: string[],
  platform: WebPlatform
): Array<{ label: string; path: string }> {
  const items: Array<{ label: string; path: string }> = [
    {
      label: platform === 'aistudio' ? 'AI Studio 精简入口 (L1 + 路由)' : 'L1 核心入口 (HARNESS.md)',
      path: platform === 'aistudio' ? 'bundle/AISTUDIO.md' : 'bundle/HARNESS.md',
    },
    {
      label: `L2 任务卡 (${taskPack})`,
      path: `bundle/task-packs/${taskPack}.md`,
    },
  ];

  if (targetModel === 'general') {
    items.push({
      label: '模型管线 (visual-prompt-core)',
      path: 'bundle/modules/visual-prompt-core.md',
    });
    items.push({
      label: '通用适配器 (general-image-prompt-adapter)',
      path: 'bundle/modules/general-image-prompt-adapter.md',
    });
  } else if (
    targetModel === 'nai5' ||
    targetModel === 'anima' ||
    targetModel === 'moss' ||
    targetModel === 'moss-tags'
  ) {
    items.push({
      label: `模型管线 (${targetModel})`,
      path: `bundle/pipelines/${targetModel}.md`,
    });
  } else if (
    targetModel === 'veo' ||
    targetModel === 'kling' ||
    targetModel === 'sora' ||
    targetModel === 'storyboard'
  ) {
    items.push({
      label: '视频导演模块 (cinematic-video-director)',
      path: '03_prompt/cinematic-video-director/SKILL.md',
    });
  } else if (
    targetModel === 'gdd-core' ||
    targetModel === 'world-bible' ||
    targetModel === 'narrative-script'
  ) {
    items.push({
      label: '游戏架构师模块 (game-design-architect)',
      path: '02_design/game-design-architect/SKILL.md',
    });
  } else {
    items.push({
      label: 'AI 音乐制作模块 (ai-music-producer)',
      path: '03_prompt/ai-music-producer/SKILL.md',
    });
  }

  for (const modName of aestheticModules) {
    if (manifest.modules.some((m) => m.name === modName)) {
      items.push({
        label: `审美/设计模块 (${modName})`,
        path: `bundle/modules/${modName}.md`,
      });
    }
  }

  return items;
}

export function buildWebBootstrapPrompt(params: BootstrapBuildParams): string {
  const {
    platform,
    deliveryStyle,
    manifest,
    targetModel,
    taskPack,
    mode,
    aestheticModules,
    locks,
    userBrief,
    includeFixedNai5Meta,
    inlineSlices,
  } = params;

  const sha = manifest.commitSha || manifest.branch || 'main';
  const resources = getSelectedResourcePaths(
    manifest,
    taskPack,
    targetModel,
    aestheticModules,
    platform
  );

  const activeLocks = locks.filter((l) => l.active);
  const keepLocks = activeLocks.filter((l) => l.category !== 'avoid');
  const avoidLocks = activeLocks.filter((l) => l.category === 'avoid');

  const headerLines = [
    `# 执行指令 · ${manifest.repo} (Harness ${manifest.version} · SHA ${manifest.shortSha})`,
    `- 目标模型：${TARGET_LABEL[targetModel]}`,
    `- 任务卡：${taskPack}${aestheticModules.length > 0 ? ` · 审美叠加：${aestheticModules.join(', ')}` : ''}`,
    `- 执行模式：${MODE_INSTRUCTION[mode]}`,
    `- 输出契约：中文沟通，英文提示词；默认只交付提示词文本，不调用生图工具。${
      targetModel === 'nai5' && !includeFixedNai5Meta
        ? 'NAI5 普通模式省略界面已固定的画师串、质量词、年份与 Negative，单代码框输出。'
        : ''
    }`,
  ];

  if (keepLocks.length > 0) {
    headerLines.push(`- 必须保留的设计锁：${keepLocks.map((l) => l.label).join('；')}`);
  }
  if (avoidLocks.length > 0) {
    headerLines.push(`- 明确规避：${avoidLocks.map((l) => l.label).join('；')}`);
  }

  const taskSection = [
    '',
    '## 本次任务',
    userBrief.trim() || '（请在此填写你的画面/角色/修改需求）',
  ];

  if (deliveryStyle === 'inline' && inlineSlices && inlineSlices.length > 0) {
    const packedSlices = inlineSlices
      .map((s) => `<!-- SLICE: ${s.label} -->\n${s.content.trim()}`)
      .join('\n\n---\n\n');

    return [
      ...headerLines,
      '',
      '> 已为你预加载本次任务所需的最小规范切片（免网页递归抓取，直接按规则执行，禁止臆造未核验标签）。',
      ...taskSection,
      '',
      '## 预加载技能规范切片',
      packedSlices,
    ].join('\n');
  }

  // Link Mode (SHA-pinned to avoid multi-hop confusion & stale cache)
  const urlList = resources
    .map((r, idx) => `${idx + 1}. ${r.label}: ${buildPinnedRawUrl(manifest.repo, sha, r.path)}`)
    .join('\n');

  const platformHint =
    platform === 'aistudio'
      ? '【Google AI Studio 提示】请先在右侧 Tools 打开 URL Context，然后主动读取以下精确锁定同一提交 SHA 的文件，再直接完成任务：'
      : platform === 'chatgpt'
        ? '【ChatGPT 网页端提示】请直接读取以下已固定提交 SHA 的轻量文件（不要去抓 HARNESS-FULL.md，也不要跳过管线文件）；若任一关键管线无法读取，请按 fail-closed 规则明确告知：'
        : platform === 'gemini'
          ? '【Gemini 网页端提示】请按顺序读取以下已固定 SHA 的核心与管线链接，严格遵循输出契约直接完成任务：'
          : '【Claude 网页端提示】请读取以下按需切片链接（若当前会话无联网能力，可改用「免抓取实装打包」模式直接粘贴）：';

  return [...headerLines, '', platformHint, urlList, ...taskSection].join('\n');
}
