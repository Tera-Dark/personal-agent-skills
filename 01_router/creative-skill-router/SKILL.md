---
name: creative-skill-router
description: Intent router for creative and interface requests: character and illustration design, UI/UX product design, NAI5/Anima/MOSS-Image prompts, reference analysis, feedback learning, ComfyUI and LoRA. Dispatches to the correct owner without redesigning or encoding model syntax.
metadata:
  author: Tera-Dark
  version: "5.0.0"
  layer: "01_router"
  load: "always"
  status: "active"
  triggers: "any request, 设计, UI, UX, 前端, 网页界面, 设计系统, 提示词, prompt, 反推, 分析, ComfyUI, LoRA, NAI5, Anima, MOSS-Image"
---

# Creative Skill Router

## 定位

**按意图分类 → 选模式与正确 owner**。不执行设计、Tag 验证或模型语法。

## 执行模式选择

- **FULL CREATIVE**：新 OC、服设、插画、海报；简单肖像紧凑处理，复杂叙事充分设计。
- **FAST VARIANT**：已认可设计仅改指定变量，其余锁定。
- **PROMPT ONLY**：内部仍做必要设计和校验；仅交付可复制 Prompt，不展示内部 Brief。
- FAST VARIANT 改身份、命题或主构图则升级 FULL；生图许可仅由 Kernel 决定。

## 三级知识加载与自适应创作策略

- L1：常驻 Identity + Router；不默认抓取任何长篇案例。
- L2：身份已知的笑颜半身用 portrait；明确关系的双人电影感用 cinematic-duo；已定形的唱片/海报用 concept-poster；锁定版小改用 fast-variant。按需读取 bundle/task-packs 中的一张卡，同时选择原有 NAI5 / Anima pipeline pack。
- L3：原创设定复杂、角色身份未明、正典核实、摄影叙事困难、参考推演或 L2 检验失败时读取完整设计 owner 与必要研究资料。
- 普通「小画师审美」先读 `small-artist-brain/references/composition-quick-card.md`；明确要求完整模块、深入研究或卡片不足时加载模块和相关参考。其他点名审美加载对应模块与必要参考。将适用的可见构图选择传至最终 Prompt；不冒称读过未加载文件。FAST VARIANT 只改授权维度。
- 强度由题材而非形容词决定：daily / portrait / cinematic / experimental。所选模式可以明确偏离默认，且不允许破坏角色身份与美感底盘；全文见 aesthetic-director-core 的 adaptive-creative-intensity reference。PROMPT ONLY 不等于简单创作。

## 低审美反馈与独立插画：强制深入设计层（非提示词问题）

明确收到「提高美商 / 没有审美 / 构图和表达不成立 / 人物动机没理解 / 换脸沿用旧图」时，**无论目标是 Anima/NAI5/MOSS，优先启用 L3 的 `evaluation-loop` + `aesthetic-director-core` 的 `00_core/aesthetic-director-core/references/visual-taste-evidence-protocol.md`**。纠正的是「观念→可见形式→择优」而不是渲染风格或艺术家列表。用户只要看方法论时交付分析；用户要最终 Prompt 时内部执行，外部只出按目标模型规范编译的提示词。

遇到角色同人先校验身份与用户要求的原设，区分已知正典和自由创作；没有证据不冒称了解角色真正愿望。不得把上一张场景结构未经授权复制给新主题。反馈持久晋升仍按既有个人 Identity 机制执行。

## MOSS-Image 并行分支

用户明确说 MOSS-Image / MOSS 生图 / MOSS Caption / MOSS Tags / MOSS Layout 时选 `moss-image-renderer`，不走 Generic Adapter，不把 NAI5/Anima 的权重/多人格式套进去。

- **Caption（默认）**：Visual Prompt Core → `pipeline_packs.moss`；自然语言不强制读取 Danbooru 索引。面对女画师约稿、二游立绘、日系亚萌亚文化、阴阳师东方妖异、美学摄影请求时，配合相应 L2 卡及按需参考（`unified-otaku-aesthetic-atlas.md`、`otaku-garment-lexicon.md`、`otaku-aesthetic-playbook.md`），用具有画感与光色呼吸的英文 Caption 补偿缺失外部画师串的问题。
- **Tags / canonical identity**：Visual Prompt Core → `pipeline_packs.moss-tags`，调用 Danbooru Gate 验证 exact/alias；已验证拼写不代表模型已学会。
- **Layout**：用 `moss` pack 编译官方 `abs_centralized` / `yxyx` 的 JSON；xyxy 草稿需 `scripts/moss_layout.py` 或官方工具转换。
- 纯靠风格词时不带任何画师串；Base/SFT 共享规范但具体风格效果待实际测试。模型选择不改变 Artist Eye 和 Blueprint。
- Tag 索引不可用时 Caption 不受影响；Tags 模式的必要硬标签执行 fail-closed；默认只交付文本。
## 主路由

### 1. 创作请求

未完成的角色 / 服装 / 插画想法：

identity → Aesthetic Gate FULL → specialist → Blueprint Gate

### 1.1 小画师脑（按需）

触发“小画师脑 / 蒸蒸 / 女性向作者感插画”时：

identity → Aesthetic Gate → **small-artist-brain**（独立审美 Decision Sheet，按 SIMPLE / BALANCED / ORNATE）→ character-design-engine / illustration-direction → Blueprint Gate。

- 日常可先读取小画师构图卡；用户要求完整阅读或需要深入时再读取模块及相关参考。它不是第二套 Director/Renderer，不强制繁花化；原版服设、白底和用户锁定事实优先。

### 1.2 日系电影感构图思维（按需）

「日系电影感构图 / 摄影思维 / NAI5 电影镜头 / 纪实抓拍 / 生活流」→ **japanese-cinematic-composition** 生成摄影 Decision Sheet（机位、瞬间、触点、光、空间）→ **illustration-direction** 统一 Blueprint Gate → Prompt Core / Tag Gate / NAI5 Renderer。

仅真实观察型电影感调用；史诗海报不强制。与小画师脑可叠加但不另设构图 owner；不复制参考图中的校服、海边、黄伞，不更改用户锁定人设，不自动生图。详见摄影模块按需引用。

### 1.3 编辑式排版设计（按需）

当任务明确是「**图文排版 / 杂志封面 / 字体层级 / 角色海报版式 / 人物破框 / 参考图排版学习**」时启用 **`editorial-layout-design`**，它只拥有**文字与页面层级、版心、图文遮挡、出框安全区**；`illustration-direction` 仍拥有镜头、空间与人物调度，`aesthetic-director-core` 仍拥有创作命题。不把“海报 / poster”一词自动视为需要文字；只有图文关系确实重要才按需读取新模块。

流程：用户参考图 → `image-reverse-analysis` 辨认可见事实 → Aesthetic Gate → illustration-direction 主图形 → **editorial-layout-design 图文系统** → Blueprint Gate → Visual Prompt Core → model renderer。对于精确中文标题/小字优先描述可编辑后期字层；MOSS Layout 的模型格式由 renderer 管辖。普通纯图插画、人物立绘与 PROMPT ONLY 的单画面不默认添加信息栏目。

### 1.4 软件 UI / UX 设计（独立于图像创作）

软件 UI/UX、前端、管理面板、工具网站、移动端布局及 ChatGPT 风格界面 → 按需加载 `chatgpt-inspired-ui`；根据任务、现有技术栈和行为做结构、组件、交互与响应式验证。**软件 UI 不走插画、图像 Prompt 或生图 Renderer 管线**；如另有插画任务再独立路由。

### 1.5 本质发散与追本溯源设计（按需）

触发「**本质发散 / 追本溯源 / 聪明的抄 / 发散设计 / 去皮留核**」或要求参考某张图但彻底做出看不出源头的全新原创时，按需加载 **`essence-divergence-brain`**（排除法定位决定性因素 → 形式升维至纯感受本质 → 丢弃原外壳 → 四阶跨场景/载体重构），再交由 `aesthetic-director-core` 与对应设计 specialist（女性向 OC 必经 `small-artist-brain` 5 关自评门）落地 Blueprint。它不直接输出模型语法，也不取代已有设计 owner。

### 2. 已完成设计 → 模型提示词

完整设计 / blueprint / 明确锁定事实：

identity → Aesthetic Gate AUDIT → Blueprint Gate → visual-prompt-core → danbooru-tag-gate → renderer

### 3. 目标模型

| 目标 | Renderer |
|---|---|
| Anima | anima-renderer |
| NAI5 / NovelAI | nai5-renderer |
| 其它图像模型 | general-image-prompt-adapter |

NAI5 / Anima 共享 Prompt Core；NAI5 专属控制器留 Renderer 按需读取。

### 4. 参考图

- “参考这张做原创” → image-reverse-analysis → Aesthetic Gate FULL → specialist。
- “忠实反推这张” → image-reverse-analysis → Aesthetic Gate AUDIT → Prompt Core / renderer。

### 5. 现有 Prompt

existing prompt → prompt-analysis；设计问题回 specialist，语法问题进 target renderer。

### 6. 反馈

生成图、版本比较、用户说“太平淡 / 太乱 / 不像 / 这版可以 / 哪里不对”：

→ evaluation-loop（诊断 + 拆分好/坏反馈）→ 当前轮锁定 / 身份模块学习候选 → 失败层 owner。

评价反馈按需读取 `00_core/personal-identity-profile/references/feedback-learning-loop.md`：先拆分 signal 并锁住当轮成功维度，持久记录才写 `data/learning/events.jsonl`；由 `scripts/learn.py` 去重、评审、晋升、撤销，禁止直接把 candidate 写成 Taste Core。**写 GitHub 要有连接和许可；无权限只导出 JSON**。短句/接力按需读 `references/conversation-qol.md`，只修第一个失败层。

### 7. 技术

ComfyUI / LoRA / dataset → 对应 technical module；planned 不得伪装为已加载。

## 路由原则

按意图而非关键词；目标模型只决定 renderer；共享规则仅一个 owner。未知目标影响语法时最多问一个问题。设计 + Prompt + LoRA 按阶段执行。Router 不展示路由长文，直接处理任务。

## References
- `references/router-quickstart.md` — L1 lightweight routing summary; full skill contract is L3.
- `references/conversation-qol.md` — **按需：高频短句、一框复制、继续/回退、口语化偏好学习入口**。
- `references/task-classification.md`
- `references/routing-rules.md`
- `references/model-selection.md`
- `references/execution-flow.md`
- `references/skill-map.md`
