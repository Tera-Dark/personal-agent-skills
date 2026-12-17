---
name: illustration-direction
description: Turns a Creative Brief into an authored, model-agnostic illustration blueprint — the image thesis, captured moment, visual motif, environment-character relationship, camera and framing, scale contrast, negative space, physical light sources, density map, narrative residue, and one coherent surreal detail. Use for 插画, 氛围图, 竖屏, 半留白, 印象风, 故事感, key visual, poster, scene illustration, cinematic composition, or whenever a character needs to be placed into a designed moment rather than displayed on a plate. Never writes model-specific prompt syntax.
metadata:
  author: Tera-Dark
  version: "4.0.0"
  layer: "02_design"
  load: "on-demand"
  status: "active"
  triggers: "插画, 氛围图, 竖屏, 半留白, 印象风, 故事感, key visual, poster, scene, 极繁, 特写垫底, 大头贴, 元素贴, 角色拼贴"
---

# Illustration Direction

## 定位

输入：Creative Brief（来自 `aesthetic-director-core`）+ 可选的角色 blueprint（来自 `character-design-engine`）。
输出：一份**作者化的画面 blueprint**。适配器只需翻译，不需要再决定“人放哪、为什么这样构图、环境怎么参与叙事、留多少白”。该 blueprint 必须通过类型专属 Blueprint Gate 后才能进入模型适配器。

插画和立绘的区别：立绘展示角色，插画捕捉**一个被设计过的时刻**。因此现在的第一决定不是“背景是什么”，而是：

> **这张图的画面命题是什么？**

画面命题必须能够在一句话里描述一个视觉关系，而不是一个泛泛的题材：

- “一个很小的人被巨大的银色拱门连续框住。”
- “白发像河流一样铺满水面，人物只是一处静止的源头。”
- “婚礼已经结束，只剩空椅子和迟到的人。”

如果只能写成“漂亮的神殿 / 梦幻花园 / 华丽场景”，说明画面还没有被设计。

## 来自 Evidence-Based Taste Gate 的视觉举证（2026-10-21）

导演调用 `00_core/aesthetic-director-core/references/visual-taste-evidence-protocol.md` 时，本模块承接幸存方案，**用实际可见的动作接触、主构图形、明度/距离、遮挡/材料、真实光源证明命题**；不接受仅在文字里解释悲剧、命运或神性。内部保留 `visual_evidence` 和 `interpretation_status`（正典 / 推断 / AU / UNKNOWN），传给 Visual Prompt Core 的只有可画的事实。不要沿用前图布景或替用户补黑液/天使；纯美型图不需故事。没有实际图时只可做文本预测，不能称视觉缩略图已通过。

## 双人时装 / 俯视中近景的专项校准（2026-10-23）

当用户要求**IP 双人、联动时装、江南新中式、出行日常、从上往下近距离俯视**时，按需读取 `references/duo-fashion-camera-staging-2026-10.md`。先确认角色身份与是否允许服装 AU，再设计**不同步的两人动作 + 可见接触点 + 高机位透视证据 + 人物占画面积 + 兼容的裁切**。别让“站成一排的全身立绘 + 景区背景”冒充电影镜头，也别为了展示整双鞋破坏用户锁定的中近景。只留一件能推动动作的手持物、一个必要框景/透视结构和清晰的焦点路径；不强迫每张图带伞与扇子。

## 硬规则

- **先确定主体、画幅和视觉关系，再协调构图。** 叙事摄影场景须考虑观看立场、瞬间和机位；静态肖像、图形化作品可使用正视、平面构成或留白，不编造观看者和剧情。
- **需要镜头设计时明确 Camera Intent**：机位如何改变画面中的裁切、相对尺度或可见关系；`cinematic composition` 和孤立焦段数字不能代替这些选择。摄影论证见 `references/cinematic-camera-grammar.md`。
- **风格与电影感分开判断（2026-10-14 用户 12 镜头校准）**：电影感不是雨夜、车站、蓝橙撞色、镜头眩光、右三分线的固定配方；须先决定观众的观看权限、人物不同步的活人反应、画面以外的时间。写实抓拍、黑白压暗、高调失边、卡通图形、群像和强近景均可成为电影语言。按需读 `references/cinematic-12-frame-study-2026-10-14.md`。
- **人物是否居中、看镜头、占满画面取决于真实的构图任务。**
- **环境必须做事，纯白留白也合法。** 不得擅自添加景物。
- **图形叙事留白与单一机位解剖**：纯艺术插画默认留 ≥30% 呼吸留白与正负形极性，禁擅塞建筑/水池/光柱；严禁互斥正背面或极端俯仰扭曲姿态，不成立时改用平视/微仰三分之二站坐跪姿。
- **一个能支持构图的主视觉母题，优先于无关装饰。**
- **光与媒介一致。** 写实镜头优先明确可信光源及受光关系；平涂、图形化、绘画、梦境允许非写实光和主动失边，但须服务视觉层次与用户指定风格，不能以全图光晕掩盖结构。
- **背景只保留能解释光、动作、尺度或叙事的层。** 窗 + 城市 + 星空 + 花园 = 多层无关背景 → 删除到只剩真正参与画面的部分。
- **氛围元素默认不加。** 花瓣、粒子、光点、蝴蝶、星尘、随机晶体不是“空白填充物”；如果删掉它们画面就崩，说明构图本身还没成立。
- **允许受控遮挡。** 前景建筑、椅背、花枝、镜框、布料、阴影可以切入人物轮廓；完整展示人物不是插画的默认目标。
- **按题材组织密度与安静区；简单肖像允许整体低密度。**
- **画幅不能只是一串长宽比。** 极长竖图优先核对上→中→下的视觉接力；横幅优先确定人物关系与横向大形；若是纪念/图文海报，开画之前预留不妨碍主图的标题/副图安全区，精确文案留给后期。
- **色彩先做大色块，再做局部颜色。** 通常控制在 3–4 个主要色彩质量 + 1 个有意义的强调色。
- **超现实一次只解决一个问题。** 一个 coherent impossibility 胜过十个随机魔法特效。

## Artist Eye · 接收跨媒介视觉方向（按需）

若上游 `aesthetic-director-core` 的 Creative Brief 已通过 Artist Eye 三向竞争，**只接收幸存方向**，把其主视觉因果落实到本模块现有的观看立场、前中后、遮挡、形状、光和密度。不能重开平行的三案，也不把动画/建筑/版式等参考误做成固定场景道具。对于静态抽象或编辑封面，`camera intent` 可合理解释成观众的版式阅读顺序；对于场景和人像仍要求可见机位证据。优先使用上游已经记录的「删除关键关系后会损失什么」作为 Blueprint Gate 的加严检验。

## 近期校准（按需）

本轮近期要求：**IP 剧情先核实人物传再设计同人瞬间**；双格人物面部大特写须在两格间有动作/情绪增量；古风小画师近景应在美型之外有自然场景与可信互动；矿物/水墨淡入人物要保住肩颈和躯干识别，不是只剩头。按需读取 Identity 的 `00_core/personal-identity-profile/references/session-feedback-2026-10-14-15.md` 逐项证据与作用域。常规电影感不自动加双格、雨夜、文件、黄伞或矿物裂纹。

当需求属于五大统合宅向审美（女画师约稿/二游/亚萌/阴阳师/美学摄影）时，承接 `00_core/aesthetic-director-core/references/unified-otaku-aesthetic-atlas.md` 的正负形与光色流线机制，拒绝干瘪说明文。

## 执行流程

```
Step 0  画面命题      一句话说明这张图最核心的视觉想法；禁止只写题材或“漂亮场景”。
Step 1  瞬间/状态     选叙事温度：安静停留 / 微动作 / 戏剧动作 / 寓言并置或编辑画面。动态画面问前后 0.5 秒；静态寓言/展示画面可只锁定有意义的视觉关系，不虚构剧情。
Step 2  视觉组织      按需选择形状、人物、物件、材质或留白之间的关系；无需为了母题额外加物件。
Step 3  观看立场      按媒介选择直接观看、摄影立场或平面图形阅读；静态展示不强造观看者身份。
Step 4  机位与瞬间    选摄影机相对人物的侧向/高度/距离，选择动作中哪个具体相位被定格；从机位推出近大远小、透视与可见部分，避免事后补 `low angle`。
Step 5  人物调度      按题材选择层次、重心、目光和接触；遮挡、双人反应只在有益或用户要求时采用，无遮挡同样成立。
Step 6  画幅与裁切    人物占比、画幅、越界裁切、主体比例；用真实摄影位置决定该出现哪些服饰细节。近景大脸与全身完整展示不能同时强锁。
Step 7  主构图形      将主体、画幅与留白组织成大形、对比质量和视线路径；正面平视也是可有意选择的方案。
Step 8  光与明度      选择符合媒介的明度分布；写实需考虑光源与受光，图形化可用有意设计的非写实色块。
Step 9  密度图          密集区 / 安静区 / 连接两者的动线；安静区通常是大块单一材质的墙、天、地、水或布。
Step 10 叙事残留       仅在题材需要时考虑环境状态；纯形式、肖像、安静画面可省略，不补道具。
Step 11 色块策略       先定 3–4 个主要色彩质量，再定唯一强调色；避免局部颜色无限增殖。
Step 12 辨识选择       可由裁切、留白、色块、姿态或局部细节形成；不需要独立刺点或超现实时标 N/A。
Step 13 氛围预设       从 references/atmosphere-presets.md 选一个（或不选）。预设只调光 / 色 / 材质 / 神态，不用来补构图。
Step 14 减法            删除随机装饰、无因果道具、无关背景层、第二视觉母题和多余光源；记录删掉什么。
Step 15 缩略图测试      想象缩小到手机缩略图：能否立刻看出大形、人物位置、视觉母题和焦点？不能则回到 Step 0–4。
```

## Blueprint Gate Contract

An illustration blueprint is READY when the task-relevant visual relationship, placement/crop, focal and color hierarchy, applicable spatial or graphic treatment, chosen reference mechanisms, subtraction decisions and locked facts are coherent. Camera, physical light, narrative residue, occlusion and punctum may be N/A when the medium or task does not need them; do not invent them to fill fields. Text-only reasoning predicts results, not a viewed image.

## 输出契约：Illustration Blueprint

内部记录用户锁定事实、主体与画幅关系、焦点与留白；仅在任务需要时补充光色、动作、空间或叙事。详细字段与跨模块交接按需查 `references/decision-sheet-handoffs.md`，不要为了填表创造内容。PROMPT ONLY 不输出内部蓝图。

## 图文海报与编辑式版面交接（按需）

当作品不仅是插画镜头，而且需要**精确文字层级、标题安全区、页脚信息或人物穿出背景图窗**，使用 `../editorial-layout-design/SKILL.md` 设计编辑排版。职责拆分：本模块先决定人物身份、机位、动作、占比和一处主形，编辑模块只决定字与图的配重、图窗与纸面、越界遮挡、信息系统。最终本模块合并 Blueprint 并执行人物脸/手势的不可遮挡检查。

特别区分：**图像窗口边缘**和**最终画布裁切边**是两条边界。人物头发越出图窗进入纸白可以成立，人物在画布外的区域不应被要求“完整展示”。若仅借鉴杂志排版而用户只要纯插画，**不要**自动加入标题、发行日期、署名或伪造文字。

## 立绘模式（白底 / 展示板）

如果任务其实是立绘而不是插画（白底、设定图、展示板），仍走 `references/composition-patterns.md` 的景别协议；但不要把“背景空”误解为“构图空”。白底立绘可以通过轮廓、接地影、包边线、局部构造线、一个有叙事的地面物或分层展示形成版式重心。

如果用户明确要求**插画**，不得把角色重新摆成“完整角色站中间 + 风景背景”的立绘伪装。优先使用视觉母题、环境尺度、sub-framing、非对称布局、反射、切割或局部遮挡。

如果用户要求**极繁 OC 展示 / 特写垫底 / 大头贴 / 元素贴**，优先读取 `references/oc-maximalist-closeup-backdrop-preset.md`。此时“特写垫底”是核心构图骨架：巨大同角色脸部/半身特写铺在最底层，主全身立绘压在前景，再以不同尺度的大头贴、主题元素贴和局部特写形成第三层。不要把这些词误解成“增加几个装饰物”。

## 可见镜头证据的交接

镜头设计结束后，把**最近遮挡物、相对远的脸/身体、能看见的环境、承重与挺直程度、必须清晰的身份锚点**交给 Visual Prompt Core 的 `visible_geometry`；如果删去 `cinematic` 就没有空间关系，镜头不合格。完整示例和“低位镜头被误画成弯腰”案例见 `references/cinematic-camera-grammar.md` §7。NAI5 的实际 tag、正向负权重、POV 执行技巧由其 Renderer 按需读取，不能写进本设计 Skill。

## Modern Key Visual 与视觉案例

商业主视觉的大色块/焦点/动线、高清插画的建筑框景、有机包围、尺度与白底空间等详细策略，按需读取 `references/visual-grammar.md` 的补充章节；主 Skill 保留审美决策与镜头 Gate，不复制操作实例。

## 自检

- [ ] 角色、服装、画幅及用户锁定是否保留？未确认的角色心理不冒称正典。
- [ ] 主体、焦点、形块和留白是否支持本次画面；正面、对称和纯白是否可按需求成立？
- [ ] 如使用摄影、动作或写实光，机位、裁切、接触与光线是否互相兼容？其他媒介可不适用。
- [ ] 叙事、道具、装饰、怪点或氛围是否确实符合题材？不需要时省略。
- [ ] **电影感反套路**：是否仅靠滤镜或惯用场景冒充构图？文字规划不能冒称已观察成图。

## 小画师脑 Decision Sheet（按需）

将高价值的美型/服设/人物活人感建议吸收为本模块的空间与情绪决策，详细实例见 references/decision-sheet-handoffs.md。没有参考依据时不推断某画师的专属技法。

## 日系电影感构图（按需，japanese-cinematic-composition）

摄影建议须落地为实际的观看立场、手势触点、遮挡与光源，不允许直接写摄影账号名称或用滤镜代替分镜设计。详细接力规则见 references/decision-sheet-handoffs.md。

## 都市情绪流窗景案例（2026-10-29，按需）

当用户给出城市黄昏、室内向外观看、背影人物、大片建筑空间等参考，或希望提升生活感电影镜头的情绪表达时，读取 `references/urban-dusk-window-narrative-2026-10-29.md`。提取窗框网格、室内外密度对照、小人物与巨大城市的尺度关系、真实光衰减与普通动作的叙事意义；禁止机械照搬兔耳、手机、晾衣物或日文排字。此案例为设计语法参考，不是默认场景预设。

## References

- `references/urban-dusk-window-narrative-2026-10-29.md` — 城市暮色窗景的空间分层、生活痕迹、冷暖光与静态情绪叙事案例。

- `references/decision-sheet-handoffs.md` — 从正文下沉的小画师与日系电影感两份 Decision Sheet 细节。

- `references/visual-grammar.md` — 画面命题、视觉母题、环境能动性、尺度、遮挡、色块、叙事残留、受控超现实与反 AI 套路。
- `references/composition-patterns.md` — 景别协议、分层展示板、设定图、三分偏置、sub-framing、极端机位（英文短语可直接进 prompt）。
- `references/cinematic-12-frame-study-2026-10-14.md` — **2026-10-14 用户 12 镜头案例的新校准**：受限观看、不同步表演、事件残响、极端光影与图形化镜头；专门否决公式化雨夜/站台/冷暖光模板。
- `references/cinematic-camera-grammar.md` — **2026-10-13 新增摄影镜头前置协议**：观察立场、瞬间、机位坐标、透视、双人调度、裁切、焦点、白底空间；包含 1999 双人婚礼华尔兹的失败/改良对照。用户提“镜头语言/平/摄影感/动态双人”时优先读取。
- `references/oc-maximalist-closeup-backdrop-preset.md` — 极繁 OC 展示专用构图预设：特写垫底 + 主全身立绘 + 大头贴/元素贴 + 前景碎片。
- `references/atmosphere-presets.md` — 去 AI 塑料感六维度 + 五个氛围预设（商业头像 / 清新日系 / 高定极简 / 暗黑叙事 / 电影海报）+ 选择决策流。
- `references/white-background-fashion-grammar.md` — 白底时装人设的平面构图机制。
