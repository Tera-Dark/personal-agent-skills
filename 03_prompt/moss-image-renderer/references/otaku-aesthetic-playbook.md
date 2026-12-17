# MOSS Otaku Aesthetic Playbook — 高灵性宅向 Caption 写作手册（按需）

> **证据边界**：本手册提供的所有风格短语、渲染锚定句与黄金示范均标记为 **[Candidate] / IMAGE-PENDING**。它们是针对 OpenMOSS MOSS-Image 原生自然语言能力的**高质量视觉表达策略**，不属于经过官方实验认证的“魔法触发词”，真实成图效果需以用户在目标 checkpoint（Base / SFT）的实测评价为准。

---

## 1. 核心诊断：为什么之前的 MOSS 提示词像“警察笔录”？

在没有 NAI5 固定画师串兜底时，MOSS 模型会完全按照你英文句子的**画面信息密度与艺术质感暗示**去采样。以下三种写法会让画面瞬间失去宅向灵性：

1. **裁缝说明书体**：`a carefully curved waist seam, minimal background distractions, observational eye-level view` —— 只交代了几何与布料名称，没有光色、线条、空气、人物灵魂。
2. **灰调冷淡默认**：过量使用 `muted / overcast / restrained / no staged pose`，导致原本需要华丽、清透或妖异的二游/约稿/阴阳师题材变成死灰平光。
3. **只写抽象情绪词**：`cinematic, elegant, intricate, ethereal` —— 对视觉具体像素几乎无控制力。

---

## 2. Before / After：干瘪笔录体 vs 高灵性画师体（3 组对照）

### 对照 1 · 服设与少女立绘
- **干瘪笔录体（避免）**：
  `A 2D anime girl wearing a white blouse and a black pleated skirt with a blue ribbon, standing against a clean white background. Soft diffuse light, restrained palette, neat costume structure.`
- **高灵性画师体（推荐 [Candidate]）**：
  `A polished female-oriented anime character illustration with delicate charcoal-grey colored linework and crisp hard-edged pastel cel-shading on a plain warm off-white paper background. The slender girl pauses mid-turn in an airy three-quarter pose, her dramatically oversized sheer silk bell cuffs slipping back to frame slender wrists as one hand lightly brushes a loose satin ribbon at her collarbone. Her fitted strapless deep-navy velvet bodice sweeps down into an unpatterned layered petal overskirt with clean folds, moving in one weightless arc with her billowing silver hair and long asymmetric silk ribbon. Crisp focal detail shines in her translucent glassy eyes and pearl collar, while completely clean unpatterned fabric planes keep rich breathing space.`

### 对照 2 · 阴阳师东方妖异插画
- **干瘪笔录体（避免）**：
  `An anime woman with fox ears wearing a red and black traditional kimono, holding a paper talisman, standing near a temple gate at night with lanterns and water.`
- **高灵性画师体（推荐 [Candidate]）**：
  `An opulent Heian-inspired eastern fantasy anime illustration rendered with mineral-pigment richness and luminous painterly brushwork. A serene yet faintly dangerous fox-eared spirit reclines effortlessly along a wooden temple veranda overhanging dark mirror-like water. Her sweeping vermilion-and-ink-black furisode sleeves spill across the deck in a grand S-curve, the multi-layered collars slightly loosened at one pale collarbone and bound by braided shimenawa cords with gilded tassels. Floating glowing shikigami paper charms drift along the curve of her sleeves alongside crimson spider lilies and subtle gold-leaf accents. Warm amber lantern light warms her silk folds and faintly smiling lips, clashing dramatically with cool silver moonlight across the ink-blue mist.`

### 对照 3 · 日系亚萌 × 美学摄影
- **干瘪笔录体（避免）**：
  `A cute anime girl in a school uniform standing by a train window in a realistic Japanese city, cloudy daylight, muted colors, upper body shot.`
- **高灵性画师体（推荐 [Candidate]）**：
  `A poetic Japanese anime illustration infused with sunlit film-still photography aesthetics. Caught in a quiet late-afternoon moment inside a nearly empty commuter train, a petite dark-haired girl in a remodeled cropped sailor cardigan leans her cheek against the cool glass, her oversized knit sleeves swallowing half her palms as she tucks a stray lock of hair behind her ear. Golden late-day sunlight streams across the window frame, turning her loose hair edges translucent honey-gold and painting soft warm reflections over her bright, glassy, expressive eyes. Blurred passing city lights and window mullions frame her gently in shallow depth of field, balancing crisp anime facial charm with warm nostalgic air.`

---

## 3. MOSS 无画师串补偿：五大模块视觉锚定句库（[Candidate]）

按当前选定的审美域挑选 **1–2 组**融入 Caption，不要全部堆进同一段：

### 3.1 线条、笔触与媒介质感
- 女画师约稿：`delicate colored anime linework, soft painterly cel-shading, subtle watercolor-like color bleeding in shadows, crisp focus on eyes and collar`
- 二游高完成度：`polished commercial anime game key visual, crisp high-craft line quality, sculpted volume shading with clean specular highlights`
- 阴阳师绘卷：`luminous eastern fantasy illustration, flowing calligraphic silk contours, mineral pigment color harmony, subtle gold-leaf and ink-wash atmosphere`
- 美学摄影感：`hand-drawn 2D anime character anchored inside a poetic film-still atmosphere, natural shallow depth of field, authentic ambient light spill`

### 3.2 眼神火花与活人微表情（Living Gaze）
- `luminous glassy eyes with crisp multi-layered catchlights and a gentle teasing sideways glance`（清透玻璃瞳+娇俏捉弄斜睨）
- `half-lidded serene gaze with a faint enigmatic curve at the lips, exuding quiet otherworldly allure`（半垂清冷眼眸+若隐若现妖冶唇角）
- `softly parted lips, a slight blush across the bridge of the nose, caught mid-breath as she looks back over her shoulder`（回眸微喘与鼻梁轻红）

### 3.3 反重力流动与服装萌点剪裁
- `oversized slouchy cuffs slipping back to frame slender wrists and tapered fingertips`（大袖口衬出纤细手腕指尖）
- `semi-sheer sleeves catching an unseen breeze, ribbons and hair strands trailing in one sweeping arc`（微透袖摆与发丝飘带共享弧线）
- `contrasting matte dark structural trim against lustrous translucent organza and gleaming metal clasps`（哑光深色压边×透亮欧根纱×金属扣反光）

### 3.4 光色空气与化学反应
- `warm golden backlight turning stray hair strands translucent, balanced by cool lavender-blue shadows`（金暖逆光透发丝×冷紫蓝阴影）
- `flickering vermilion lantern glow warming the silk edges against cool silver moonlight and dark water reflections`（灯火暖红×月华冷银水影）
- `expansive quiet negative space letting the intricate hair ornament and collar construction breathe`（用大块安静留白托出局部高密）

---

## 4. 与 MOSS Caption / Tags / Layout 的配合边界

- **默认用 Caption**：上述五个审美方向在 MOSS 里全部优先走连贯英文 Caption（`moss` 管线），通过自然语言把人物神态、服设剪裁、光色空气写活。
- **何时切 `moss-tags`**：只有当用户明确点名纯标签模式，或出现特定原作/角色名称必须验证 canonical拼写时，才走 `moss-tags` 调用 Danbooru Gate。
- **FAST VARIANT（单变量微调）**：当用户说“只改表情/光线/配色”时，锁死其余所有句子，只替换对应轴的局部描写，不借机重写整张画。

---

## 5. 实战反例复盘：AI 堆料 + 扭曲机位 vs 极简图形叙事（结构经验 · IMAGE-PENDING）

> 来源：用户真实闭源大模型跑图对比复盘（2026-12-16）。展示结构层失误与修正规律，具体词句仍随模型与画幅调整。

1. **反例 A（俯拍后仰水池古建金箔畸变）**：
   - 病灶：同时要求「高位斜俯拍 + 浮空后仰 + 露背绑带 + 正脸清晰 + 伸手触光 + 垂手水波 + 红高跟鞋」，外加塞入参考图根本没有的古建筑屋檐、圆形水潭、天光光柱与碎金箔蝴蝶传送带。
   - 结果：模型被迫强行扭转脊柱和翅膀着生点，产生明显解剖畸变，且画面变成典型“AI 景物大杂烩”。
2. **正例修正 B（上黑下白残缺神环坍塌巨翼）**：
   - 修正：切回**平视端正三分之二全身跪姿**（单一自然视角），彻底删光建筑、水池与光柱；只留**上黑下白二元正负形留白（≥35%）**、如坍塌穹顶般垂落褪色的黑红巨翼、一轮残缺枯金神环与稀疏飞离的黑红蝶，用体量对抗讲“神圣的凋亡”。
3. **破局原创 C（宋瓷碎弧 × 金缮瓷神）**：
   - 避免一直停留在“纯白底+抱花”的安全 7 分区：改用**2 块宋代汝窑天青冰裂纹碎瓷弧片 + 悬空金缮金线**作为角色与画面共生的雕塑感图形载体，全图仅以**宣纸暖白+天青+焦墨+古金+右肩 3 朵朱砂红梅（≤5% 刺点）**构成强辨识新中式高级感。
4. **小红书女性向 OC 减法手绘语法与实锤毒词黑名单（2026-12 实测校准）**：
   - **已实测有效手绘底盘（`User-tested` 媒介方向 / 具体新图仍 `IMAGE-PENDING`）**：`ultra-clean indie character-designer illustration, delicate dark-charcoal ink linework with subtle line-weight variation, flat hard-edged pale cool-grey cel shading with clean translucent watercolor washes, completely unpatterned smooth fabric surfaces, plain warm ivory-white paper background, free of blurry airbrushing or 3D gloss`，配合 **75%–85% 素布留白 + 唯一饱和跳色（≤3 点）+ 巨型动态发尾/大 S 飘带 + 至多 1 个超现实机关**。
   - **实景摄影转 OC 与翻车黑名单**：禁止把风景/饮品贴成“女仆围裙+百褶短裙+贝雷帽”；严禁 `capelet + corset bodice + pleated mini skirt + Mary Janes`、`blazer bolero + tailored shorts + Oxford shoes + faceted glass-prism overskirt`（硬塑料雨衣）及 `porcelain / doll-like / clockwork / gears / crackle / gouache`（西方瓷娃娃画风毒词）。
