---
name: visual-prompt-core
description: Model-agnostic prompt planning layer that converts a validated character or illustration blueprint into one compact Visual Prompt Packet shared by Anima, NAI5, MOSS-Image, and future image-model renderers. Use after design is complete and before any model-specific prompt syntax. Does not redesign the concept or emit target-model syntax.
metadata:
  author: Tera-Dark
  version: "0.4.0"
  layer: "03_prompt"
  load: "on-demand"
  status: "active"
  triggers: "prompt packet, visual prompt, prompt core, 提示词编译, 提示词规划, NAI5, Anima, MOSS"
---

# Visual Prompt Core

## 定位

输入：通过 Aesthetic / Blueprint Gate 的 character blueprint、illustration blueprint，或经过 AUDIT 的 finished-design packet。
输出：一个模型无关的 Visual Prompt Packet，供 anima-renderer、nai5-renderer、moss-image-renderer 或未来 renderer 使用。

上游：character-design-engine / illustration-direction，必要时 aesthetic-director-core
下游：model renderer
不做：不重新设计、不选择具体模型语法、不替用户发明缺失设计。

## 硬规则

- 设计与编码分离：先结构化设计事实，再翻译成模型语法。
- 共享优先：任何 Anima / NAI5 / MOSS-Image 都需要的规则只在这里拥有一份。
- 模型无关：不要写 Anima 转义、NAI5 namespace/权重/char1、MOSS 的 Layout 坐标或 Tag 顺序；这些属于 renderer。
- 设计锁定：保留用户锁定事实、核心命题、宏观轮廓、构图、动作、签名结构和必要环境关系；刺点仅在设计实际采用时保留。
- **审美转译不可丢**：用户指定审美或参考时，保留上游选定的 1–2 项可见构图/色块/边缘处理（如主体与留白的比例关系）；风格名称或 `beautiful` 不等于具体构图。无法验证目标模型会执行时，不承诺效果。
- **镜头保真是设计锁的一部分**：编译上游实际决定的观看立场、空间关系、裁切和关键清晰度；只有镜头对任务必要且缺失时退回 illustration-direction。静态图形作品不需要强造摄影机；renderer 不得用 `cinematic`、`35mm` 等空泛标签补设计。
- 最小充分：不因为“完整”而重复同义词。
- Tag 表达稳定视觉事实；Relation 表达位置、因果、遮挡、承重、动势和材质关系。
- 外部模型行为断言遵守 Kernel 的证据规则。

## 执行流程

1. 输入检查：确认已过 Aesthetic / Blueprint Gate；缺失核心设计则退回上游。
2. Style Layer：整理 artist intent、quality intent、rendering、complexity，不输出模型专属语法。
3. Visual Facts：提取 subject、identity、appearance、clothing、props。
4. Camera-first Composition：先读取上游已批准的 camera intent、captured moment、camera side/height/distance、foreground/midground overlaps 和 deliberate crop，再提取 framing、silhouette、motion axis、density、negative space；不允许按 Prompt 惯用模板擅自恢复正面全身镜头。
5. Scene & Action：组织 environment、pose、gesture、event 和物理光/空间关系。
6. Relations：保留因果、遮挡、层级、材质和视觉动线，不重复成 tag。
7. Signature：仅在上游实际选用时保留 punctum、strange detail 或关键记忆点；否则省略。
8. Tag candidates：标记值得进入 Danbooru Gate 的高价值视觉事实；不在此处证明 tag 存在。
9. Compression：删除同义重复、装饰性解释和可由更高层事实推出的枝节。
10. Design Lock：对照 blueprint，确认没有改设计、添设计或丢关键事实。
11. Output Policy：应用用户的默认隐藏/展开策略。
12. Packet emission：输出紧凑 Visual Prompt Packet。

## Visual Prompt Packet

使用以下稳定字段；空字段省略，不为了填表而填。

yaml shape:

style:
  artists:
  quality:
  rendering:
  complexity:

subject:
  count:
  identity:
  appearance:

character:
  hair:
  face:
  outfit:
  accessories:
  props:

composition:
  framing:
  camera:
  camera_intent:
  camera_position:
  depth_and_occlusion:
  deliberate_crop:
  focal_hierarchy:
  visible_geometry:
  silhouette:
  motion_axis:
  visual_mass:
  density:
  negative_space:

scene:
  environment:
  background:
  objects:

action:
  pose:
  gesture:
  event:

relations:
  character_environment:
  pose_clothing:
  character_prop:
  visual_flow:
  material_interaction:

signature:
  punctum:
  strange_detail:

locked_facts:
rejected:
tag_candidates:

compression_policy:
output_policy:

## Visible Geometry Contract（共享的可见画面证据）

为了让镜头意图不在编译时降级为无效形容词，Packet 应优先保留：

- **nearest_visible**：画幅内最近、最大或最主要遮挡物是什么（鞋、袖、肩、手、翼），是否部分出框。
- **relative_scale**：近景与远处的脸/身体/环境如何因真实距离形成比例差；不能无端夸张吞掉焦点。
- **viewer_relation**：观众从人物哪侧/哪种高度看过去，是否有观众自己的手/膝/脚作为可见视点证据。
- **posture_constraints**：人物保持挺直还是弯腰，重心在哪条腿，哪些肢体确实接触。
- **face_readability**：脸/眼/标志物是否必须清晰；谁会遮挡谁。
- **background_visible**：从此角度实际能够看到哪部分环境，而非抽象地列出“教堂”。
- **light_visible**：哪个来源在何部位形成亮面/阴影/反光。
- **contradictions**：景别、身姿、观看方向、光照可见性与锁定服设是否冲突。**严禁通过单一机位解剖可行性校验的互斥请求**：如高位斜俯拍后仰浮空 + 同时要求正脸清晰、背部交叉绑带完整可见、双脚高跟鞋与双手异向复杂动作；或极近特写强锁全身鞋履。发现互斥时必须退回设计层改用单一自然可行机位（如端正平视/微仰三分之二站/坐/跪姿），不得直接丢给渲染器。

这些都是**模型无关视觉事实**，不是 NAI5 权重和特定标签。在 `composition` 下允许增加 `visible_geometry`；如果 blueprint 没有决定关键观看事实，则拒绝自行发明，退回 illustration-direction。NAI5 可使用 verified tag+短句，Anima 保留混合 Tag+NL；MOSS 则由独立 Renderer 选择 Caption / Tags / Layout，Layout 的坐标只在 Renderer/辅助编译器中生成。

**压缩优先级**：角色身份与服饰锁 / 景别 / 真实动作 / 近远遮挡证据 / 光源受光关系 > 饰物细枝末节 > 风格同义词。别把“从鞋到脸的近大远小”缩写成 `powerful perspective`。

## Shared layer rules

### Style

保存“想要什么视觉语言”，而不是具体字符串。Artist 是 identity/style intent；质量是 quality intent；renderer 决定是否实际展开。

### Tags

只把稳定、可验证、对画面有高控制价值的视觉事实标为 candidate。不要把每个 noun 都变成 tag。

### Relations

摄影设计中的前景遮挡、中景人物、近大远小、重心支撑与裁切边界首先是**关系**，不应被压成 `cinematic, dynamic pose, dramatic angle` 的空泛词列。NAI5/Anima 编译需优先保留能被模型描绘的具体可见关系；焦段数字和镜头术语没有明确视觉后果时删除。

以下信息优先保持为关系：
- 左右 / 前后 / 内外层级；
- 角色与环境的接触、遮挡、反射、承重；
- 动作导致的头发、衣摆、饰品响应；
- 视觉动线和密度转换；
- 材质之间的对抗。

### Compression

删除顺序：
1. 同义重复；
2. 可由锁定事实推出的描述；
3. 无构图、身份或行动作用的装饰；
4. 解释“为什么好看”的废话。

不得删除：
- identity；
- framing / macro silhouette；
- essential pose / action；
- signature garment construction；
- 已实际选择的 punctum；
- locked facts；
- 会改变第一眼结构的关系。

### Design Lock

最终必须保持：
same subject
same locked facts
same thesis
same macro silhouette
same framing
same camera intent / position / occlusion / crop / focal hierarchy
same essential pose
same signature construction
same palette hierarchy
same punctum, if selected
same environment relationship

任何一项失败，都属于上游设计漂移，不得由 renderer 临时补救。

## 输出契约

内部只输出一个紧凑 Packet。需要给用户看的最终文本由 renderer 决定。

## 自检

- [ ] 输入已经通过 Aesthetic / Blueprint Gate。
- [ ] 没有重新设计。
- [ ] Shared 内容没有写入 Anima / NAI5 专属语法。
- [ ] tag candidate 只代表高价值视觉事实。
- [ ] 关系没有被压成无意义 tag 堆。
- [ ] Compression 没有删除核心结构和会改变观看关系的机位、遮挡、裁切信息。
- [ ] 同一 Prompt 中的景别、机位、裁切与解剖可见面互相兼容（无俯拍后仰强求正背同显、无大特写强锁全身）。
- [ ] locked facts / rejected items 没有丢失。
- [ ] Packet 足以支持 renderer 在不重新设计的情况下完成输出。
