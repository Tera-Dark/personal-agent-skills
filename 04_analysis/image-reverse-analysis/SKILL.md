---
name: image-reverse-analysis
description: Decomposes a reference image into transferable design language — silhouette and mass distribution, motif grammar, garment construction, material contrast, palette hierarchy, pose logic, negative space and presentation format — instead of a tag dump. Output feeds aesthetic-director-core (for original work) or a model adapter (for faithful reproduction). Use for 反推, 分析图片, 提取提示词, 还原风格, 参考这张图, reverse prompt, image analysis.
metadata:
  author: Tera-Dark
  version: "2.1.1"
  layer: "04_analysis"
  load: "on-demand"
  status: "active"
  triggers: "反推, 分析图片, 提取提示词, 还原风格, 参考这张, reverse prompt, reference image"
---

# Image Reverse Analysis

## 定位

参考图 → **结构**，不是参考图 → 名词。

v2.0.0 合并了原先三处重复的反推流程（本 Skill、`skills/nai5-prompt-engineering/references/reverse-image-analysis.md`、`anima-prompt-compiler § 5`）。适配器不再各自持有反推逻辑。

## 两种任务，先分清

| 用户要的是 | 输出去向 |
|---|---|
| **忠实还原**这张图（"把这张图的 prompt 反推出来"） | 本 Skill → 模型适配器。保留具体物件、构图、配色。 |
| **参考这张图的感觉做原创**（"参考这张，但要原创"） | 本 Skill → `aesthetic-director-core` → `character-design-engine`。只保留结构，换掉全部具体物件。 |

没说清时问一句。默认是后者（这个用户的绝大多数需求）。

## 分析顺序

先看用户给的**这张图**，不要用网络搜索的同类图替代它。

```
1. Silhouette      外轮廓由哪几个大形状组成？缩略图里认得出的是什么？
2. Mass            装饰 / 密度集中在头、胸腰、背、四肢中的哪里？哪里是空的？
3. Motif grammar   重复出现的形态语言是什么（蛇 / 骨 / 花 / 线 / 布褶 / 直线 / 弧）？在几处出现？怎么变形？
4. Garment         base / structural / signature extension / accessory 四层各是什么？剪裁在哪里？
5. Material        哪两种材质在对抗？对抗落在哪个结构上？
6. Palette         基底 / 结构 / 刺点三级分别是什么颜色、落在哪？刺点有几个（理想是一个）？
7. Pose logic      她在做什么？姿势和道具 / 附属结构有没有物理接触？因果链是什么？
8. Light           主光源方向、衰减、阴影沉降区。有没有无来源光？
9. Negative space  哪些区域刻意留白？为什么？
10. Presentation   clean plate / decorated key visual / editorial plate / environmental vignette？
11. Mood mechanism 气质是怎么达成的？（不是"神秘"——是"生物的眼睛 + 她的松弛之间的反差"）
```

## Modern Key Visual extraction

当参考图属于现代二游 / 商业角色主视觉时，额外提取：

- Motion axis：主对角 / S 曲线 / 垂直冲刺 / 环形 / 双向张力。
- Graphic scaffold：主体大形、支撑大形、构图轴、安静区。
- Occlusion：哪些前景或服装结构有意切入人物，服务什么层级。
- Local density：最高密度口袋与最低密度区域。
- Material behavior：哪些材质靠褶皱、硬高光、透叠或粗糙度区分。
- Human irregularity：脸部是否存在非镜像眼睛、高光差异、笔触边缘或自然色阶。
- Attachment logic：饰品、链条、流苏、布带如何固定并承担重量。

## 去主体留灵魂 · 进阶 6 维（Style-Soul Extraction）

> 借鉴视觉风格反推的剥离主体原则并独立工程化转译：当用户上传参考图用于**原创插画 / 审美迁移**时，绝不能只拆出“白发、红眼、玫瑰、蝴蝶”等表面元素清单，必须额外剥离出真正构成高级感的 6 项灵魂结构：

1. **正负形与色块极性**：底图与留白如何分割版面（如：上黑下白二元分割、大面积暖白宣纸留白、暗场吞没），而非只看前景人物。
2. **空间逻辑与平面化/错位**：属于真实摄影纵深、装饰性平面构成、还是超现实图形框切。
3. **信息密度与留白占比**：主体视觉体量占幅上限（通常 ≤60%）与 ≥30% 干净呼吸留白区的精确落位。
4. **心理图形对抗（内在姿态 ↔ 外在形体）**：提炼核心形体反差与情绪张力（例：脆弱蜷缩 ↔ 外张燃烧巨翼；苍白瓷偶 ↔ 胸口唯一枯红花簇）。
5. **媒介笔触与边缘失边机制**：粉雾干笔融进白纸、焦墨飞白晕染、矿彩厚薄对比、前景浅景深虚化等材质签名。
6. **文化语境与符号化视觉签名**：一眼辨识的文化骨相（平安京矿彩绘卷、宋代冰裂青瓷金缮、维多利亚枯玫瑰瓷偶等）。

**硬约束**：参考图迁移做原创时，**必须保留其正负形极性与 ≥30% 高级呼吸留白，严禁丢掉原图留白去塞入原图没有的建筑、水池或风景堆料**。

## Artist Eye · 跨媒介参考的证据与反事实

当用户要求学习多门艺术、融合参考或提升美商时，按需读取 `references/artist-eye-crossmedia-evidence.md`。本模块只负责：原图可见事实 → 机制假说（主次色块/线条/人物动作/可见光源）→ 删除或改变一个主关系会损失什么 → **可迁移机制与不可复制的具体元素**。必须区别视觉观察、资料出处、主观推断与已出图反馈。将 1–3 个可迁移机制交给 `aesthetic-director-core` 作决策，不在本层生成三个独立设计方案或 Prompt。

## 输出契约

```
## 结构拆解
1–11 每项一到两行，指向图上的具体位置。

## 真正在起作用的（3–5 条）
去掉具体物件后仍然成立的原则。例："一个巨大环形轮廓让白底上的剪影一眼可读"，而不是"有蛇"。

## 可迁移 / 不可迁移
可迁移：结构原则。
不可迁移：具体角色身份、商标、专属构图、版权元素。

## 下一步
→ 忠实还原：交给 [adapter]，附锁定事实清单。
→ 原创：交给 aesthetic-director-core，附"真正在起作用的"清单作为约束。
```

## 禁止

- 输出 `white background, anime, detailed, intricate, elegant` 这类无结构信息的词
- 用"换名词"当原创（蛇 → 龙）
- 把用户的参考图替换成搜索到的"类似图"
- 复制具体角色 / 版权设定，除非用户明确要求忠实还原

## 示例

见 `aesthetic-director-core/references/taste-calibration-pairs.md` Pair 5：蛇形环绕参考图 → 五条结构原则 → 蚕丝少女原创。

## References
- `references/artist-eye-crossmedia-evidence.md` — 用户参考图的观察边界、动画/电影/绘画/版式等源资料与跨领域迁移证据。

- `references/design-language-extraction.md` — 轮廓 / 色彩 / 时装结构 / 情绪的提取要点与重构原则
