# MOSS 示例输出（规范示例；没有真实出图验证）

## A. Caption · 二次元人物 × 写实背景 × lo-fi（默认推荐）

`A quiet lo-fi illustration of a shy Japanese schoolgirl waiting beside a narrow residential street after school. She wears an oversized cream cardigan over her sailor-style uniform. Her fingers curl around the strap of her school bag, and she lowers her gaze with a small embarrassed smile when she notices someone just outside the frame.

The girl is distinctly hand-drawn in delicate 2D anime linework, with simplified cel-shaded skin and soft chestnut hair. The surrounding street looks like a real location photograph: weathered concrete, asphalt grain, a bicycle leaning beside a wall, and the pale reflections in an apartment window. The anime figure and photographic environment share the same overcast light direction and muted blue-grey color grade. A waist-up three-quarter view from the other side of the sidewalk, with a broad quiet stretch of background on the right; restrained contrast, slight analog softness, no staged pose.`

这属于我们自己的 **[Candidate] Caption**，不是官方风格触发词测试通过。

## B. Tags · 少量已确认为常见词的视觉概念

`1girl, solo, brown hair, school uniform, cardigan, blush, looking away, holding bag, upper body, outdoors, street, cloudy sky, muted colors`

此例演示**格式**，不代表每一个词已被 MOSS 训练验证；character / series 的确切 tag 需要来源验证。为了研究“纯靠风格词”，可以只用 Caption A 而不调用画师串。

## C. Layout · 可复制的模型最终 JSON（1024×1024）

`{"summary":{"meta":["album cover"],"canvas":"single","caption":"A quiet blue-grey lo-fi album cover combining a hand-drawn 2D anime girl with a realistic photographic street."},"items":[{"label":"character","caption":"A shy anime schoolgirl wearing a cream cardigan, looking downward on the left side of the frame.","bbox":[-272,-432,388,-12]},{"label":"text","caption":"Large off-white uppercase album title in the open upper-right area.","text":"AFTER SCHOOL","bbox":[-352,32,-224,428]}],"bbox_coord_space":"abs_centralized","bbox_format":"yxyx"}`

元信息中的画幅为 1024×1024，仅属于生成界面参数。排版需实际测试，特定 checkpoint 对文字与字符长度的识别可能不同。

## D. 多人画面 Caption 示意

`Two travelers stand on opposite sides of a glass door. The smaller figure in a pale green robe is nearest to the viewer, pressing her palm lightly against the glass. Behind it, a tall swordsman in dark blue lowers his gaze to the place where her hand meets the pane, his silver armored hand relaxed at his side. Reflections separate their faces while a single corridor ceiling light connects the two sides of the scene. Portrait orientation, observational eye-level view, minimal background distractions, restrained navy-and-sage palette.`

多人默认**一个完整 Caption**，不要搬 NAI5 的 Base/Character 区块语法。

---

## E. 五大宅向高灵性黄金示范（[Candidate] / IMAGE-PENDING）

> 以下均为**自然语言渲染结构示范**，尚未在相同 seed 下完成 MOSS Base/SFT 跑图对比，统一标记为 `[Candidate] / IMAGE-PENDING`。

### E1 · 女画师约稿感（清透柔光半身 + 局部高密发饰领口 + 活人微表情）

`A delicate female-oriented anime half-body illustration rendered in soft colored linework and airy painterly cel-shading. A pale silver-haired young woman pauses mid-turn against a breathing ivory-white background, tilting her head with a faintly teasing, knowing smile as her slender fingers lightly gather a loose translucent organza ribbon at her collarbone. Glassy pale-turquoise eyes with crisp catchlights hold the viewer's gaze while translucent stray hair strands catch soft warm backlighting. Ornament density concentrates around her asymmetrical braided side-hairpins, ruffled sweetheart collar, and fitted ivory corset bodice with dark velvet trim, leaving her lower skirt silhouette and surrounding space open and quiet with gentle watercolor-like shadow bleeding.`

### E2 · 二游高完成度服设立绘（强宏观轮廓 + 四层结构 + 反重力飘带与体积光）

`A polished commercial anime game character key visual with crisp high-craft rendering and bold thumbnail-readable silhouette. A poised swordswoman in an asymmetric dark-charcoal and cream atelier battle coat steps lightly forward, her dramatic one-sided long capelet and twin satin waist streamers sweeping upward in a unified S-curve. Beneath the open tailored coat, a structured high-waisted bodice with subtle waist cutouts and brushed gold clasps pairs with matte technical pleats and lustrous silk lining, creating sharp material contrast under sculpted directional studio lighting. Clean volume shadows define her slender silhouette and expressive cool-toned eyes, accented only by a single crimson brooch at the chest and gleaming metallic cuff buckles.`

### E3 · 日系亚萌 / 亚文化服设（大袖口改制学院 / 甜酷叠穿 + 不对称袜饰 + 灵动瞬间）

`A luminous modern Japanese anime character illustration with playful subculture styling and crisp dark structural accents. A petite girl with glossy berry-pink hair and bright translucent eyes glances sideways with a mischievous half-smile, biting lightly on a hair tie while tugging up her oversized slouchy knit sleeve that falls past her knuckles to expose slender fingertips. She wears a remodeled cropped black-and-white sailor collar left casually unbuttoned over a lace-trimmed camisole, a high-waisted pleated skirt cinched with twin silver buckle straps, and asymmetrical legwear combining one thigh-high lace sock with a scrunched ankle sock and chunky platform Mary Janes. Clean cel-shading with soft pink-lavender shadow tinting keeps the silhouette lively and sharp against a minimal pastel-grey studio field.`

### E4 · 阴阳师式东方妖异插画（宽袖大轮廓 + 矿彩朱金墨白 + 式神剪纸水影 + 灯火月华）

`An opulent Heian-inspired eastern fantasy anime illustration painted with mineral-pigment richness and fluid calligraphic brushwork. A fox-eared shrine spirit reclines gracefully along the dark wooden rail of a misty lakeside pavilion, trailing one hand just above ink-black mirror water. Her sweeping vermilion-and-ivory furisode sleeves cascade in a grand curve lined with gilded cloud embroidery, while multi-layered junihitoe-style collars drape loosely to reveal one pale collarbone, bound at the waist by braided shimenawa cords and long crimson tassels. Glowing paper shikigami talismans and delicate gold-leaf flecks drift along the curve of her sleeves without cluttering her serene, faintly dangerous half-lidded gaze. Warm amber lantern light kisses her silk folds and lips, contrasting dramatically against cool silver moonlight and soft ink-blue mist.`

### E5 · 美学摄影感二次元插画（窗光树影斑驳 + 前景轻遮挡 + 温暖空气渗透）

`A poetic anime illustration infused with authentic Japanese film-still photography aesthetics. Observed from slightly behind a sunlit wooden window frame with soft out-of-focus green leaves framing the upper corner, a young woman in a lightweight pale-linen sundress and loosely draped cream cardigan leans gently toward the open sill, brushing sun-warmed hair behind her ear with an unguarded, quiet expression. Late-afternoon golden sunlight filters through the leaves, scattering warm dappled light across her collarbone and turning her hair edges translucent honey-gold against cool indoor shadows. Crisp hand-drawn anime eyes and facial charm remain in sharp focus while shallow depth of field softens the street and glowing dust-free air outside.`
