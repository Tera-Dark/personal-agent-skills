import type {
  CompileMode,
  DiagnosticFinding,
  RepoManifest,
  RouteRecommendation,
  TargetModel,
  TaskPackId,
} from './types';

export interface TokenBudgetSummary {
  coreTokens: number;
  taskPackTokens: number;
  pipelineTokens: number;
  extraModuleTokens: number;
  totalPackTokens: number;
  fullHarnessTokens: number;
  savedTokens: number;
  savedPercent: number;
}

const PIPELINE_ESTIMATED_TOKENS: Record<TargetModel, number> = {
  nai5: 7829, // visual-prompt-core + danbooru-tag-gate + nai5-renderer
  anima: 5409, // visual-prompt-core + danbooru-tag-gate + anima-renderer
  moss: 5556, // visual-prompt-core + moss-image-renderer
  'moss-tags': 7596, // visual-prompt-core + danbooru-tag-gate + moss-image-renderer
  general: 3667, // visual-prompt-core + general-image-prompt-adapter
  veo: 1450,
  kling: 1450,
  sora: 1450,
  storyboard: 1650,
  'gdd-core': 1500,
  'world-bible': 1550,
  'narrative-script': 1500,
  suno: 1350,
  udio: 1350,
  lyria: 1300,
};

export function analyzePromptIntent(
  brief: string,
  fallbackModel: TargetModel = 'nai5',
  fallbackPack: TaskPackId = 'portrait'
): RouteRecommendation {
  const lower = brief.toLowerCase();
  const reasons: string[] = [];

  // 1. Target Model Detection
  let targetModel: TargetModel = fallbackModel;
  if (/\banima\b/.test(lower)) {
    targetModel = 'anima';
    reasons.push('检测到 Anima 目标模型，启用 Tag + NL 混合编译管线');
  } else if (/moss.*tag|moss-tags|moss.*标签/.test(lower)) {
    targetModel = 'moss-tags';
    reasons.push('检测到 MOSS Tags 需求，启用 MOSS + Danbooru Tag Gate 管线');
  } else if (/\bmoss\b/.test(lower)) {
    targetModel = 'moss';
    reasons.push('检测到 MOSS-Image 目标模型，默认采用 Caption 管线（免强制查标签）');
  } else if (/nai5|novelai|nai\b/.test(lower)) {
    targetModel = 'nai5';
    reasons.push('检测到 NAI5 目标模型，遵循界面固定画师/质量词省略规则');
  } else if (/通用|midjourney|flux|mj\b|general/.test(lower)) {
    targetModel = 'general';
    reasons.push('检测到通用生图模型需求，切换为 General Adapter');
  }

  // 2. Mode Detection
  let mode: CompileMode = 'FULL_CREATIVE';
  const promptOnlyHit = /只输出提示词|只要提示词|只要\s*prompt|prompt\s*only|单框|直接给提示词|不要解释/.test(
    lower
  );
  const fastVariantHit = /只改|仅改|微调|换个光线|换一下|保持其他不变|保留其他|fast\s*variant|小改/.test(
    lower
  );

  if (promptOnlyHit) {
    mode = 'PROMPT_ONLY';
    reasons.push('开启 PROMPT ONLY：隐藏中间设计简报，直接输出单框可复制结果');
  } else if (fastVariantHit) {
    mode = 'FAST_VARIANT';
    reasons.push('识别为局部微调，启用 FAST VARIANT 严格锁定未提及维度');
  }

  // 3. Multi-character & Task Pack Detection
  const multiCharacter = /双人|两个人|两人|情侣|cp|互动|duo|two\s+girls|two\s+boys|1boy.*1girl|2girls|2boys/.test(
    lower
  );
  let taskPack: TaskPackId = fallbackPack;

  if (fastVariantHit && !multiCharacter) {
    taskPack = 'fast-variant';
    reasons.push('加载轻量 fast-variant 任务卡（170 tokens）降低上下文干扰');
  } else if (multiCharacter) {
    taskPack = 'cinematic-duo';
    reasons.push('识别为双人互动画面，匹配 cinematic-duo 任务卡与分角色结构');
  } else if (/海报|封面|杂志|排版|文字|poster|key\s*visual|kv|title\s*card|联动/.test(lower)) {
    taskPack = 'concept-poster';
    reasons.push('识别为海报/主视觉需求，匹配 concept-poster 任务卡');
  } else if (/立绘|头像|肖像|人设|半身|oc|portrait|特写|角色/.test(lower)) {
    taskPack = 'portrait';
    reasons.push('识别为单人肖像/角色需求，匹配 portrait 任务卡');
  }

  // 4. Aesthetic Overlay Detection
  const aestheticModules: string[] = [];
  if (/小画师|蒸蒸|zheng|米画师|女性向|作者感|活人感|高定肖像|女画师|约稿/.test(lower)) {
    aestheticModules.push('small-artist-brain');
    reasons.push('挂载 small-artist-brain 审美决策覆盖层');
  }
  if (/本质发散|追本溯源|聪明的抄|抽离重构|发散设计|去皮留核|essence\s*divergence|invisible\s*imitation/.test(lower)) {
    aestheticModules.push('essence-divergence-brain');
    reasons.push('挂载 essence-divergence-brain 追本溯源本质发散模块');
  }
  if (/电影感|日系电影|抓拍|纪实|生活流|观察机位|镜头|雨夜|街头|cinematic|美学摄影|光影摄影/.test(lower)) {
    aestheticModules.push('japanese-cinematic-composition');
    reasons.push('挂载 japanese-cinematic-composition 机位与决定性瞬间模块');
  }
  if (/排版|版式|字体|杂志|破框|editorial|poster|海报/.test(lower)) {
    aestheticModules.push('editorial-layout-design');
    reasons.push('挂载 editorial-layout-design 图文平面构成模块');
  }
  if (/人设|服设|服装|高定|立绘|oc|character\s*sheet|极繁|二游|亚萌|亚文化|地雷|水手|阴阳师|和风|妖异|振袖|狩衣/.test(lower)) {
    aestheticModules.push('character-design-engine');
    reasons.push('挂载 character-design-engine 轮廓与宅向服装工程模块');
  }
  if (/插画|立绘|阴阳师|妖异|亚萌|亚文化|二游|氛围|审美|灵性/.test(lower)) {
    aestheticModules.push('aesthetic-director-core');
    aestheticModules.push('illustration-direction');
    reasons.push('挂载 aesthetic-director-core 与 illustration-direction 统合宅向审美与画面命题');
  }

  if (reasons.length === 0) {
    reasons.push('使用默认 L1 核心 + 所选任务卡与模型管线编译');
  }

  return {
    targetModel,
    taskPack,
    mode,
    aestheticModules: Array.from(new Set(aestheticModules)),
    reasons,
    multiCharacter,
  };
}

export function calculateTokenBudget(
  manifest: RepoManifest,
  taskPack: TaskPackId,
  targetModel: TargetModel,
  extraModuleNames: string[]
): TokenBudgetSummary {
  const coreTokens = manifest.core_tokens || 5447;
  const taskPackTokens = manifest.task_packs[taskPack]?.tokens ?? 373;

  const pipelineKey =
    targetModel === 'nai5' ||
    targetModel === 'anima' ||
    targetModel === 'moss' ||
    targetModel === 'moss-tags'
      ? targetModel
      : null;

  const pipelineModuleNames =
    targetModel === 'general'
      ? ['visual-prompt-core', 'general-image-prompt-adapter']
      : pipelineKey
        ? manifest.pipeline_packs[pipelineKey]?.modules ?? []
        : [];

  const pipelineTokensFromManifest = pipelineModuleNames.reduce((sum, name) => {
    const found = manifest.modules.find((m) => m.name === name);
    return sum + (found?.tokens_skill ?? 0);
  }, 0);

  const pipelineTokens =
    pipelineTokensFromManifest > 0
      ? pipelineTokensFromManifest
      : PIPELINE_ESTIMATED_TOKENS[targetModel];

  const uniqueExtra = extraModuleNames.filter((name) => !pipelineModuleNames.includes(name));
  const extraModuleTokens = uniqueExtra.reduce((sum, name) => {
    const found = manifest.modules.find((m) => m.name === name);
    return sum + (found?.tokens_skill ?? 1800);
  }, 0);

  const totalPackTokens = coreTokens + taskPackTokens + pipelineTokens + extraModuleTokens;
  const fullHarnessTokens = manifest.full_tokens || 249470;
  const savedTokens = Math.max(0, fullHarnessTokens - totalPackTokens);
  const savedPercent = Number(((savedTokens / fullHarnessTokens) * 100).toFixed(1));

  return {
    coreTokens,
    taskPackTokens,
    pipelineTokens,
    extraModuleTokens,
    totalPackTokens,
    fullHarnessTokens,
    savedTokens,
    savedPercent,
  };
}

export function analyzeRepoDiagnostics(manifest: RepoManifest): DiagnosticFinding[] {
  const findings: DiagnosticFinding[] = [];

  // 1. Check multi-hop web fetch friction (Core + L2 + Pipeline + Tag Index)
  const heavyFullModules = manifest.modules
    .filter((m) => m.tokens_full_bundle > 15000)
    .sort((a, b) => b.tokens_full_bundle - a.tokens_full_bundle);

  if (heavyFullModules.length > 0) {
    findings.push({
      id: 'heavy-l3-modules',
      severity: 'high',
      title: `有 ${heavyFullModules.length} 个模块的完整引用包超过 15k tokens`,
      detail: `${heavyFullModules
        .slice(0, 3)
        .map((m) => `${m.name} (${m.tokens_full_bundle.toLocaleString()}t)`)
        .join('、')} 在网页端若被整包加载，极易稀释模型对输出格式与设计锁的注意力。`,
      actionableTip:
        '在 ChatGPT / Gemini 网页端优先使用本工作台的「按需轻量切片打包」，只注入 1 张任务卡 + 1 条模型管线 + 1 个目标审美模块，可将上下文压缩 95% 以上。',
      relatedModules: heavyFullModules.map((m) => m.name),
    });
  }

  // 2. Check trigger overlap across active modules
  const triggerMap = new Map<string, string[]>();
  for (const mod of manifest.modules) {
    const tokens = mod.triggers
      .split(/[,，]/)
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length >= 2 && t !== 'any request' && t !== 'any creative task');
    for (const token of tokens) {
      const list = triggerMap.get(token) ?? [];
      if (!list.includes(mod.name)) list.push(mod.name);
      triggerMap.set(token, list);
    }
  }

  const collisions = Array.from(triggerMap.entries())
    .filter(([, mods]) => mods.length >= 3)
    .sort((a, b) => b[1].length - a[1].length);

  if (collisions.length > 0) {
    const topExamples = collisions
      .slice(0, 4)
      .map(([kw, mods]) => `「${kw}」→ ${mods.join(' / ')}`)
      .join('；');
    findings.push({
      id: 'trigger-collisions',
      severity: 'medium',
      title: `检测到 ${collisions.length} 个高频触发词同时命中 3 个以上模块`,
      detail: `例如 ${topExamples}。网页端模型在缺少明确优先级约束时，容易同时加载多个设计模块导致输出冗长或互相覆盖。`,
      actionableTip:
        '建议在 L1 router-quickstart 中为「插画/海报/立绘」增加显式单选互斥规则，或在提问时用「任务卡 + 模型」固定路由。',
      relatedModules: Array.from(new Set(collisions.flatMap(([, mods]) => mods))).slice(0, 6),
    });
  }

  // 3. Danbooru Tag Gate web fetch bottleneck
  if (manifest.tag_index && manifest.tag_index.total_tags > 50000) {
    findings.push({
      id: 'tag-gate-web-friction',
      severity: 'high',
      title: '网页端 AI 难以可靠执行多跳 Danbooru 分片核验',
      detail: `你的标签索引包含 ${manifest.tag_index.total_tags.toLocaleString()} 条分片数据。ChatGPT / Gemini 网页端在一次对话中通常不会逐个计算前缀并请求 raw JSON 分片，导致模型凭记忆臆造角色或服设标签。`,
      actionableTip:
        '先在本工作台「标签核验门」批量核验角色/作品/核心标签并一键锁入，再编译提示词或打包带入网页 AI，彻底杜绝幻觉标签。',
      relatedModules: ['danbooru-tag-gate', 'nai5-renderer', 'anima-renderer'],
    });
  }

  // 4. L1 Core Token Budget Health
  const l1Ratio = (manifest.core_tokens / 6600) * 100;
  findings.push({
    id: 'l1-budget-health',
    severity: l1Ratio > 90 ? 'medium' : 'info',
    title: `L1 常驻核心占用 ${manifest.core_tokens.toLocaleString()} / 6,600 tokens (${l1Ratio.toFixed(0)}%)`,
    detail:
      l1Ratio > 90
        ? 'L1 核心已接近 6,600 tokens 上限，继续在 personal-identity-profile 中追加长期规则可能挤占首轮任务注意力。'
        : 'L1 核心体积控制健康，距离 6,600 tokens 红线仍有余量，适合直接内联进网页对话首条消息。',
    actionableTip:
      '将高频但仅针对特定模型的细节（如 NAI5 多人分框语法、MOSS 坐标）留在 L2/Pipeline，L1 只保留不可违背的个人偏好与输出契约。',
    relatedModules: ['personal-identity-profile', 'creative-skill-router'],
  });

  // 5. Stub / Planned tool modules check
  const lightToolModules = manifest.modules.filter(
    (m) => m.layer === '05_tools' && m.tokens_skill < 300
  );
  if (lightToolModules.length > 0) {
    findings.push({
      id: 'thin-tool-cards',
      severity: 'info',
      title: `${lightToolModules.length} 个 05_tools 技术卡片仍为精简骨架（< 300 tokens）`,
      detail: `${lightToolModules.map((m) => m.name).join('、')} 目前偏向占位卡片，网页端触发时容易产生模糊建议。`,
      actionableTip:
        '可使用下方「AI Skill 精修器」为这些模块补齐最小可执行输入输出契约，或继续按当前策略保持 fail-closed。',
      relatedModules: lightToolModules.map((m) => m.name),
    });
  }

  return findings;
}
