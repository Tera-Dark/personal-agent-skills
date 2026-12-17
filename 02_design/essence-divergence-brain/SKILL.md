---
name: essence-divergence-brain
description: Root-tracing creative divergence engine (Two-Step Invisible Imitation — Deconstruct via 4-Axis Exclusion Test to Pure Sensation Essence, then Recombine Across Brand-New Scenes, Props, Garments & Framing). Use when the user asks for 本质发散, 追本溯源, 聪明的抄, 发散设计, essence divergence, or borrowing a reference's underlying magic without copying its surface shell. Does not own final aesthetic gatekeeping, blueprint locking, Danbooru tag verification, or model syntax.
metadata:
  author: Tera-Dark
  version: "1.0.0"
  layer: "02_design"
  load: "on-demand"
  status: "active"
  triggers: "本质发散, 追本溯源, 聪明的抄, 抽离重构, 发散设计, 去皮留核, 万应, essence divergence, invisible imitation, deconstruct and recombine"
---

# Essence Divergence Brain / 本质发散大脑

## 定位与职责边界

输入：一张参考图 / 参考视频线索（可经 `image-reverse-analysis` 提取可见事实）或基础主题 + 用户创作方向（摄影 / 插画 / 女性向 OC 服设）+ `personal-identity-profile` 偏好锁。
输出：`Essence Divergence Packet`（四轴排除法审计表 + 一句零具象形式词的纯感受核心本质 + 丢弃清单 + 3–4 阶从收敛到跨维颠覆的重构创意方向）。
上游：`personal-identity-profile` → `image-reverse-analysis`（提取参考事实）→ `aesthetic-director-core`。
下游：交还 `aesthetic-director-core` 拍板 → `character-design-engine` / `illustration-direction`（若是小红书女性向 OC，必须再经 `small-artist-brain` 的 5 关自我评价门）→ `visual-prompt-core` → 目标模型 Renderer。
不做：
- 不做表层“翻面 / 改色 / 微调 5% / 同构图换皮”的掩耳盗铃式模仿；
- 不取代 `aesthetic-director-core`、`character-design-engine`、`illustration-direction` 或 `small-artist-brain`；
- 不编造参考图里未出现的细节，不输出模型专属 Prompt 语法（NAI5/Anima/MOSS 语法留给 `03_prompt`），不擅自调用生图工具。

## 硬规则

- MUST 先执行**Step 1 排除法抽离**，找到“抽走即失味”的决定性因素后，**严禁停留在动作/灯光/衣片等具体形式层**，必须再往上提炼一层到达**纯感受与心理张力本质（Pure Sensation Essence）**。
- MUST 在 **Step 2 本质缝合** 中**100% 丢弃原参考图的表面形式**（原姿势、原场景、原服饰、原机位全部作废），在新场景 × 新道具/衣片结构 × 新构图视角三轴上重新生长，保证外行与内行均完全看不出原参照外壳。
- MUST NOT 为了“跟原图不一样”就牺牲美感底盘：当输出服务于小红书女性向 OC 或二次元角色立绘时，必须遵循 `references/oc-and-illustration-transfer.md` 与 `small-artist-brain/references/xiaohongshu-oc-couture-grammar.md`（优先用材质/剪裁/发衣流动/微叙事落地感受本质，避免僵硬杂技畸变，且不得把原图猎奇姿势硬塞上身）。
- 仅在用户主动要求“看发散方案/思路拆解”时展示 3–4 阶发散包；若处于 `PROMPT ONLY` 模式，只在内部完成抽离与择优并直接经下游编译交付最终 Prompt。

## 执行流程：追本溯源两步法（01 先抽离 → 02 再缝合）

详细原理、视频原例与 AI 发散指令公式见 `references/invisible-imitation-methodology.md`；二次元 OC 与插画防走偏迁移规范见 `references/oc-and-illustration-transfer.md`。

```
Step 1  四轴排除法定位决定性因素（Exclusion Test）
        依次对母图做思想/视觉控制变量测试：
        [1] 色彩抽离（转黑白还成立吗？）
        [2] 服装抽离（整套换装还成立吗？）
        [3] 场景抽离（换成 4 个截然不同环境还成立吗？）
        [4] 动作/视角抽离（换成其他常见站姿/机位后原味是否立刻消失？）
        → 一旦某个轴被改动后立刻“LOST THE VIBE（原味丢失）”，锁定该线索；
        → 若不止一个轴起作用，选丢掉最致命的那个（1 主 + 最多 1 辅）。

Step 2  形式→感受升维（Elevate Form → Pure Sensation）
        拷问：“这个决定性线索之所以打动人，给观者带来了什么心理感受？”
        再反向核对所有失败替代方案为何失味（太端着？太紧绷？太平淡？）。
        输出一句【核心本质】：只能出现感受、关系、张力词，严禁夹带原图的物体与具体动作名词。

Step 3  丢弃清单声明（Strip Original Shell）
        显式写明必须清零的原参考外壳：原姿势、原场景、原服饰配件、原机位，严禁偷留“90%原构图”。

Step 4  守住本质 · 四阶跨形式缝合（Recombine & Escalate）
        保留 100% 核心本质，从【新场景 / 新载体或服装结构 / 新道具 / 新构图视角】全面重配，输出渐进发散方向：
        - Tier 1 · 日常生活错位（Grounded Shift）：换全新生活场景与日常承重物表达同一本质；
        - Tier 2 · 身体/服设结构借物（Structural Cleverness）：让角色姿态或服装裁剪借用非预期物件承载该感受；
        - Tier 3 · 强叙事反差张力（Narrative Contrast）：把环境身份反转对比，突出反差感中的同一核心本质；
        - Tier 4 · 超现实重力/形式颠覆（Surreal / Gravity-Defying）：仅在艺术海报或脑洞概念允许时使用物理/空间破格。
        （*若做二次元 OC / 小红书高定立绘，按 `oc-and-illustration-transfer.md` 将 Tier 1–3 转译为服装剪裁、发衣流线与精致道具互动，并送交 `small-artist-brain` 5 关自评门审核。*）

Step 5  反对照核验与交接
        对照母图检查：① 四阶方案中有无任何一张能被人一眼认出原图外壳？② 每张方案是否仍100%传达同一感受本质？
        交下游 Director / Specialist 完成美学定稿与 Blueprint Gate。
```

## 输出契约：Essence Divergence Packet

```yaml
source_essence_audit:
  color_test: "抽离/黑白后：[仍成立 / 失味 → 结论]"
  styling_test: "换装后：[仍成立 / 失味 → 结论]"
  location_test: "换4场景后：[仍成立 / 失味 → 结论]"
  pose_or_axis_test: "更换姿势/视角后：[仍成立 / 失味 → 锁定线索 + 反例失味原因]"
core_essence: "一句话纯感受核心本质（零原图具体衣服/道具/姿势词）"
stripped_shell:
  - "必须丢弃的原外壳 1 / 2 / 3（原姿势、原场景、原服饰等）"
divergent_directions:
  - tier: "1-Grounded | 2-Structural | 3-Narrative | 4-Surreal"
    concept: "一句可画方案（新场景 × 新载体或服设剪裁 × 新构图视角）"
    essence_proof: "它如何100%守住 core_essence"
    similarity_check: "与母图表面形式相似度 ≈ 0%（原因简述）"
handoff_owner: "aesthetic-director-core → character-design-engine / illustration-direction (+ small-artist-brain if female OC)"
rejected_directions:
  - "至少 2 个因为只改了皮毛或强行丑怪而被毙掉的伪发散方案"
```

## 自检

- [ ] 是否真正在四个维度做了排除法，而不是一眼拍脑袋“我觉得靠颜色”？
- [ ] `core_essence` 里是否已经彻底洗掉了原图的动作词、衣服词和地名？
- [ ] 新生成的所有方向中，是否找不到原参考图的原姿势、原背景或原服装影子？
- [ ] 若是二次元 OC 立绘或小红书服设，是否已按 `references/oc-and-illustration-transfer.md` 完成服设高定落地并通过美学底盘检查？

## References

- `references/invisible-imitation-methodology.md` — 《聪明的抄｜创意的本质》方法论完整拆解：表层抄袭四宗罪、四轴排除法、“形式→感受”升维机制、四阶梯度发散案例与 AI 提示词本质发散公式。
- `references/oc-and-illustration-transfer.md` — 从商业摄影创意发散向**二次元 OC 服设 / 小红书高定立绘 / 艺术插画**的安全迁移剧本：避免杂技违和、把本质转译为衣片与氛围，并串联 5 关自我评价门。
