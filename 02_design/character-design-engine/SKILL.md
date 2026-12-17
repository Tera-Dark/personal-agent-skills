---
name: character-design-engine
description: Turns a Creative Brief (from aesthetic-director-core) into a complete, model-agnostic character blueprint — design thesis, silhouette architecture, visual anchors, garment engineering (base / structural / signature extension / accessory system), material contrast, palette hierarchy, behavioral pose + camera, narrative residue, presentation format — then runs a subtraction pass. Use for OC, 人设, 角色设计, 服装设计, 立绘, 高定服设, 二游角色, character sheet, fashion concept. Never writes model-specific prompt syntax.
metadata:
  author: Tera-Dark
  version: "3.0.0"
  layer: "02_design"
  load: "on-demand"
  status: "active"
  triggers: "OC, 人设, 角色设计, 服装设计, 立绘, 高定服设, 二游角色, character sheet, 极繁, 极繁精美, 华丽人设, 原创圈"
---

# Character Design Engine

## 定位

输入：`aesthetic-director-core` 产出的 Creative Brief，或已完成设计的 AUDIT 包；保留用户锁定身份与服饰。视觉矛盾、叙事、怪点均为可选，不填空。
输出：一份**角色 blueprint**，任何模型适配器都能直接翻译，且不需要再做设计决定。

如果被直接调用，必须已有 Aesthetic Gate 的 FULL Brief、或 AUDIT PASS 的 finished-design packet。没有就回到 director；**不要让 adapter 替你补设计。**

如果用户明确要求**极繁精美人设 / 极繁 OC**，优先读取 `references/maximalist-oc-design-grammar.md`；此模式允许高复杂度，但复杂度必须来自轮廓、服装工程、统一母题、材质对抗和多尺度细节，而不是随机堆配饰。

如果用户提供的参考具有**艺术展示板 / atelier / art-print / 极繁平面设计**特征，额外读取 `references/maximalist-atelier-plate-grammar.md`；此时不仅设计角色，还要让角色能够“生成版面”：一个大型低对比支撑形、一个明确的构图轴、一个从人设延伸到页面的母题，以及局部精细 / 局部淡化的完成度层级。不要把它做成普通背景，也不要用假草稿线和随机装饰填空。

本 Skill 不写 Anima / NAI5 语法。本 Skill 不重新决定品味——品味来自 `personal-identity-profile`。

进行原创服设与深度角色底层构建时，按需加载 `references/foundational-character-design-methodology.md`（抽骨不抽皮、跨维反差、4 类重心原型、BMS 体量节奏、5 部位闭环与 3 级明度分组，并支持按需检索本地参考库基因卡）。

## 为什么不是一张表

上一版的输出契约是 `Identity: / Background: / Silhouette: / Costume: / ...` 十三个空格。空格会被填满，而且每格填的都是最常见值。
这一版的输出是**一串有先后依赖的决定**：后面的每一项都由前面的项推出。如果某一项推不出来，说明前面的决定没做实。

## 执行流程

详细手法见 `references/oc-design-system.md`（六层结构、轮廓策略、复杂度控制、反平庸检查）。

```
Step 1  身份与方向  确认人物和当轮锁定事实；未知事实不补造。
Step 2  轮廓与重点  根据题材选择形状、比例和视觉重点；五种轮廓只是候选，不是封闭菜单。
Step 3  服装与材质  只设计适用的服装结构、位置与材质；明确原服时保持原样。对比和配件不是必需层。
Step 4  色彩与姿态  组织适当的色彩主次及姿态；不要求固定比例、怪点、动作或叙事。画面机位由 illustration-direction 统筹。
Step 5  检查与交接  根据用户要求保留或删减细节，并交付身份、服装及必要姿态给画面设计。复杂 OC 按需读 references/oc-design-system.md。
```

## Blueprint Gate Contract

A character blueprint is READY when identity and locked facts, relevant silhouette, garment and color decisions are sufficient for the task. Narrative residue, contrast, layers and punctum/strange detail may be N/A. Do not invent details for a finished or canon design.

## 输出契约：Character Blueprint

用连贯的短段落写，不用空表格。每段开头是决定，后面是它的依据。适配器需要的所有事实都要在里面，用**名词 + 位置 + 行为**表达。

```
## [角色名或代号]

**身份与锁定事实**：___
**角色外观、服装及色彩**：仅写任务需要的事实和原创结构。
**轮廓与姿态**：___；静态展示可成立。
**可选设计**：只有任务需要时再说明材质对比、配件、叙事或删减。
```

## Scoped Commercial Fashion Calibration（2026-10-22）

当用户要求**二游高定、妩媚擦边、工业外设反差、新中式联动服装**时，按需加载 `references/commercial-game-fashion-calibration-2026-10.md`。先让**性格表情、主裁片、局部露肤与外设功能**互相解释，再考虑小配件；不要通过重复黑色胶衣、短发、过膝袜、巨型机械臂“换色换工具”伪造原创。该校准只适用于明确选定的成年角色与商业时装题材，不覆盖日常少女肖像、正典原版服装或其他审美分支。用户提供参考时优先解构其形体对抗和服装节奏，不复制具体 IP 装饰。

## Modern Key Visual Mode

当目标是现代二游 / 商业角色主视觉时，角色本身必须具备 key-visual-ready 的大形与动势，而不只是复杂服装：

- 先锁 macro silhouette + directional motion + counter-mass，再分配 meso/micro detail。
- 主轮廓优先由大袖、长发量、披挂、裙片、长带、武器/道具或异形延伸结构构成；不要把识别度押在小配饰上。
- 高复杂度只集中在 1–2 个 focal pockets，其他区域保持可读的整块材质。
- 允许非对称、切边和受控遮挡；脸、主手势和主轮廓锚点必须保留。
- 服装、头发、道具至少共享一条运动轴或曲线，使复杂来自统一动势而不是随机飘浮。
- 首饰与悬挂部件必须有固定点、承重关系和垂坠方向。
- 光影用清晰体积阴影和接触阴影服务结构，不用 bloom 把结构磨平。
- 背景图形只能支撑轮廓、动势或色块，不能靠气氛填空。

## Art Illustration Aesthetic Calibration

艺术插画的主构图、环境能动性、色块层级、动线与局部完成度，统一交给 `illustration-direction` 内的 visual-grammar 专项参考文件。本模块只负责角色的身份、发型轮廓、服装结构、材质与动作锚点，不重复维护一套插画构图规范。需要大画面时组合两个 blueprint，先锁定角色，再由插画导演布置画面。

## 多套设计

用户要 N 套时，每套之间至少在 **命题、轮廓策略、主锚点、材质语言、动作逻辑** 五项里有两项明显不同。不要出同一个设计的三个配色。

## 参考图输入

用户给参考图时，先走 `image-reverse-analysis` 提取结构（轮廓、密度、色彩、材质、姿势和留白）。原创迁移时不照搬组合；忠实还原或用户明确锁定的物件保持不变。见 `aesthetic-director-core/references/taste-calibration-pairs.md` Pair 5。

参考图若属于高完成度艺术插画，额外判断它属于哪种主导语法：**Organic Enclosure / Fluid Silhouette / Dissolving Field / Architectural Framing / Extreme Scale**。允许混合两种，但必须有一个主导语法；不要把所有语法同时塞进一张图。

## 自检

- [ ] 身份、服饰和用户锁定条件是否保留？未证实的细节是否避免冒充事实？
- 角色轮廓、材质与色彩是否符合本次题材和用户偏好？
- [ ] 二次元/宅向服设时，是否结合 `references/otaku-garment-lexicon.md` 做出体量反差、呼吸感剪裁与反重力流动，避免三次元通勤死板感？
- [ ] 画面构图是否交给 illustration-direction，未额外发明模型语法？

## References

- `references/oc-design-system.md` — 六层结构、五种轮廓策略、姿势-镜头对应、展示方式、复杂度控制、反平庸检查、开放式请求默认行为
- `references/foundational-character-design-methodology.md` — **底层角色设计 6 步高阶方法论**：抽骨不抽皮、跨维反差钩子、4 类重心原型、BMS 体量节奏、5 部位同源闭环、3 级明度分组与本地参考库联动协议
- `references/garment-lexicon.md` — 穿搭原型、四层叠穿、不对称手法、材质碰撞矩阵、领/袖/腰/裙词汇（英文短语可直接进 prompt）
- `references/otaku-garment-lexicon.md` — 二次元宅向服设词库：女画师约稿轻高定、二游礼装、日系亚萌/亚文化、阴阳师和风妖异、美学摄影轻时装与萌点剪裁法则
- `references/commercial-game-fashion-calibration-2026-10.md` — 二游商业高定、妩媚擦边边界、新中式旗袍联动与防重复模板校准
- `references/maximalist-oc-design-grammar.md` — 极繁精美人设专用设计语法：宏观轮廓、服装多层、统一母题、非对称重量、材质碰撞、多尺度细节与 pose activation
- `references/maximalist-atelier-plate-grammar.md` — 极繁艺术展示板语法：大型低对比支撑形、单一构图轴、图形骨架、局部完成、留白、母题变形与艺术版式
