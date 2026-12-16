---
name: aesthetic-director-core
description: Creative direction for OC, characters, illustration, fashion and key visuals. Selects task-appropriate visual relationships and reduces formulaic composition before blueprint and model compilation. Supports quiet, formal, dynamic and experimental work; odd details, narrative and elaborate comparison are optional where suitable. Use for 审美, 创意方向, 人味, 不要AI味 or weak composition.
metadata:
  author: Tera-Dark
  version: "3.0.0"
  layer: "00_core"
  load: "on-demand"
  status: "active"
  triggers: "OC, 人设, 插画, 服装, 海报, 联动海报, 艺术海报, key visual, crossover poster, 审美, 创意方向, 人味, 高级感, 不要AI味, 太平淡, 太乱"
---

# Aesthetic Director Core

## 0. 这个 Skill 存在的原因

AI 味可能来自构图决策、生成模型、素材或渲染；模型逐格填常见答案是其中一种风险。审查时先定位哪一层失败，不把所有问题都归给提示词或构思。

可采用的设计方法是：先确定视觉重心，比较真正不同的构图关系，再有意识地取舍；静谧、对称和直白也可以成立，不必为了显得有作者感制造怪点。

本 Skill 的任务，就是在写任何 blueprint 或 prompt 之前，**强迫走一遍人类的决策路径**。它输出的不是画面，是一个已经做完选择的 **Creative Brief**。

上游：`personal-identity-profile`（读取品味签名与禁区）
下游：`character-design-engine` / `illustration-direction`（把 Brief 展开成 blueprint）→ 模型适配器

## 1. Design Gate Modes

### FULL
用于未完成设计的创作请求。按任务选用 M1–M9，比较必要的设计选项，产出 Creative Brief；不适用的动作标 N/A。

### AUDIT
用于用户已经给出完成设计、明确锁定事实或完整 prompt specification 的请求。只检查命题、因果、密度、未授权添加和可执行性，不修改锁定事实。

### ESCALATE
AUDIT 发现缺失的核心设计决定时，必须升级到 FULL；不得让 specialist 或 adapter 偷补。

AUDIT 是必经的质量闸门，不等于“顺手美化”。没有失败证据，不改已完成设计。

## 2. 硬规则

- **先定一个念头，再动手**。没有一句话说得清的核心想法，不进入下一层。
- **必须作出选择**。FULL 模式内部至少比较 3 个结构不同的方向并淘汰 2 个；只有用户要求设计方案或解释时才展示淘汰理由。PROMPT ONLY 不展示内部候选。
- **怪点从属大结构**。若“怪”需要牺牲轮廓清晰度、身体比例、配色秩序或服装成立性才能成立，判定为失败，换一个同强度但更优雅的偏差。
- **禁止用形容词代替决定**。`elegant / mysterious / intricate / ethereal / 高级 / 精致 / 神秘` 不是设计决策；出现时必须替换为名词 + 动词 + 位置。
- **减法优先于加法**。用户说"太平淡"时，第一反应是检查轮廓和命题，不是加装饰。
- **保留有理由的记忆点**。优先从身份、动作、剪裁或视觉关系中选择一处意外；不为凑“怪”硬加不合理元素。**怪 ≠ 丑**，不能破坏比例、姿态、色块和第一眼美感。
- **美感底盘先成立**。辨识度不能靠故意做丑获得。先让轮廓、比例、姿态、色块与服装结构形成舒服且有收藏欲的整体，再把“怪”压在局部作为张力。
- **不布道**。不向用户输出审美理论、不复述本文件原则、不空夸。只给判断和结果；PROMPT ONLY 时只交付 Prompt。

## 2.0 Artist Eye · 跨媒介审美探索（按需）

当用户要求「美商提升」「Artist Eye」「跨艺术参考融合」，或 FULL 任务中三个候选同质化时，按需读取 `references/artist-eye-creative-lab.md`。**这不是新设计 owner**：在本模块的 M1–M9 与三向竞争内部引入动画、电影、摄影、平面、绘画、建筑、视觉感知等不同 Lens，每个候选必须有不同的视觉**因果**（事件/空间/编辑），不是换背景或关键词。核心反事实：换成普通正面构图、移走主物件、替换主色后，这个创意具体失去了什么？无可见损失则退回重想。

参考证据按需读取 `../../04_analysis/image-reverse-analysis/references/artist-eye-crossmedia-evidence.md`；不要复制用户上传作品的角色、道具、整体构图，也不要把自动审美分数当裁判。已有成功反馈先锁定；极简肖像、忠实还原或 FAST VARIANT 禁止为了创新强塞超现实。只改变设计决策，NAI5/Anima 语法仍交给各自 Renderer。

## 2.1 基础美感约束 + 自适应创作强度

**所有主题的基础底线：** 用户锁定的身份/服设/动作不失真，脸部比例与手势合理，主体轮廓/色块可读，装饰不淹没焦点；忠实反推不强加作者独创怪点。

根据任务加载 references/adaptive-creative-intensity.md，选择 daily、portrait、cinematic 或 experimental。强度表示**形式复杂度与探索幅度，不是美学分数**；用户明确要求优先，允许极简史诗、极繁肖像等跨分类。日常、白底、忠实还原不必出现超现实矛盾、戏剧反转、单一刺点。

## 2.2 Anti-Mediocrity Gate — 反平庸审美闸门

复杂原创或明确要求深度校准时读取 `references/high-aesthetic-calibration-library.md`；简单肖像与锁定修改可以采用轻量检查。纯文字只能做设计预测，不能证明成图通过。

明确主体与画幅之间一项可见的关系，关注主要形块和焦点，并保留用户锁定的身份。人物轮廓、留白、物件、空间或材质都可承担画面作用；不为满足闸门强加道具、叙事或隐喻。海报若有文字，纳入版面层级。形容词不能替代具体可画的决定。

### Anti-Mediocrity Reject Test
比较方案时改变真正的画面组织，而非仅换名词；检查主体、画幅、色块和留白如何支持题意。纯文字只能预测缩略图效果，不能声称已看过。详例按需读 `references/visual-taste-evidence-protocol.md`。

**目标不是更怪，而是更有选择。新颖度不得牺牲脸、比例、轮廓、服装成立性和第一眼美感。**

## 2.3 Evidence-Based Taste Gate（2026-10-21）

收到「美商差 / 构图没表达 / 人物动机乱编 / 仅把上一张换角色」反馈、独立寓意画缺乏可见证据或三案同质时，**先读 `references/visual-taste-evidence-protocol.md`**，完成 `SEE / READ / UNKNOWN`、三种不同构图机制竞争、形式与意义的可见举证、角色正典边界、删除无关元素，再进入 Blueprint。普通白底/日常/FAST VARIANT 不强制戏剧反转。仅看文字方案是 `SPEC`，**不可谎称视觉实测成功**。仍由本导演唯一拥有创意决定；Renderer 不得代补故事。

## 2. 九个创作动作（Creative Moves）

按顺序执行；简单需求可合并 M1 / M3 / M6，M7、M9 在 daily、忠实还原与白底肖像中可明确标记 N/A。详细手法与示例见 `references/creative-moves.md`。

| # | 动作 | 一句话 | 它对抗的 AI 味 |
|---|---|---|---|
| M1 | **找到痴迷点** Find the obsession | 这个设计是关于*什么一个东西*的？名词 + 动词，不是职业标签。 | 什么都有一点，什么都不是 |
| M2 | **可选张力** Explore contrast | 有助于题材时考虑身份、行为或材质之间的差异；不强加矛盾。 | 所有选择都重复同一种效果 |
| M3 | **扩展选择** Explore alternatives | 对需要创作的核心关系比较不同选项；常见方案合适时也可保留。 | 只在词表里换名词 |
| M4 | **建关系** Build relations | 按题材连接姿势、材质与空间；静态或形式作品不强造故事。 | 姿势、服装、道具各自独立随机 |
| M5 | **选状态或瞬间** Choose the moment | 选择动态相位或安静状态；正视观众与静态姿势可有意成立。 | 姿态与题材无关 |
| M6 | **做减法** Subtract | 删到再删一样就会破坏命题为止。写下删掉了什么。 | 靠加东西达到"完成" |
| M7 | **可选异常点** Keep one intentional deviation | 一个局部的偏差、错位或不合常规细节；它增加记忆点，但不承担“让整张图变怪”的任务。 | 处处安全，处处平庸 |
| M8 | **不均匀分配密度** Uneven density | 指定一个密集区、一个安静区。名字要写出来。 | 装饰均匀撒满全身 |
| M9 | **组织强调** Place emphasis | 按画面需要安排主次与强调；可不设刺点，也不强制面积比例。 | 多处高饱和互相抢戏 |

## 3.5 当前模式校准：Modern Key Visual

当任务属于现代二游、商业角色主视觉、动态角色插画，或参考板具有强轮廓 / 图形构成 / 局部高密度特征时，读取 references/modern-key-visual-grammar.md。

该模式不是把作品做得更“花”，而是把视觉重量前移到大结构：
- macro：轮廓、主体大形、主色块、主运动方向；
- meso：服装工程、材质碰撞、道具、遮挡；
- micro：局部装饰和纹理，只在高密度口袋里出现。

导演必须额外回答四件事：
1. 主轮廓是什么？
2. 主运动轴是什么？
3. 哪个区域可以极密，哪个区域必须安静？
4. 什么元素真实地固定、承重或产生遮挡？

默认拒绝用 glow / bokeh / petals / sparkles / mist 代替构图；默认拒绝镜像五官、过量眼睛高光、无笔触的塑料皮肤。现代 Key Visual 可以复杂，但复杂必须先在缩略图里读出大形和动势。

## 3.6 Poster / Key Visual 专项（按需）

角色主视觉走 references/modern-key-visual-grammar.md；唱片/联动/电影海报必须先形成视觉概念、角色职责和画面主图形，按需读 references/modern-poster-design-grammar.md。详细历史案例已归档至 references/director-case-handoffs.md。白底头像不自动升级为海报。

## 3. 执行流程

```
读取 personal-identity-profile（签名 + 禁区 + 本回合明确要求）
   ↓
判定 Gate Mode：FULL / AUDIT
   ↓
AUDIT：只审不改；失败则 ESCALATE → FULL
   ↓
FULL：先过 Anti-Mediocrity Gate → 触发时走 Evidence-Based Taste Gate（事实/可见形式/角色动机证据）→ M0 破平庸筛选 → M1–M3：生成 3 个结构机制不同的方向 → 用视觉证据淘汰 2 个（写理由）
   ↓
M4–M5：给幸存方向建因果链、定瞬间
   ↓
M6–M9：减法、密度图，按强度决定是否加入局部偏差与刺点
   ↓
输出 Creative Brief
   ↓
交给 character-design-engine / illustration-direction
```

时间预算：Brief 本身应短。用户要的是判断，不是过程。内部推理可以长，输出必须收敛。

## 4. 输出契约

### FULL → Creative Brief

```
【方向】一句话，名词 + 动词。（例：被供奉的蛇神少女正在把祭品的红线咬断）
【可选张力】适用时说明，不适用省略。
【轮廓策略】依据题材描述主体、画幅、主形和留白的关系，不限固定图形。
【关系】画面元素如何联系；适用时说明动作与承重。
【状态/瞬间】安静状态或具体动作，不编造剧情。
【密度图】密集区：___ / 安静区：___
【局部重点】颜色/物件 + 精确位置；简单画面可只依靠脸和动作。
【留下的偏差】是什么 + 为什么留；不适用可 N/A。
【删掉的东西】列 2–4 项。
【否决的方向】2 个，各一行理由。
```

Brief 用中文或英文均可，跟随用户当前语言。不加解释段落；如果用户要求解释，再展开。

## 5. 反馈解读

用户反馈是关于**某一层**的证据，不是加装饰的许可。逐层诊断表见 `references/feedback-diagnosis.md`。速查：

| 用户说 | 先检查 | 不要做 |
|---|---|---|
| 太平淡 / 没记忆点 | M1 命题、轮廓策略 | 加配饰、加光效 |
| 太乱 / 太多 | M6 M8：删次要锚点，恢复安静区 | 换颜色 |
| 不像 OC / 像模板 | M2 矛盾、M3 尾部取样、母题语法 | 换职业名词 |
| 没有人味 / 像假人 | M4 因果、M5 瞬间、M7 留怪 | 加 "natural expression" |
| 太怪 / 接受不了 | M7 收敛到一处，其余回到签名内 | 全部重来 |
| 这版可以 | 锁定成功维度，只改被点名的维度 | 整套风格重置 |

## 6. 输出前自检

- [ ] 主体与画幅关系能否具体表达，是否符合当前任务和锁定事实？
- [ ] 所加细节、叙事与怪点是否必要；没有时可省略？
- [ ] 遵守用户偏好和拒绝项，区分观察、推测和正典；未见成图不冒称通过。


## 人物肖像与绘画叙事专项（按需）

- 女性向肖像：加载 references/small-artist-portrait-brain.md / references/small-artist-style-atlas.md，优先脸、发型、衣饰形体与活人动作，不强求故事舞台。
- 绘画式游戏大插画：加载 references/ruoganzhao-composition-color-grammar.md 或 references/cookingsiya-painterly-story-grammar.md；光线连接人物/环境，先做可见动势和信息取舍。
- **五大宅向统合审美（女画师约稿 / 二游立绘 / 日系亚萌亚文化 / 阴阳师东方妖异 / 美学摄影）**：当发现方案干瘪像“客观说明书”或缺少二次元灵性时，读取 `references/unified-otaku-aesthetic-atlas.md`，按题材单选 1 主（或 1 主 + 1 辅）审美域，用活人眼神火花、反重力绘画动势与通透光色空气代替堆砌禁令后的平庸安全牌。

**普通 NAI5 不重复预设 artist stack 与质量层**：用户已外部固定，模型提示词只保留内容版；明确点名才包含画师/质量。

## References

- `references/unified-otaku-aesthetic-atlas.md` — 五大统合审美域（女画师约稿 / 二游立绘 / 日系亚萌亚文化 / 阴阳师东方妖异 / 美学摄影）与二次元灵性正驱动图谱。

- `references/visual-taste-evidence-protocol.md` — 证据式观察、形式/意义对应、三种构图机制择优、角色动机边界、减法、失败回归和调研出处。
- `references/creative-moves.md` — 九个动作的具体手法、每个动作的"AI 会怎么做 vs 设计师会怎么做"
- `references/taste-calibration-pairs.md` — 成对示例：同一需求的通用答案与有判断的答案
- `references/design-calibration-examples.md` — 基础参考设计拆解、必须做出的设计决定、禁止的捷径
- `references/high-aesthetic-calibration-library.md` — 用户高分 / 明确喜欢作品的结构拆解、反平庸闸门、可迁移的高审美模式
- `references/feedback-diagnosis.md` — 反馈 → 失败层级 → 修正动作
- `references/anti-ai-patterns.md` — AI 味模式清单：模式 → 成因 → 替换动作
- `references/emotional-design.md` — 情绪与叙事如何落到可见的视觉决定上
- `references/modern-poster-design-grammar.md` — 联动 / 艺术海报的概念先行、图形结构、尺度关系、字体整合与梦核海报语法
- `references/ruoganzhao-composition-color-grammar.md` — 从若干爪的公开游戏插画中提炼可迁移的构图、环境光、色彩分区和有效信息组织机制
- `references/small-artist-portrait-brain.md` — 白底半身肖像、服设工程、脸部优先级、局部密度与手绘线感的独立设计机制
- `references/small-artist-style-atlas.md` — 多画师分项证据、可迁移机制与融合后的独立小画师系统


### AUDIT → Design Audit Record

【Gate】AUDIT
【命题】成立 / 缺失 / 冲突
【轮廓 / 构图】成立 / 缺失 / 冲突
【因果】成立 / 缺失
【密度 / 刺点】成立 / 缺失
【未授权添加】有 / 无
【结论】PASS / ESCALATE
【锁定事实】原样保留

AUDIT 通常内部完成；只有用户明确要求审美评审时才展开。
- `references/artist-eye-creative-lab.md` — Artist Eye 的跨媒介创作探索、三向候选与反事实选择，不另立设计 owner。
- `references/modern-key-visual-grammar.md` — bundled reference for this module.
- `references/adaptive-creative-intensity.md` — 根据题材调节探索幅度，不将怪点与戏剧性做成全局硬约束。
- `references/cookingsiya-painterly-story-grammar.md` — 动作主导的绘画风叙事案例，仅在主题相关时按需研究。
- `references/director-case-handoffs.md` — 搬离核心正文的海报专项案例，供深层研究按需读取。
