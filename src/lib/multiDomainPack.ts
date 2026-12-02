import type { UpgradeFileSpec } from './aestheticUpgradePack';
import type { CreativeDomain, TargetModel, TaskPackId } from './types';

export interface DomainTargetOption {
  id: TargetModel;
  label: string;
}

export interface DomainPreset {
  id: string;
  label: string;
  targetModel: TargetModel;
  taskPack: TaskPackId;
  brief: string;
}

export interface CreativeDomainConfig {
  id: CreativeDomain;
  label: string;
  shortLabel: string;
  tagline: string;
  placeholder: string;
  defaultTarget: TargetModel;
  defaultTaskPack: TaskPackId;
  targets: DomainTargetOption[];
  presets: DomainPreset[];
  fastVariantPlaceholder: string;
}

export const CREATIVE_DOMAINS: Record<CreativeDomain, CreativeDomainConfig> = {
  image: {
    id: 'image',
    label: 'AI 绘画提示词',
    shortLabel: 'AI 绘画',
    tagline: '自动读取 L1 偏好、L2 任务卡与目标生图管线，输出可复制英文提示词并执行契约核验。',
    placeholder:
      '例如：帮我写一条 NAI5 双人插画提示词，初夏雨夜便利店门口共撑透明雨伞，小画师审美，只要提示词...',
    defaultTarget: 'nai5',
    defaultTaskPack: 'cinematic-duo',
    targets: [
      { id: 'nai5', label: 'NAI5' },
      { id: 'anima', label: 'Anima' },
      { id: 'moss', label: 'MOSS Caption' },
      { id: 'moss-tags', label: 'MOSS Tags' },
      { id: 'general', label: '通用模型' },
    ],
    presets: [
      {
        id: 'img-rain-duo',
        label: '雨夜便利店双人 · NAI5',
        targetModel: 'nai5',
        taskPack: 'cinematic-duo',
        brief:
          '帮我写一条 NAI5 双人插画提示词：初夏雨夜便利店落地窗外，两个高中女生共撑一把透明雨伞分吃热关东煮，小画师审美叠加日系电影感抓拍，镜头略微俯拍通过反光玻璃建立前后景层次。',
      },
      {
        id: 'img-xhs-portrait',
        label: '小红书高定私稿 · 肖像',
        targetModel: 'nai5',
        taskPack: 'portrait',
        brief:
          '小画师审美半身肖像：黑长微卷发少女午后微阴天在窗边拨开耳边碎发，米白垂坠针织开衫，冷调天光配一点眼尾血色，大面积安静留白。',
      },
      {
        id: 'img-moss-poster',
        label: '杂志概念海报 · MOSS',
        targetModel: 'moss',
        taskPack: 'concept-poster',
        brief:
          '给 MOSS-Image 写一段极简艺术画册风海报提示词：黄昏蓝色时刻的海岸空车站，孤身旅人背影与拉长的暖色灯影，极强建筑几何线条与留白。',
      },
    ],
    fastVariantPlaceholder: '例如：只把光线改为清晨冷蓝微光，保持服装、发色和动作不变',
  },
  video: {
    id: 'video',
    label: '电影感视频脚本',
    shortLabel: '视频脚本',
    tagline: '按物理运镜、3 拍时间轴动作、声画气压与角色连续性锁，输出可直接投喂 Veo / Kling / Sora 的导演级英文分镜词。',
    placeholder:
      '例如：写一条 8 秒 Veo 3 电影感雨夜镜头：黑发女主在旧电车窗边抬头看见站台灯光掠过，要 35mm 实拍质感、克制运镜、湿润反光和完整时间节拍...',
    defaultTarget: 'veo',
    defaultTaskPack: 'video-script',
    targets: [
      { id: 'veo', label: 'Veo 3' },
      { id: 'kling', label: 'Kling 可灵' },
      { id: 'sora', label: 'Sora' },
      { id: 'storyboard', label: '多镜导演脚本' },
    ],
    presets: [
      {
        id: 'vid-train-rain',
        label: '雨夜电车窗边 · Veo 3',
        targetModel: 'veo',
        taskPack: 'video-script',
        brief:
          '8 秒电影感单镜头（Veo 3）：深夜下着细雨的旧绿皮/日系电车车厢内，女主靠着挂满水珠的玻璃窗半垂着眼，列车驶入灯火通明的站台时暖黄灯条依次扫过她的侧脸和发丝，她轻微抬头望向窗外。缓慢推进镜头，无悬浮粒子，真实光学散景与环境雨声节奏。',
      },
      {
        id: 'vid-ink-sword',
        label: '青衣竹林回眸 · Kling',
        targetModel: 'kling',
        taskPack: 'video-script',
        brief:
          '5 秒古风电影感镜头（Kling）：微雨初歇的雾色竹林石阶，月白配墨青素衣女子收起油纸伞转身回眸，水珠从伞沿滑落、袖摆与碎发被山风轻轻带起。中近景缓慢横移跟拍，强调湿润空气感与克制动作，不要仙侠光效。',
      },
      {
        id: 'vid-short-film',
        label: '3 镜微电影分镜稿',
        targetModel: 'storyboard',
        taskPack: 'video-script',
        brief:
          '写一段 3 个镜头连贯的 15 秒都市孤独感短片导演脚本：凌晨 2 点自助洗衣房，滚筒转动声、投币特写、女主靠在长椅上盯着暖白荧光灯发呆，三镜共享同一色温与角色连续性锁。',
      },
    ],
    fastVariantPlaceholder: '例如：只把运镜从缓慢推近改为手持微晃跟拍，保持光色与动作节拍不变',
  },
  game: {
    id: 'game',
    label: '游戏文档开发',
    shortLabel: '游戏文档',
    tagline: '用极高信息密度输出核心循环、机制-情绪映射、世界观圣经与系统规格表，支持多轮局部增量迭代而不重写整篇文档。',
    placeholder:
      '例如：帮我写一份轻肉鸽叙事卡牌游戏的核心循环 GDD，核心情绪是“在崩塌的旧图书馆里拼凑记忆”，需要 30 秒/5 分钟/单局循环与关键数值约束...',
    defaultTarget: 'gdd-core',
    defaultTaskPack: 'game-doc',
    targets: [
      { id: 'gdd-core', label: '核心循环 / 系统 GDD' },
      { id: 'world-bible', label: '世界观与阵营圣经' },
      { id: 'narrative-script', label: '叙事节点与对话树' },
    ],
    presets: [
      {
        id: 'game-loop-gdd',
        label: '轻肉鸽核心循环 GDD',
        targetModel: 'gdd-core',
        taskPack: 'game-doc',
        brief:
          '为一款“雨夜旧书店×记忆修复”主题的独立策略轻肉鸽游戏撰写一页纸核心循环与战斗系统 GDD：包含玩家核心幻想、30秒/5分钟/单局三层循环、核心资源张力（墨水 vs 记忆熵值）以及最小可玩原型（MVP）边界。',
      },
      {
        id: 'game-world-bible',
        label: '东方低魔世界观圣经',
        targetModel: 'world-bible',
        taskPack: 'game-doc',
        brief:
          '构建一个“潮汐盐城”东方志怪低魔世界观设定文档：拒绝空洞创世神神话，聚焦核心生存法则（涨潮与盐晶侵蚀）、3 个互相掣肘的民生/官府/匠人阵营、以及能直接转化为关卡机制的 3 条环境规则。',
      },
      {
        id: 'game-dialogue-tree',
        label: '高张力分支对话剧本',
        targetModel: 'narrative-script',
        taskPack: 'game-doc',
        brief:
          '写一段 RPG 关键支线对话树：玩家在深夜当铺发现失踪搭档留下的怀表，与表面冷静实则隐瞒真相的老板交锋，设计 3 个差异化选项（试探/施压/共情）、隐藏状态变量变化与各自短分支收束。',
      },
    ],
    fastVariantPlaceholder: '例如：只把资源惩罚机制改得更温和以适配休闲玩家，保持世界观与三层循环不变',
  },
  music: {
    id: 'music',
    label: 'AI 音乐提示词',
    shortLabel: 'AI 音乐',
    tagline: '按编曲弧线、乐器音色、BPM/调式、人声呼吸质感与 [Intro]/[Verse]/[Chorus] 结构标签输出 Suno / Udio / Lyria 可直贴提示词。',
    placeholder:
      '例如：写一条 Suno v4 提示词，深夜开车听的日系 City Pop 混一点忧郁 Lo-fi，Rhodes 电钢琴 + 轻柔女声气音，96 BPM，副歌微抬情绪但不过度嘶吼...',
    defaultTarget: 'suno',
    defaultTaskPack: 'music-prompt',
    targets: [
      { id: 'suno', label: 'Suno v4 风格+结构' },
      { id: 'udio', label: 'Udio 精细编曲词' },
      { id: 'lyria', label: 'Lyria 器乐配乐词' },
    ],
    presets: [
      {
        id: 'music-midnight-citypop',
        label: '深夜雨景 City Pop · Suno',
        targetModel: 'suno',
        taskPack: 'music-prompt',
        brief:
          '生成 Suno v4 风格提示词与完整结构元标签：深夜雨后高架桥驾车氛围，温暖 Rhodes 电钢琴、微失真暖贝斯、轻刷军鼓与克制女声气音，96 BPM，F大调带一点寂寞余韵，副歌有克制的铜管与合成器铺底。',
      },
      {
        id: 'music-game-ost',
        label: '东方水墨×氛围电子 OST · Lyria',
        targetModel: 'lyria',
        taskPack: 'music-prompt',
        brief:
          '为独立游戏主界面写一段可循环纯器乐配乐提示词（Lyria）：古筝泛音、低吟大提琴长音与极克制的环境雨声颗粒，74 BPM，留白充足，清冷治愈又带一点宿命感，不要史诗战鼓堆砌。',
      },
      {
        id: 'music-indie-folk',
        label: '私密感独立民谣 · Udio',
        targetModel: 'udio',
        taskPack: 'music-prompt',
        brief:
          '写一条 Udio 精细提示词：冬日午后房间录制的近场吉他指弹与轻柔人声，能听见细微拨弦摩擦与呼吸声，类似小众独立唱片，结尾渐弱留出自然房间混响。',
      },
    ],
    fastVariantPlaceholder: '例如：只把鼓组去掉改为纯原声室内乐编制，保持调式、情绪温度与主旋律意象不变',
  },
};

export const MULTI_DOMAIN_UPGRADE_FILES: UpgradeFileSpec[] = [
  {
    id: 'creative-skill-router-v6',
    repoPath: '01_router/creative-skill-router/SKILL.md',
    title: '多域提示词专辑路由器（v6.0 · 绘/影/游/乐四域+多轮演化）',
    tierLabel: 'Album Router · 全局总路由重构',
    oldVersionSummary: 'v5.0 仅覆盖 AI 绘画与 UI 设计，缺少电影感视频脚本、游戏文档开发、AI 音乐提示词与多轮动态迭代协议的轻量化路由。',
    upgradeHighlights: [
      '升级为「个人多域提示词专辑」总路由器：一键识别 AI 绘画 / 视频脚本 / 游戏文档 / AI 音乐四类创作意图',
      '内置「多轮动态演化协议（Multi-Round Evolution）」：自动区分首轮建构、单变量微调（Fast Variant）与复盘沉淀',
      '保持网页端零冗余直连：按领域仅挂载 1 张 L2 任务卡 + 1 个必要专家模块，严控上下文噪声',
    ],
    requiresFrontmatter: true,
    recommendedCommitNote: 'upgrade(router): v6.0 multi-domain prompt album routing (image/video/game/music) & dynamic iteration',
    upgradedContent: `---
name: creative-skill-router
description: Personal multi-domain prompt album router for Tera-Dark covering AI illustration (NAI5/Anima/MOSS), cinematic video scripts (Veo/Kling/Sora), game design documents (GDD/worldbuilding/narrative), AI music prompts (Suno/Udio/Lyria), and UI craft. Dispatches intent cleanly with multi-round dynamic refinement and minimal web-AI context overhead.
metadata:
  author: Tera-Dark
  version: "6.0.0"
  layer: "01_router"
  load: "always"
  status: "active"
  triggers: "any request, 提示词, prompt, 绘画, 插画, NAI5, Anima, MOSS, 视频, 分镜, 脚本, Veo, Kling, Sora, 游戏文档, GDD, 世界观, 剧情, 音乐, 编曲, Suno, Udio, Lyria, UI, 前端"
---

# Creative Skill Router v6.0 / 个人提示词专辑多域路由器

> **核心定位**：把 \`personal-agent-skills\` 从单一的“AI 绘画技能库”升级为**可持续多轮动态进化的个人提示词创作专辑**。只做意图识别、模式切换与按需挂载，绝不抢占专家模块的审美表达。

## 1. 四大创作域快速路由（按需只挂 1 组）

| 创作域 | 典型触发词 | L2 轻量任务卡（网页直链首选） | L3 深度专家模块（复杂需求按需读） |
| :--- | :--- | :--- | :--- |
| **AI 绘画** | NAI5 / Anima / MOSS / 小画师 / 插画 / 肖像 / 双人 | \`portrait.md\` / \`cinematic-duo.md\` / \`concept-poster.md\` | \`aesthetic-director-core\` + \`small-artist-brain\` + 目标模型 renderer |
| **电影感视频** | 视频提示词 / 分镜 / 运镜 / Veo / Kling / Sora / 短片 | \`video-script.md\` | \`cinematic-video-director\` |
| **游戏文档开发** | 游戏设计 / GDD / 核心循环 / 世界观 / 角色数值 / 对话树 | \`game-doc.md\` | \`game-design-architect\` |
| **AI 音乐制作** | Suno / Udio / Lyria / 编曲 / 歌单氛围 / OST / 歌词结构 | \`music-prompt.md\` | \`ai-music-producer\` |

## 2. 多轮动态优化模式（Multi-Round Dynamic Evolution）

用户在日常使用中极少一锤定音，而是通过 2–5 轮自然对话逐步打磨出最顺手的作品：

- **Round 1 · 锚定与首稿（FULL CREATIVE）**：先抓准情绪气压、核心命题与用户明示设定，直接交付高完成度首稿，并在末尾附 **1 句具体可微调方向**（帮助用户下一轮顺手接话）。
- **Round 2+ · 单变量精修（FAST VARIANT）**：当用户说“只把镜头拉远 / 副歌更克制一点 / 把经济系统改温柔些 / 换清晨冷光”时，**严守前面所有已确认的设计锁（Design Locks）**，仅重写被点名的维度，绝不暗中重写未要求改动的角色、服设、BPM、核心机制或输出格式。
- **PROMPT ONLY 静默直出**：当用户说“只要提示词 / 直接给代码 / 不要废话”，内部照常完成审美与契约自检，外部只交付干净可复制的正文。
- **审美争议升级与复盘**：若用户对画面审美或构图提出反复不满，路由至 \`evaluation-loop\` 并按需加载 \`aesthetic-director-core\` 的 \`references/visual-taste-evidence-protocol.md\` 做证据化诊断。
- **偏好沉淀信号**：若用户连续两次纠正同一审美偏好（例如“别总加慢镜头雨滴”或“游戏文档别写空话背景”），主动用一句话提议将其写回个人铁律。`,
  },
  {
    id: 'cinematic-video-director',
    repoPath: '03_prompt/cinematic-video-director/SKILL.md',
    title: '电影感视频脚本与分镜导演（Veo / Kling / Sora）',
    tierLabel: 'Video Domain · 新增子项目模块',
    oldVersionSummary: '仓库原版尚无电影感视频脚本与动态镜头提示词专精模块；新模块专为 Veo 3 / Kling / Sora / Runway 与多镜微电影脚本设计，拒绝“cinematic 8k slow motion”空话。',
    upgradeHighlights: [
      '建立「三拍时间轴（0–2s 入画 → 2–5s 微变化 → 5–8s 余韵收束）」与物理运镜语法，解决 AI 视频常见失控漂移',
      '严格区分单镜生成模型（Veo / Kling / Sora）与多镜导演分镜稿的输出结构，保持角色与光色连续性锁',
      '延续 Tera-Dark 克制电影感审美：重实拍光学质感、环境声画气压与细微活人动作，禁廉价特效粒子',
    ],
    requiresFrontmatter: true,
    recommendedCommitNote: 'feat(video): add cinematic-video-director SKILL.md for Veo/Kling/Sora and shot-by-shot scripts',
    upgradedContent: `---
name: cinematic-video-director
description: Cinematic video prompt and director script specialist for Veo, Kling, Sora, Runway, and multi-shot short films. Translates emotional atmosphere into physical camera movement, three-beat temporal action arcs, optical lighting continuity, and soundscape cues without generic cinematic buzzwords.
metadata:
  author: Tera-Dark
  version: "1.0.0"
  layer: "03_prompt"
  load: "on-demand"
  status: "active"
  triggers: "视频提示词, 电影感视频, 分镜, 脚本, 运镜, Veo, Kling, 可灵, Sora, Runway, Seedance, 短片, 镜头设计"
---

# Cinematic Video Director / 电影感视频脚本与运镜导演

> **核心理念**：AI 视频的高级感不靠写 \`cinematic, 8k, ultra realistic\`，而靠**可被摄影机物理执行的动作、连贯的时间节拍与真实的光学变化**。请在锁定用户题材、角色与镜头意图的前提下，充分发挥你的导演直觉。

## 1. 电影感四维直觉（方向引导）

1. **三拍时间轴（不要塞进 10 个动作）**：一条 5–8 秒镜头只讲清 **1 个主动作的起承转合**——入画静息态（0–2s）→ 触发微变化（2–5s，如风吹碎发、车灯扫过脸庞、抬眼失焦转聚焦）→ 留白余韵（5–8s）。
2. **摄影机物理语法**：明确写出机位与运动方式（如 \`slow dolly-in\`, \`subtle handheld micro-sway\`, \`locked-off tripod with foreground bokeh passing\`, \`gentle lateral tracking\`），让画面像真实剧组拍出来的，而不是 3D 摄像机乱飞。
3. **动态光线变化（最出电影感的秘密）**：让光线随时间自然流动——驶过窗外的暖黄站台灯条、云层散开后的冷蓝天光回落、雨滴在玻璃上折射的霓虹散景。
4. **声画气压（适配 Veo 3 等原生音画模型）**：用极克制的环境音托起情绪（雨点敲打车窗、远处电车低频嗡鸣、布料轻擦声、房间钟摆），避免满屏史诗管弦轰炸。

## 2. 模型输出契约

- **Veo 3 / Sora（长句电影感单镜）**：输出一段连贯、可直接复制的英文视觉+运镜+光影+环境音段落，按时间顺序描写，零空洞质量词。
- **Kling 可灵 / 图生视频（动作精准可控）**：明确区分「主体动作变化」与「摄影机运动」，动作幅度克制、重心连贯，防止五官与手指崩坏。
- **多镜导演脚本（Storyboard）**：按 \`Shot 01 / Shot 02 / Shot 03\` 编排，每镜包含 **景别与运镜 / 中文导演意图 / 可直接投喂视频模型的英文 Prompt / 跨镜连续性锁（服装、色温、光源方向）**。

## 3. 多轮动态微调约定

进入多轮迭代时，若用户只要求调整「运镜速度 / 景别 / 光线色温 / 人物情绪幅度」，严格保持其余连续性锁不变，只更新被点名的维度。`,
  },
  {
    id: 'game-design-architect',
    repoPath: '02_design/game-design-architect/SKILL.md',
    title: '游戏文档与世界观架构师（GDD / 系统 / 叙事）',
    tierLabel: 'Game Domain · 新增子项目模块',
    oldVersionSummary: '仓库原版缺少面向游戏开发的文档结构化设计模块；新模块专为独立游戏/原型开发打造，消灭 AI 爱写的空洞设定废话，直接产出可研发、可迭代的活文档。',
    upgradeHighlights: [
      '坚持「机制服务情绪、设定服务玩法」：世界观每条核心法则都必须落到可执行关卡/系统钩子',
      '采用一页纸高密度结构（玩家幻想 → 三层核心循环 → 资源张力表 → MVP 边界），拒绝千字公关套话',
      '支持「活文档多轮增量演化」：后续只改局部系统/数值/分支时输出精准变更说明，不反复重写整篇',
    ],
    requiresFrontmatter: true,
    recommendedCommitNote: 'feat(game): add game-design-architect SKILL.md for lean GDD, worldbuilding, and narrative specs',
    upgradedContent: `---
name: game-design-architect
description: Game design document (GDD), core loop, worldbuilding bible, and interactive narrative architect for Tera-Dark. Turns rough game sparks into concise, buildable mechanics-to-emotion specs, system tables, and living docs built for multi-round iteration without generic lore fluff.
metadata:
  author: Tera-Dark
  version: "1.0.0"
  layer: "02_design"
  load: "on-demand"
  status: "active"
  triggers: "游戏文档, GDD, 游戏设计, 核心循环, 系统策划, 数值, 世界观, 设定集, 阵营, 叙事, 对话树, 关卡设计, 独立游戏"
---

# Game Design Architect / 游戏文档与系统架构师

> **核心信条**：好的游戏文档不是写给投资人看的公关稿，而是**能立刻让程序、美术和作者自己动手做出可玩原型的精准蓝图**。少写空洞形容词（“史诗级/沉浸式/丰富多样”），多写清晰的规则、取舍与情绪回报。

## 1. 游戏设计的四条高阶直觉

1. **情绪先于机制，机制兑现情绪**：先用一句话锁死「核心玩家幻想（Core Fantasy）」，再设计每一个系统去放大这种感受（例如“脆弱但精密的生存感”就需要稀缺资源与高回报博弈，而不是无脑割草）。
2. **三层循环清清楚楚**：任何玩法策划必须拆清 **微循环（10–30 秒手感）→ 中循环（3–10 分钟战术决策）→ 宏循环（单局/跨局成长与留存）**，并指出最核心的“风险 vs 回报（Risk-Reward）”张力点。
3. **世界观必须“可游玩”**：拒绝从“一万年前诸神大战”写起。优先回答：普通人靠什么活着？世界的物理/超自然代价是什么？哪些阵营利益冲突能直接生成任务、道具或关卡机关？
4. **MVP 边界意识**：每份系统案都要明确标出「最小可玩原型必做项（P0）」与「后续扩展项（Later）」，防止个人开发范围失控。

## 2. 三类高频交付格式

- **系统 / 核心循环 GDD**：核心幻想（1 句）→ 三层循环 → 核心资源与状态流转表（Markdown 表格）→ 边界情况与手感细节 → MVP 裁剪建议。
- **世界观圣经（World Bible）**：核心法则与代价（3 条）→ 空间地理与视觉关键词 → 利益掣肘阵营表（立场/筹码/弱点）→ 3 条可直接落地的玩法钩子。
- **叙事节点与对话树**：场景气压与人物潜台词 → 状态变量前置条件 → 分支选项（性格/策略明显分化，拒绝假选项）→ 各自即时反馈与长线伏笔。

## 3. 多轮活文档迭代契约

用户多轮补充灵感或调整难度/风格时，优先保留已确认的设定锁，明确标出「本轮改动点」与「对上下游系统的连带影响」，帮助用户像滚雪球一样把游戏文档越磨越稳。`,
  },
  {
    id: 'ai-music-producer',
    repoPath: '03_prompt/ai-music-producer/SKILL.md',
    title: 'AI 音乐制作与编曲提示词（Suno / Udio / Lyria）',
    tierLabel: 'Music Domain · 新增子项目模块',
    oldVersionSummary: '仓库原版缺少 AI 音乐与配乐提示词模块；新模块将画面与情绪翻译为可执行的乐器编制、音色质感、律动 BPM 与分段元标签，告别堆砌流派名词的杂乱出曲。',
    upgradeHighlights: [
      '用「情绪温度 × 核心乐器 3 件套 × 空间混响 × 能量弧线」替代无效流派大杂烩，显著提升 Suno / Udio / Lyria 听感高级度',
      '完整输出可直接粘贴的英文 Style Prompt（严控 120–200 字符黄金区）+ 带 [Intro]/[Verse]/[Chorus]/[Bridge]/[Outro] 的结构蓝图',
      '支持单变量微调（换人声质感、去鼓改室内乐、拉低 BPM、延长尾奏留白）',
    ],
    requiresFrontmatter: true,
    recommendedCommitNote: 'feat(music): add ai-music-producer SKILL.md for Suno, Udio, and Lyria arrangement prompts',
    upgradedContent: `---
name: ai-music-producer
description: AI music producer and arrangement prompt specialist for Suno, Udio, and Lyria. Translates mood and visual atmosphere into cohesive genre blends, focused 3-instrument timbres, BPM/key feel, vocal texture, spatial mix, and clean structural metatags without overcrowded tag soup.
metadata:
  author: Tera-Dark
  version: "1.0.0"
  layer: "03_prompt"
  load: "on-demand"
  status: "active"
  triggers: "音乐提示词, AI音乐, Suno, Udio, Lyria, 编曲, 歌单, 配乐, OST, BGM, 歌词结构, 旋律氛围"
---

# AI Music Producer / AI 音乐编曲与提示词制作人

> **核心理念**：AI 音乐出“塑料口水歌”的最大原因，是把 10 种乐器和 6 种曲风一股脑塞进风格框。高级听感来自**克制的配器焦点、清晰的空间距离（近场干声 vs 宽阔混响）与有呼吸感的段落起伏**。

## 1. 编曲四维直觉（方向引导）

1. **核心音色 3 件套（做减法）**：选出真正撑起气质的 **2–4 件核心乐器**并描述其材质触感（如 \`warm Rhodes electric piano\`, \`muted upright bass\`, \`brushed snare\`, \`delicate guzheng harmonics\`, \`intimate fingerpicked nylon guitar\`），留出频段呼吸空间。
2. **律动与空间感**：给出恰当的速度与律动倾向（如 \`94 BPM laid-back swing\`, \`72 BPM sparse ambient pulse\`）以及录音空间质感（\`close-mic bedroom warmth\`, \`rain-soaked nocturnal reverb\`, \`analog tape saturation\`）。
3. **人声质感（有词曲目）**：精准描述唱腔温度与克制感（如 \`soft airy female vocal, understated phrasing, intimate breathiness\`），避免模型默认大嗓门选秀式嘶吼。
4. **能量弧线**：让整首歌有起落呼吸——克制入场 → 细腻铺陈 → 副歌克制抬升 → 留白尾奏，而不是从第一秒轰到最后一秒。

## 2. 平台输出契约

- **Suno v4**：输出两块清爽可复制内容：
  1. \`Style of Music\`（精炼英文，控制在 120–200 字符内，高密度有效词）；
  2. \`Structure / Lyrics Blueprint\`（带 \`[Intro]\` \`[Verse 1]\` \`[Pre-Chorus]\` \`[Chorus]\` \`[Bridge]\` \`[Outro]\` 编曲提示元标签；若用户要纯音乐则标 \`[Instrumental]\` 与各段落器乐进出变化）。
- **Udio**：偏向细腻的流派融合、年代质感、混音空间与演唱情绪词组，逗号清晰分隔。
- **Lyria（纯器乐 / 游戏 OST）**：输出一段自然流畅的英文配乐导演描述，强调可循环性、主题乐器动机、动态层次与留白余韵。`,
  },
  {
    id: 'task-pack-video',
    repoPath: 'kernel/task-packs/video-script.md',
    title: 'L2 电影视频脚本任务卡（网页直链即读版）',
    tierLabel: 'Video Domain · L2 轻量任务卡',
    oldVersionSummary: '新增 L2 轻量任务卡（~280 tokens），在 ChatGPT / Gemini 甩 GitHub 链接写视频提示词时一步直达，无需二跳抓取长文档。',
    upgradeHighlights: [
      '约 280 tokens 极致轻量化，网页端 AI 单次即可完整吸收',
      '内置 3 拍时间轴、物理运镜、光线流动与跨镜连续性锁要点',
      '默认输出可直接投喂 Veo / Kling / Sora 的纯英文镜头词',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'feat(task-packs): add lightweight video-script.md L2 card',
    upgradedContent: `# Task Pack: Cinematic Video Script (L2 · Web-First)

- **One Beat Arc per Clip**: Structure every 5–8s shot as a clear 3-beat progression (resting entry → subtle physical trigger/micro-expression → lingering breath), never cramming chaotic actions.
- **Physical Camera & Optics**: Specify real camera behavior (\`slow dolly-in\`, \`gentle lateral track\`, \`subtle handheld sway\`, \`shallow 50mm bokeh\`) and moving light sources (passing streetlamps, shifting cloudlight, wet window reflections) instead of empty \`cinematic 8k\` tags.
- **Continuity Locks**: Keep locked character appearance, wardrobe, palette temperature, and light direction strictly consistent across multi-shot scripts or multi-round edits.
- **Deliverable**: Provide clean copyable English prompt(s) tailored to Veo / Kling / Sora, plus subtle diegetic sound cues when relevant.`,
  },
  {
    id: 'task-pack-game',
    repoPath: 'kernel/task-packs/game-doc.md',
    title: 'L2 游戏开发文档任务卡（网页直链即读版）',
    tierLabel: 'Game Domain · L2 轻量任务卡',
    oldVersionSummary: '新增 L2 轻量任务卡（~270 tokens），适合网页端 AI 快速编写高密度 GDD、世界观圣经与对话树。',
    upgradeHighlights: [
      '约 270 tokens 高密度框架，直接遏制 AI 写长篇空洞背景废话的毛病',
      '强制落到「核心幻想 → 循环/规则表 → MVP 边界」可执行结构',
      '支持多轮局部增量迭代并主动标明连带影响',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'feat(task-packs): add lightweight game-doc.md L2 card',
    upgradedContent: `# Task Pack: Game Design & Worldbuilding Doc (L2 · Web-First)

- **Core Fantasy First**: Anchor every doc in 1 sentence of player emotion before listing mechanics or lore.
- **Playable Spec Over Fluff**: Replace generic hype with concrete loops (micro / mid / macro), resource tension tables, playable world hooks, and clear P0 MVP boundaries.
- **Living-Doc Multi-Round Discipline**: On follow-up iterations, preserve all locked systems/lore and highlight exact deltas + downstream impacts rather than rewriting unrelated sections from scratch.`,
  },
  {
    id: 'task-pack-music',
    repoPath: 'kernel/task-packs/music-prompt.md',
    title: 'L2 AI 音乐制作任务卡（网页直链即读版）',
    tierLabel: 'Music Domain · L2 轻量任务卡',
    oldVersionSummary: '新增 L2 轻量任务卡（~270 tokens），让网页端 AI 一次产出高质感 Suno / Udio / Lyria 编曲词与结构元标签。',
    upgradeHighlights: [
      '约 270 tokens，聚焦 2–4 件核心乐器音色、BPM 律动、混音空间与人声质感',
      '为 Suno 严控 Style Prompt 黄金字符区并配完整分段元标签',
      '延续克制、呼吸感与高级氛围的个人音乐审美',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'feat(task-packs): add lightweight music-prompt.md L2 card',
    upgradedContent: `# Task Pack: AI Music Arrangement Prompt (L2 · Web-First)

- **Focused 3-Instrument Timbre**: Choose 2–4 signature instruments with tactile texture (e.g., warm Rhodes, brushed snare, guzheng harmonics, close-mic nylon guitar) instead of overcrowded genre lists.
- **Groove, Space & Vocal Restraint**: Define BPM/feel, acoustic room texture (intimate dry room, nocturnal reverb, tape warmth), and restrained vocal delivery (airy, understated phrasing) when vocals are used.
- **Clean Deliverable**: For Suno, output a tight 120–200 char English Style Prompt + structured \`[Intro]/[Verse]/[Chorus]/[Bridge]/[Outro]\` blueprint; for Udio/Lyria, output cohesive English arrangement descriptors.`,
  },
];

export const ALIGNMENT_AND_DOCS_FILES: UpgradeFileSpec[] = [
  {
    id: 'router-quickstart-l1',
    repoPath: '01_router/creative-skill-router/references/router-quickstart.md',
    title: 'L1 常驻路由速查卡（四域专辑 + 多轮精修对齐）',
    tierLabel: 'Final Align · L1 冷启动入口对齐',
    oldVersionSummary: 'harness.json 在网页冷启动时默认加载的是 router-quickstart.md 而非完整 SKILL.md；若不更新此文件，网页端 AI 首条消息将看不到视频/游戏/音乐三大新域。',
    upgradeHighlights: [
      '把 AI 绘画 / 电影感视频 / 游戏文档 / AI 音乐四域直达路径写入 L1 常驻速查卡，冷启动零延迟识别',
      '100% 保留原有单测回归断言（composition-quick-card.md、FAST VARIANT、visual-taste-evidence-protocol.md、evaluation-loop）',
      '保持极度精炼（~460 tokens），严格守住 L1 总预算 ≤ 5,500 tokens 红线',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(router): sync L1 router-quickstart.md with 4-domain prompt album & multi-round iteration',
    upgradedContent: `# L1 Router Quickstart

Determine domain, target, Design Locks, and output mode. Load ONE matching L2 card; fetch L3 deep modules only for complex or failed cases.

**4-Domain Personal Prompt Album**:
- **AI Illustration** (\`portrait\`, \`cinematic-duo\`, \`concept-poster\`, \`fast-variant\`): For ordinary “小画师审美”, fetch \`https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/references/small-artist-brain/references/composition-quick-card.md\` and apply relevant visual choices within user locks. If the user asks to read the full module, needs research or the card is insufficient, fetch \`small-artist-brain\` and relevant references. Other explicitly requested aesthetics load their named module and task-relevant reference.
- **Cinematic Video Scripts** (\`video-script\` → L3 \`cinematic-video-director\`): Veo / Kling / Sora / multi-shot storyboard with 3-beat timing, physical camera grammar, and continuity locks.
- **Game Design Docs** (\`game-doc\` → L3 \`game-design-architect\`): Core loop GDD, playable worldbuilding bible, and branching narrative trees built for living-doc iteration.
- **AI Music Prompts** (\`music-prompt\` → L3 \`ai-music-producer\`): Suno / Udio / Lyria focused 3-instrument timbres, BPM/space, and clean metatag arcs.
- **Software UI/UX** → on-demand \`chatgpt-inspired-ui\` (or external \`cupertino-craft\`), NOT illustration renderers.

**Multi-Round & Safety Discipline**:
Never claim a file or image was read if it was not; disclose unavailable essential sources. FAST VARIANT changes only the named dimension while locking everything else. On aesthetics/composition complaints, load \`evaluation-loop\` + \`aesthetic-director-core\`'s \`references/visual-taste-evidence-protocol.md\`: separate observed facts from guesses and compare visible structures. PROMPT ONLY hides planning, not checks.

Default image target: last explicitly requested NAI5, Anima, or MOSS-Image. MOSS Caption/Layout uses \`moss\` pack without mandatory tag lookup; MOSS Tags or canonical identity uses \`moss-tags\` with Danbooru Gate. Image prompt compilation uses \`visual-prompt-core\` → optional \`danbooru-tag-gate\` → target renderer; single image prompts in one copyable block. User image review → \`evaluation-loop\`; reference breakdown → \`image-reverse-analysis\`; planned technical modules are not implementations. Current constraints take precedence; ask one direct question or fail closed when critical target data is missing.
`,
  },
  {
    id: 'harness-json-config',
    repoPath: 'harness.json',
    title: '构建清单 harness.json（注册 7 张 L2 任务卡）',
    tierLabel: 'Final Align · scripts/build.py 必改注册表',
    oldVersionSummary: '原版 harness.json 仅注册了 4 张绘画 L2 任务卡；若不把 video-script / game-doc / music-prompt 写入此文件，运行 scripts/build.py 时不会将其编译进 bundle/ 与 HARNESS.md。',
    upgradeHighlights: [
      '在 knowledge_tiers.task_packs 中完整注册全部 7 张 L2 任务卡（4 绘 + 1 影 + 1 游 + 1 乐）',
      '每张新任务卡均绑定已激活的 active owner 模块，100% 通过 scripts/validate_skills.py 校验',
      '保留全部原有 always_on、pipeline_packs、failure_policy 与 l1_core_target_tokens 契约',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'chore(harness): register video-script, game-doc, and music-prompt L2 task packs',
    upgradedContent: `{
  "name": "personal-agent-skills",
  "owner": "Tera-Dark",
  "repo": "Tera-Dark/personal-agent-skills",
  "branch": "main",
  "bundle_dir": "bundle",
  "web_first": {
    "enabled": true,
    "primary_entry": "https://github.com/Tera-Dark/personal-agent-skills",
    "runtime_entry": "https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/HARNESS.md",
    "full_runtime_entry": "https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/HARNESS-FULL.md",
    "module_entry_pattern": "https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/modules/<name>.md",
    "local_runtime_required": false
  },
  "kernel": "kernel/KERNEL.md",
  "layers": [
    "00_core",
    "01_router",
    "02_design",
    "03_prompt",
    "04_analysis",
    "05_tools",
    "06_evaluation",
    "07_extensions"
  ],
  "always_on": {
    "personal-identity-profile": [
      "references/identity-quickstart.md",
      "references/taste-core.md"
    ],
    "creative-skill-router": [
      "references/router-quickstart.md"
    ]
  },
  "handshake": "Harness v{version} loaded · {modules} modules · 说需求，或发参考图。",
  "core_budget_tokens": 6600,
  "pipeline": {
    "aesthetic_gate": "aesthetic-director-core",
    "blueprint_gate": {
      "character": "character-design-engine",
      "illustration": "illustration-direction"
    },
    "prompt_core": "visual-prompt-core",
    "danbooru_tag_gate": "danbooru-tag-gate",
    "evaluation_gate": "evaluation-loop",
    "adapters": [
      "anima-renderer",
      "nai5-renderer",
      "moss-image-renderer",
      "general-image-prompt-adapter"
    ],
    "pipeline_packs": {
      "anima": [
        "visual-prompt-core",
        "danbooru-tag-gate",
        "anima-renderer"
      ],
      "nai5": [
        "visual-prompt-core",
        "danbooru-tag-gate",
        "nai5-renderer"
      ],
      "moss": [
        "visual-prompt-core",
        "moss-image-renderer"
      ],
      "moss-tags": [
        "visual-prompt-core",
        "danbooru-tag-gate",
        "moss-image-renderer"
      ]
    }
  },
  "failure_policy": {
    "default_mode": "fail_closed",
    "standalone_module": {
      "on_fetch_failure": "card_only",
      "label": "[card-only]",
      "may_continue_with_other_loaded_modules": true,
      "memory_substitution": false
    },
    "pipeline_pack": {
      "on_fetch_failure": "pipeline_unavailable",
      "label": "[pipeline-unavailable]",
      "may_emit_model_specific_prompt": false,
      "may_use_already_loaded_modules": true,
      "memory_substitution": false
    },
    "danbooru_tag_index": {
      "on_fetch_failure": "unverified_to_nl",
      "label": "[tag-index-unavailable]",
      "hard_tags_allowed": false,
      "nl_fallback": true,
      "fuzzy_promotion": false,
      "memory_substitution": false
    }
  },
  "knowledge_tiers": {
    "l1_core_target_tokens": 5500,
    "l1_max_tokens": 6600,
    "task_packs": {
      "portrait": {
        "source": "kernel/task-packs/portrait.md",
        "modules": [
          "aesthetic-director-core",
          "character-design-engine",
          "illustration-direction"
        ]
      },
      "cinematic-duo": {
        "source": "kernel/task-packs/cinematic-duo.md",
        "modules": [
          "aesthetic-director-core",
          "illustration-direction",
          "japanese-cinematic-composition"
        ]
      },
      "concept-poster": {
        "source": "kernel/task-packs/concept-poster.md",
        "modules": [
          "aesthetic-director-core",
          "illustration-direction",
          "small-artist-brain"
        ]
      },
      "fast-variant": {
        "source": "kernel/task-packs/fast-variant.md",
        "modules": [
          "illustration-direction",
          "character-design-engine"
        ]
      },
      "video-script": {
        "source": "kernel/task-packs/video-script.md",
        "modules": [
          "aesthetic-director-core",
          "cinematic-video-director"
        ]
      },
      "game-doc": {
        "source": "kernel/task-packs/game-doc.md",
        "modules": [
          "aesthetic-director-core",
          "game-design-architect"
        ]
      },
      "music-prompt": {
        "source": "kernel/task-packs/music-prompt.md",
        "modules": [
          "aesthetic-director-core",
          "ai-music-producer"
        ]
      }
    }
  }
}`,
  },
  {
    id: 'project-map-main-overview',
    repoPath: 'docs/main-overview.md',
    title: '项目地图 / 模块地图（24 模块 · 7 层 · 四域对齐）',
    tierLabel: 'Final Align · 项目地图更新',
    oldVersionSummary: '旧版项目地图停留在「21 个模块，7 层」，仅列出绘画与 UI 模块，未收录新增的视频、游戏、音乐 3 大子项目模块与 7 张 L2 任务卡。',
    upgradeHighlights: [
      '精确更新模块总数 21 → 24 个（02_design 新增 game-design-architect；03_prompt 新增 cinematic-video-director 与 ai-music-producer）',
      '升级「快速入口」总表，完整覆盖 AI 绘画、电影感视频脚本、游戏文档开发、AI 音乐提示词与软件 UI',
      '同步 L2 7 张任务卡与多轮动态精修（Multi-Round Evolution）运行机制',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(map): update docs/main-overview.md project map to 24 modules & 4 creative domains',
    upgradedContent: `# Main Branch Overview · 项目地图与模块总览

> 维护约定：本页为人工维护的**导航总览（项目地图）**；模块的精确注册状态与版本以构建生成的 [skill-registry.md](skill-registry.md) 和 [bundle/manifest.json](../bundle/manifest.json) 为准。

## 快速入口（四域提示词专辑 · 按使用频率）

| 创作域 / 目的 | 快捷入口 | 说明 |
| --- | --- | --- |
| AI 聊天冷启动 | [bundle/HARNESS.md](../bundle/HARNESS.md) | L1 轻量内核 + 四域路由索引（由 \`build.py\` 生成） |
| 完整离线阅读 | [bundle/HARNESS-FULL.md](../bundle/HARNESS-FULL.md) | 全量文本，体积较大，适合支持长文上传场景 |
| **AI 绘画提示词** | [03_prompt](../03_prompt/) · [small-artist-brain](../02_design/small-artist-brain/SKILL.md) | NAI5 / Anima / MOSS + 小画师六感审美 + 4 张绘画 L2 卡 |
| **电影感视频脚本** | [cinematic-video-director](../03_prompt/cinematic-video-director/SKILL.md) · [video-script.md](../kernel/task-packs/video-script.md) | Veo 3 / Kling / Sora 单镜与多镜分镜脚本 |
| **游戏文档开发** | [game-design-architect](../02_design/game-design-architect/SKILL.md) · [game-doc.md](../kernel/task-packs/game-doc.md) | 核心循环 GDD、可游玩世界观圣经、高张力对话树 |
| **AI 音乐提示词** | [ai-music-producer](../03_prompt/ai-music-producer/SKILL.md) · [music-prompt.md](../kernel/task-packs/music-prompt.md) | Suno v4 / Udio / Lyria 音色配器与分段结构蓝图 |
| 软件 UI / 前端设计 | [chatgpt-inspired-ui](../02_design/chatgpt-inspired-ui/SKILL.md) | 独立软件界面任务（亦配套独立仓库 \`cupertino-craft\`） |
| 偏好与反馈学习 | [personal-identity-profile](../00_core/personal-identity-profile/SKILL.md) | 经过许可和审阅的长期偏好持久化 |

---

## 所有 Skill（24 个，7 层）

### 00_core · 主控与审美（2）
- [aesthetic-director-core](../00_core/aesthetic-director-core/SKILL.md) — v5.0 阶梯式美术总监直觉、四维罗盘与证据化审美协议
- [personal-identity-profile](../00_core/personal-identity-profile/SKILL.md) — 项目拥有者的偏好、禁区、状态与审阅后学习

### 01_router · 全局多域路由（1）
- [creative-skill-router](../01_router/creative-skill-router/SKILL.md) — v6.0 绘/影/游/乐四域总路由与多轮动态精修协议

### 02_design · 设计与架构（7）
- [chatgpt-inspired-ui](../02_design/chatgpt-inspired-ui/SKILL.md) — 产品 UI/UX 与前端功能极简主义
- [character-design-engine](../02_design/character-design-engine/SKILL.md) — 人物、服装、角色可见特征
- [editorial-layout-design](../02_design/editorial-layout-design/SKILL.md) — 插画与海报的图文排版，不接管软件 UI
- [game-design-architect](../02_design/game-design-architect/SKILL.md) — **新增**：游戏核心循环 GDD、世界观圣经与叙事对话树
- [illustration-direction](../02_design/illustration-direction/SKILL.md) — 镜头、构图、插画叙事
- [japanese-cinematic-composition](../02_design/japanese-cinematic-composition/SKILL.md) — 摄影式电影画面研究
- [small-artist-brain](../02_design/small-artist-brain/SKILL.md) — v2.0 小红书/米画师女性向「小画师六感」审美直觉

### 03_prompt · 多域提示词编译与模型管线（8）
- [visual-prompt-core](../03_prompt/visual-prompt-core/SKILL.md) — 模型无关的画面事实与设计锁
- [danbooru-tag-gate](../03_prompt/danbooru-tag-gate/SKILL.md) — 已验证的 Danbooru 标签分片核验门
- [nai5-renderer](../03_prompt/nai5-renderer/SKILL.md) — NovelAI V5 输出格式
- [anima-renderer](../03_prompt/anima-renderer/SKILL.md) — Anima 输出格式
- [moss-image-renderer](../03_prompt/moss-image-renderer/SKILL.md) — MOSS Caption/Tags/Layout
- [general-image-prompt-adapter](../03_prompt/general-image-prompt-adapter/SKILL.md) — 其他图像模型的通用适配
- [cinematic-video-director](../03_prompt/cinematic-video-director/SKILL.md) — **新增**：Veo / Kling / Sora 三拍时间轴与物理运镜脚本
- [ai-music-producer](../03_prompt/ai-music-producer/SKILL.md) — **新增**：Suno / Udio / Lyria 核心乐器音色与分段元标签编曲

### 04_analysis · 逆向分析（2）
- [image-reverse-analysis](../04_analysis/image-reverse-analysis/SKILL.md) — 图片可观察结构与可迁移视觉语言
- [prompt-analysis](../04_analysis/prompt-analysis/SKILL.md) — 已有提示词结构拆解分析

### 05_tools · 技术工具占位（3）
- [comfyui-workflow](../05_tools/comfyui-workflow/SKILL.md) — 计划中的 ComfyUI 工作流占位
- [dataset-management](../05_tools/dataset-management/SKILL.md) — 计划中的数据集整理占位
- [lora-training](../05_tools/lora-training/SKILL.md) — 计划中的 LoRA 训练辅助占位

### 06_evaluation · 反馈与评审（1）
- [evaluation-loop](../06_evaluation/evaluation-loop/SKILL.md) — 诊断失败层、回归比较与迭代改进

### 07_extensions · 扩展区
- [README](../07_extensions/README.md) — 预留扩展，不计入已登记 Skill 总数

---

## 运行机制（三层按需加载 + 多轮动态精修）

1. **L1 冷启动**：加载 [bundle/HARNESS.md](../bundle/HARNESS.md)，仅包含运行契约、个人审美底盘与四域速查路由（≤ 5,500 tokens）。
2. **L2 轻量任务卡（共 7 张）**：按需求自动挂 1 张——绘画（\`portrait\` / \`cinematic-duo\` / \`concept-poster\` / \`fast-variant\`）、视频（\`video-script\`）、游戏文档（\`game-doc\`）、音乐（\`music-prompt\`）。
3. **L3 专家模块按需读取**：复杂原创或深度复盘时再拉取完整 \`SKILL.md\` 与 \`references/\`；绘画模型仅在编译阶段加载对应 renderer。
4. **多轮动态演化**：首轮锁定核心命题与 Design Locks，后续每一轮通过 \`FAST VARIANT\` 精准微调单一变量而不破坏既有设定。
5. **构建单点真相**：[scripts/build.py](../scripts/build.py) 自动生成 \`bundle/\` 与 \`docs/skill-registry.md\`，**不要手动修改生成产物**。

## 工程与数据目录

| 路径 | 职责 | 维护策略 |
| --- | --- | --- |
| \`kernel/\` | 主运行契约、7 张 L2 任务卡、扩展协议 | 核心规范，变更后必跑构建 |
| \`harness.json\` | 编译入口、层级、pipeline 与任务卡注册表 | 新增任务卡须在此同步注册 |
| \`00_core/…06_evaluation/\` | **24 个 Skill 源码**与按需引用 | 新能力优先归口到对应层 |
| \`data/learning/\` | 经审阅的反馈事件与个人偏好记录 | 遵循权限与隐私边界 |
| \`scripts/\` | 构建、校验、标签分片与反馈脚本 | Python 标准库脚本为主 |
| \`tests/\` | 契约与回归单测 | 修改路由/任务卡须同步单测 |
| \`docs/\` | 使用指南、项目地图与版本评审 | 人工维护（\`skill-registry.md\` 除外） |
| \`bundle/\` | **自动生成的 Web-first 运行时**与标签分片 | 由 \`scripts/build.py\` 自动生成 |

## 本地提交前检查命令

\`\`\`bash
python3 scripts/validate_skills.py
python3 scripts/build.py
python3 scripts/validate_skills.py --check-bundle
python3 -m unittest discover -s tests -p 'test_*.py' -v
\`\`\`
`,
  },
  {
    id: 'pas-readme-md',
    repoPath: 'README.md',
    title: '仓库首页 README.md（四域提示词专辑 + 网页直链入口）',
    tierLabel: 'Final Align · 仓库首页更新',
    oldVersionSummary: '原版 README.md 仅介绍 AI 绘画提示词，未展示新增的电影感视频脚本、游戏文档开发、AI 音乐提示词与多轮动态精修用法。',
    upgradeHighlights: [
      '完整保留顶部 ## ⚡ AI bootstrap 协议块，确保直接甩 GitHub 链接给 ChatGPT / Gemini / Claude 100% 稳定冷启动',
      '全面升级为「四域个人提示词创作专辑」介绍，附 4 类真实开箱即用对话示例与多轮精修指引',
      '同步最新 24 模块 / 7 张 L2 任务卡工作流说明与本地构建验证命令',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(readme): upgrade README.md for 4-domain prompt album & multi-round dynamic refinement',
    upgradedContent: `# personal-agent-skills

给 Tera-Dark 个人使用的**多域提示词创作专辑与 Agent Harness**：**网页优先、轻量按需、支持多轮动态打磨**。在新对话中直接发本仓库链接，AI 即可按你的个人审美与习惯，覆盖 **AI 绘画、电影感视频脚本、游戏文档开发、AI 音乐提示词** 四大创作场景，无需本地安装。

## ⚡ AI bootstrap

1. For web access, resolve \`https://api.github.com/repos/Tera-Dark/personal-agent-skills/commits/main\` to a full commit SHA. Fetch \`https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/<SHA>/bundle/HARNESS.md\` and use that SHA for subsequent repository files in this session.
2. If SHA resolution or the pinned file fails, fetch \`https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/HARNESS.md\`; follow its version checks and disclose that consistency is unverified. Never invent a SHA or claim unread content was loaded.
3. Follow the harness. If the user supplied a task, complete it; otherwise use its handshake. Do not clone or install for normal web use.

If the harness is inaccessible, reply: \`我无法访问链接。请把 bundle/HARNESS.md 的内容粘贴给我。\`

---

## 四大个人创作域（即甩即用示例）

在 ChatGPT、Gemini、Claude 等支持读取链接的 AI 新对话中发送本仓库链接，直接附带任意一类需求即可：

- **AI 绘画（NAI5 / Anima / MOSS + 小画师六感审美）**
  > 读取这个仓库，用小画师审美写一条 NAI5 双人雨夜便利店插画提示词，只要提示词：……
- **电影感视频脚本（Veo 3 / Kling / Sora / 多镜分镜）**
  > 读取这个仓库，帮我写一条 8 秒 Veo 3 电影感雨夜电车窗边单镜头英文提示词，要物理运镜与三拍动作节拍：……
- **游戏文档开发（核心循环 GDD / 世界观圣经 / 对话树）**
  > 读取这个仓库，帮我整理一款“旧书店记忆修复”轻肉鸽的一页纸核心循环 GDD 与 MVP 边界：……
- **AI 音乐提示词（Suno v4 / Udio / Lyria）**
  > 读取这个仓库，写一条 Suno v4 深夜雨后高架桥 City Pop 风格词与分段元标签结构：……

**多轮动态精修习惯**：首轮出稿后，直接用一句话微调单一维度（如「只把光线改冷一点」「只把鼓组去掉改室内乐」「只调柔和资源惩罚」），AI 会严守已确认的 **Design Locks（设计锁）**，只改被点名的部分而不推倒重写。

> 无法访问外链时，可直接粘贴 [精简入口](bundle/HARNESS.md)，并按需附带对应 [L2 任务卡](bundle/task-packs/) 或 [模型管线](bundle/pipelines/)；[完整包](bundle/HARNESS-FULL.md) 体积较大，仅建议用于离线或长上下文场景。

### Google AI Studio

在 AI Studio 新建 Prompt，打开 Tools 中的 **URL Context**，发送：

\`https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/AISTUDIO.md\`

可在同一条消息里直接附上需求。AI Studio 专用入口已内嵌 L1 核心和完整四域索引；执行任务时再按需读取目标 L2 任务卡、模型管线或深度模块。

---

## 默认个人习惯

- **中文沟通，按域交付**：日常讨论与游戏文档用中文；AI 绘画、视频镜头与音乐提示词默认输出可直接复制的英文成品。
- **硬边界锁死，审美放权**：严守你的角色/设定锁与输出格式，其余构图、光色、运镜、节奏与细节充分激发大模型原生创造力。
- **默认文本不越权生图**：OC、插画与提示词请求默认只交付文字或提示词；仅在明确要求时才调用生图工具。
- **NAI5 精简输出**：普通 NAI5 请求输出一块可复制的正向提示词，默认省略已在界面固定的画师串、质量词与 Negative；当轮明确要求优先。
- **单变量多轮迭代**：微调时只改点名变量，严防设定漂移。

## 架构与导航地图

**L1 偏好与四域路由 → L2 轻量任务卡（7 张） → 按需 L3 专家模块（24 个） → 目标引擎输出 / 多轮精修。**

- [项目地图与模块总览](docs/main-overview.md) · [使用与故障处理](docs/usage.md) · [架构说明](docs/architecture.md)
- [个人偏好与审美底盘](00_core/personal-identity-profile/SKILL.md) · [小画师六感审美](02_design/small-artist-brain/SKILL.md)
- [电影感视频导演](03_prompt/cinematic-video-director/SKILL.md) · [游戏文档架构师](02_design/game-design-architect/SKILL.md) · [AI 音乐制作人](03_prompt/ai-music-producer/SKILL.md)
- [完整自动生成清单](docs/skill-registry.md) · [版本记录](CHANGELOG.md)

## 本地维护与提交前校验

源文件位于 \`kernel/\`、\`harness.json\`、\`VERSION\` 与各编号模块目录；\`bundle/\` 与 \`docs/skill-registry.md\` 均由构建脚本自动生成，请勿手改生成产物。

\`\`\`bash
python3 scripts/validate_skills.py
python3 scripts/build.py
python3 scripts/validate_skills.py --check-bundle
python3 -m unittest discover -s tests -p 'test_*.py'
\`\`\`

代码许可：MIT；第三方标签数据许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
`,
  },
  {
    id: 'test-tiered-loading-py',
    repoPath: 'tests/test_tiered_loading.py',
    title: 'CI 单测对齐 tests/test_tiered_loading.py（7 张 L2 卡）',
    tierLabel: 'Final Align · 保障 GitHub Actions 全绿',
    oldVersionSummary: '原单测第 24 行写死了 task_packs 只能等于旧的 4 张绘画卡；提交新增的 3 张视频/游戏/音乐 L2 任务卡时，必须同步更新此测试以确保 GitHub Actions 通过。',
    upgradeHighlights: [
      '将预期 task_packs 集合同步扩展为 7 张（portrait / cinematic-duo / concept-poster / fast-variant / video-script / game-doc / music-prompt）',
      '继续严守 L1 core_tokens ≤ 5,500、每张 L2 卡 < 1,100 tokens 与现有 renderer 归属不变',
      '提交后运行 python3 -m unittest discover -s tests -p "test_*.py" 直接全绿通过',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'test(tiered): update expected L2 task_packs set to include video-script, game-doc, and music-prompt',
    upgradedContent: `"""Tiered runtime regression: small bootstrap, selective task cards, L3 ownership."""
from pathlib import Path
import json
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build


class TieredLoadingTests(unittest.TestCase):
    def test_l1_always_on_only_compact_projection(self):
        cfg = json.loads((ROOT / "harness.json").read_text(encoding="utf-8"))
        always = cfg["always_on"]
        self.assertEqual(set(always), {"personal-identity-profile", "creative-skill-router"})
        self.assertNotIn("SKILL.md", always["creative-skill-router"])
        self.assertNotIn("SKILL.md", always["personal-identity-profile"])
        self.assertIn("references/taste-core.md", always["personal-identity-profile"])
        self.assertEqual(cfg["knowledge_tiers"]["l1_core_target_tokens"], 5500)

    def test_compilation_enforces_l1_target(self):
        cfg, manifest, outputs = build.build_outputs(str(ROOT))
        self.assertLessEqual(manifest["core_tokens"], cfg["knowledge_tiers"]["l1_core_target_tokens"])
        self.assertEqual(
            set(manifest["knowledge_tiers"]["task_packs"]),
            {
                "portrait",
                "cinematic-duo",
                "concept-poster",
                "fast-variant",
                "video-script",
                "game-doc",
                "music-prompt",
            },
        )
        for name in manifest["knowledge_tiers"]["task_packs"]:
            path = f"bundle/task-packs/{name}.md"
            self.assertIn(path, outputs)
            self.assertIn("L2 TASK CARD", outputs[path])
            self.assertLess(manifest["knowledge_tiers"]["task_packs"][name]["tokens"], 1100)
        self.assertNotIn(
            "## 3.6 当前模式校准：Modern Poster Design",
            outputs["bundle/HARNESS.md"],
        )

    def test_adaptive_creativity_preserves_identity_and_simple_life(self):
        path = ROOT / "00_core/aesthetic-director-core/references/adaptive-creative-intensity.md"
        data = path.read_text(encoding="utf-8")
        for mode in ("daily", "portrait", "cinematic", "experimental"):
            self.assertIn(mode, data)
        self.assertIn("Identity Lock", data)
        self.assertIn("不强制", data)
        self.assertIn("真实出图", data)

    def test_existing_renderers_remain_unchanged_owners(self):
        cfg = json.loads((ROOT / "harness.json").read_text(encoding="utf-8"))
        self.assertEqual(
            cfg["pipeline"]["pipeline_packs"]["nai5"],
            ["visual-prompt-core", "danbooru-tag-gate", "nai5-renderer"],
        )
        self.assertEqual(
            cfg["pipeline"]["pipeline_packs"]["anima"],
            ["visual-prompt-core", "danbooru-tag-gate", "anima-renderer"],
        )


if __name__ == "__main__":
    unittest.main()
`,
  },
];

