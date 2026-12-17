# Skill Map (v4.10)

Skill 之间按**名称**引用；实际源码都以根目录各层的 SKILL.md 为准，详细清单由 `scripts/build.py` 生成 `docs/skill-registry.md`。

## 00_core — 品味与审美门

- `personal-identity-profile` — 个人品味、否决与画师池唯一持有者。
- `aesthetic-director-core` — Creative Brief / Aesthetic Gate。

## 01_router — 路由

- `creative-skill-router` — 任务分类与按需加载，不越界设计。

## 02_design — 画面设计

- `character-design-engine` — 角色设计 Blueprint。
- `illustration-direction` — **唯一插画 Blueprint owner**，最终构图、光线和画面 Gate。
- `small-artist-brain` — 按需女性向插画审美 Decision Sheet，不单独出图。
- `essence-divergence-brain` — 按需追本溯源两步本质发散大脑（先排除法抽离纯感受本质，再丢弃原外壳重构全新视觉形式）。
- `japanese-cinematic-composition` — 日系电影感构图 Decision Sheet：观察机位、生活抓拍、光线与叙事触点；按需，特别为 NAI5 电影感服务。

## 03_prompt — Prompt 编译

- `visual-prompt-core` — 模型无关 Visual Prompt Packet。
- `danbooru-tag-gate` — 模型共享的 Tag 证据检查。
- `anima-renderer` — Anima 专属语法。
- `nai5-renderer` — NovelAI V5 多角色、权重、短英文 Tags + NL。
- `general-image-prompt-adapter` — 其它图像模型。

## 04_analysis / 05_tools / 06_evaluation / 07_extensions

其它模块按 `docs/skill-registry.md` 和 Bundle manifest 的实际状态加载；planned 模块不得冒充 active。

## 推荐链路

`identity → aesthetic director → [japanese-cinematic-composition?] + [small-artist-brain?] → illustration-direction → visual-prompt-core → danbooru-tag-gate → nai5-renderer`

摄影与小画师脑是 **decision lenses**；不绕过 Director / Blueprint Gate，不共享或覆盖 renderer 的语法职责，不擅自生图。
