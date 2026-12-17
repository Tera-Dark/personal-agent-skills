# Changelog

## [7.5.0] — 2026-12-17 · Essence Divergence Brain (Two-step root-tracing creative divergence skill)

- Add standalone `02_design/essence-divergence-brain` (`SKILL.md`, `references/invisible-imitation-methodology.md`, `references/oc-and-illustration-transfer.md`): formalizes the two-step root-tracing divergence workflow (**01 Deconstruct via 4-Axis Exclusion Test** across Color/Styling/Location/Pose + **Elevate Form → Pure Sensation Essence** → **02 Strip Original Shell & Recombine** across brand-new scenes, carriers/garments, and framing in a 4-tier escalation ladder), plus safe transfer rules into anime OC/Xiaohongshu couture via `small-artist-brain`'s 5-gate check.
- Wire `essence-divergence-brain` into `01_router/creative-skill-router` (`SKILL.md`, `references/router-quickstart.md`, `references/skill-map.md`) and `src/lib/routerEngine.ts` while keeping it strictly `on-demand` (not bloating `always_on`).
- Add regression test suite `tests/test_essence_divergence_brain.py`.

## [7.4.0] — 2026-12-17 · Xiaohongshu female-oriented aesthetic axioms & 5-gate self-critique loop

- Upgrade `02_design/small-artist-brain/references/xiaohongshu-oc-couture-grammar.md` and `02_design/small-artist-brain/SKILL.md` with **5 Core Xiaohongshu Female-Oriented Aesthetic Axioms** (appeal-first commission desire, unified couture set cohesion, >=75% clean unpatterned fabric + at most 1 surreal gimmick, 5.5–6.8 head playful poise, and 80–85% neutral base + single focal chroma) plus a mandatory **5-Gate Self-Critique Aesthetic Gate** before prompt compilation.
- Codify empirical image-test guardrails from real runs (`USER-IMAGE-REPORT` `FB-20261217-03` & `FB-20261217-04` in `feedback-ledger.md`): confirm the `[User-tested]` subtraction hand-drawn hard-edged watercolor syntax (`8.5–9/10` pomegranate film-reel OC & `REF-011` validation) while blacklisting the default maid/pleated-skirt shell, blazer + Oxford shoes + hard plastic `faceted glass-prism overskirt`, and Western antique porcelain/clockwork/gouache poison tokens.
- Sync `00_core/personal-identity-profile/references/taste-core.md` (keeping L1 well within budget), `02_design/small-artist-brain/references/composition-quick-card.md`, `02_design/character-design-engine/references/foundational-character-design-methodology.md`, `03_prompt/moss-image-renderer/references/otaku-aesthetic-playbook.md`, and regression checks in `tests/test_moss_otaku_aesthetic_upgrade.py`.

## [7.3.0] — 2026-12-17 · Foundational 6-step character design methodology & local reference library scaffold

- Add `02_design/character-design-engine/references/foundational-character-design-methodology.md` and link it in `02_design/character-design-engine/SKILL.md`: formalizes the 6-step foundational character design engine (concept bone-extraction & gap hooks, 4 non-default silhouette gravity archetypes + negative-space cuts, Big-Medium-Small rhythm, 5-part coordinated designer-set & 60/30/10 material triad, 3-tier value grouping + <=3% vitality accent, and visual-flow / hand-drawn medium checks).
- Add git-ignored local private reference library scaffold via `.gitignore` (`local_refs/`) and stdlib CLI `scripts/ref_library.py` (`init`, `rebuild-index`, `list`, `stats`) supporting 8-dimension design DNA cards under `local_refs/character-design-library/`.
- Add `tests/test_character_design_methodology_and_ref_lib.py` covering methodology bundling, `.gitignore` privacy boundary, and `ref_library.py` indexing/filtering.

## [7.2.1] — 2026-12-17 · Scope Xiaohongshu female-oriented OC couture to small-artist-brain

- Add `02_design/small-artist-brain/references/xiaohongshu-oc-couture-grammar.md` and link it in `02_design/small-artist-brain/SKILL.md` and `references/composition-quick-card.md`, strictly scoping Xiaohongshu/Miyoushe-style female-oriented OC maximalist couture & hand-drawn watercolor design plates under `small-artist-brain` (explicitly excluded from everyday design, candid daily, or realistic cinema modes).
- Record user image-feedback guardrails (rejecting leather harness cages, metal spikes, neon cyan flames, thick black outlines, squat poses, generic studio catalog standing, and uncoordinated prop/color collages) while capturing the two preferred branches: gossamer maximalist couture and hand-drawn watercolor OC plates with cohesive prop-botanical-silhouette loops.
- Log scoped evidence `FB-20261217-01` and `FB-20261217-02` in `00_core/personal-identity-profile/references/feedback-ledger.md` and add regression checks in `tests/test_moss_otaku_aesthetic_upgrade.py`.

## [7.2.0] — 2026-12-17 · Graphic narrative gate, anatomy safety & style-soul extraction

- Add **Graphic Narrative & Negative-Space Gate** (default ≥30%–40% clean breathing negative space, explicit positive/negative polarity before detail, core psychological shape contrast, and ban on unrequested background clutter such as temples, ponds, light beams, or confetti trails) across `unified-otaku-aesthetic-atlas.md`, `aesthetic-director-core/SKILL.md`, `illustration-direction/SKILL.md`, and `moss-image-renderer/SKILL.md`.
- Add **Anti-Safe-Boring Concept & 5-Slot Variation Pools** in `unified-otaku-aesthetic-atlas.md` (independent engineering translation inspired by `sammyteng/illustration-studio`, `nraford7/art-direct`, and `master-aesthetic-de-ai-engine` concepts) to replace predictable white-backdrop prop-holding poses with ownable sculptural/graphic carriers and edge dissolution.
- Add **Single-Vantage Anatomy Safety** across `illustration-direction/SKILL.md`, `visual-prompt-core/SKILL.md`, `moss-image-renderer/SKILL.md`, L2 task cards, and `otaku-aesthetic-playbook.md` (with concrete failure-vs-fix case notes; `IMAGE-PENDING` where model behavior varies).
- Add **6-Dimension Style-Soul Extraction** to `04_analysis/image-reverse-analysis/SKILL.md` and `references/design-language-extraction.md` (inspired by `uyoujian/style-prompt-extractor` methodology) to extract polarity, spatial logic, breathing ratio, psychological contrast, brushwork dissolution, and cultural bone structure instead of prop lists.
- Sync `taste-core.md` (staying under L1 5500-token budget), L2 task cards (`portrait.md`, `concept-poster.md`), `server.ts`, and regression tests.

## [7.1.0] — 2026-12-16 · MOSS unified otaku aesthetic & web-Gemini vitality upgrade

- Add `00_core/aesthetic-director-core/references/unified-otaku-aesthetic-atlas.md` integrating the owner's five preferred aesthetic domains (female-oriented commission illustration, commercial anime-game key visuals, Japanese subculture/moe, Onmyoji-style eastern fantasy, and poetic aesthetic photography) with positive vitality drivers (living gaze spark, anime shape flow, translucent air & color chemistry, macro silhouette with breathing negative space).
- Add `02_design/character-design-engine/references/otaku-garment-lexicon.md` covering anime/otaku tailoring skeletons, big-vs-delicate proportion contrast, framed breathing skin, and anti-gravity drapery phrases for MOSS natural language and tag compilation.
- Upgrade `03_prompt/moss-image-renderer` (`SKILL.md`, `references/style-control.md`, `references/examples.md`, and new `references/otaku-aesthetic-playbook.md`) to compensate for the lack of NAI5's fixed external artist stack by embedding medium, brushwork/linework, light chemistry, and anti-police-report prose rules directly in `bundle/pipelines/moss.md` (marked `[Candidate] / IMAGE-PENDING`).
- Upgrade L1 (`taste-core.md`, `router-quickstart.md`) and L2 task cards (`portrait.md`, `concept-poster.md`, `cinematic-duo.md`) plus `kernel/adapters/aistudio.md` so web Gemini sessions pull unified otaku aesthetics cleanly within the 5500-token L1 budget.
- Fix `server.ts` hard slice truncation (`5500` chars was cutting off `moss-image-renderer` inside `bundle/pipelines/moss.md`) and expand `src/lib/routerEngine.ts` domain/aesthetic routing.

## [7.0.0] — 2026-10-30 · Composition-first taste handoff

- Explicitly requested aesthetics load their actual module and relevant reference even on the lightweight path; selected visible composition choices survive prompt compilation.
- Replace mandatory oddity, fixed props, physical lighting and story requirements with task- and medium-appropriate choices; preserve simple, symmetrical and static compositions when suitable.
- Add a compact composition comparison and user-run web/image evaluation cases; textual checks do not claim visual improvement.
- Align character design and evaluation with task-appropriate optional detail, prioritize the user's reported issue, and add a compact small-artist composition card for normal web use.
- Trim duplicated design checklists while preserving detailed handoff guidance; clarify that the optional full bundle still needs an external tag index for verification.

## [6.0.0] — 2026-10-30 · Web-first usability

- Pin web-session repository reads to one commit when accessible; report fallback uncertainty and compare runtime versions when pinning fails.
- Resolve the task-versus-handshake conflict and stamp generated references with the harness version.
- Preserve tag prefixes while mapping Windows-reserved shard names to portable filenames; keep the pinned tag data unchanged. This changes two public shard URLs, so old sessions should reload the new gate and manifest together.
- Simplify the README, correct loading documentation and record the personal web-first, lightweight, easy-to-use priority.
- Improve `chatgpt-inspired-ui`: distinguish workspaces from editorial websites, add reference-based visual QA and make essential control contrast explicit.
- Persist the validated tag snapshot across CI jobs when an explicit main-branch refresh is requested.

## [5.3.0] — 2026-10-30 · Product UI Design Skill

- Added on-demand `chatgpt-inspired-ui` under `02_design`: content-first, functional minimalism inspired by public ChatGPT UI guidance, with explicit original-design and brand boundaries.
- Added semantic light/dark CSS tokens, component/state/responsive rules, accessibility review and project-specific examples.
- Wired application interface requests into `creative-skill-router` and its always-on quickstart; preserved original illustration and model-renderer branches.
- Added a concise main-branch module overview and README entry; generated `bundle/` and `docs/skill-registry.md` remain CI-owned build artifacts.
- Released as a backwards-compatible domain extension, without modifying existing image prompt formats or gates.


## [5.2.0] — 2026-10-16 · MOSS-Image Prompt Renderer

- Added `moss-image-renderer` as a peer of NAI5 and Anima under `03_prompt`, sharing Artist Eye, Visual Prompt Core and optional Danbooru Tag Gate.
- Added Caption default, optional Tags and native JSON Layout; model evidence grounded in OpenMOSS official homepage, user guides, GitHub Prompt Enhancer and Hugging Face cards.
- Two pipelines: `moss` (Caption/Layout without forced tag lookup) and `moss-tags` (canonical Tags verification).
- Added independent, standard-library JSON Layout compiler and tests for coordinate conversion, exact wording and dimension validation.
- Style description lexicon remains [Candidate] until actually tested. Artist stack omitted by default; no copying NAI5 character slots or weight syntax.
- Router, L1 entry, README workflow map and regression tests synchronized; existing NAI5/Anima semantics preserved.


## [5.1.0] — 2026-10-16 · Tiered Creative Intelligence

- L1 / L2 / L3 Web-first loading: small core, four generated L2 task cards, on-demand deep design/reference contracts, task pack URLs and structural validation.
- Adaptive Creative Intensity: preserve hard beauty and identity rules; daily/portrait/cinematic/experimental choose distinct exploration strategies. No mandatory supernatural gimmick.
- Visual A/B benchmark schema, CLI and executable metadata tests; awaiting actual owner image trials before rating.
- Natural-language feedback drafting helper; no automatic global preference promotion.
- CI read-only default with main-only generated-asset writer job; revised docs and source-level evidence boundary.
- Keep NAI5/Anima renderers and the third-party lookup schema unchanged unless separately tested.


> 按版本阅读功能变化；Git 提交保留真实开发记录。生成文件 `bundle/` 由 CI 维护，不代表额外的功能更新。非画师的学习参照只以通用视觉方法命名，不将个人账号用作画风标签。

## [5.0.0] — 2026-10-16 · 通用电影构图与历史整理

- 将摄影辅助模块改名为 `japanese-cinematic-composition`（日系电影感构图思维），移除非画师账号式命名、路由触发词、文档链接、生成入口中的相关引用。保留两批摄影研究的抽象视觉结论，作者归属不作未经核验的宣称。
- Artist Eye 的学术与设计参考改为「动画制作流程 / 视觉叙事理论 / 唱片设计案例」等通用概述；原来源 URL 仅用于研究可追溯，不用原作者名当作复刻指令。
- README 工作流图与测试随模块同步迁移。保留原有 Identity → Aesthetic/Blueprint → Visual Prompt Core → Tag Gate → Renderer 的职责边界。
- 加入 generated-file 标记，便于 GitHub 在代码审查时折叠由 CI 构建的大量 bundle 文件；今后的功能更新建议走 PR + squash merge，减少 `main` 提交噪声。
- **兼容性提示：** 原模块路径和同名运行时链接已更改。请从当前 `bundle/HARNESS.md` 或新名称重新定位引用；旧会话/书签可能失效。**未重写已公开提交历史**。

## [4.10.x] — 2026-10-14 ~ 2026-10-16 · 电影镜头、创作反馈与 Artist Eye

- 4.10.0–4.10.1：加入按需摄影构图研究、决策矩阵与追加样本，促进可见机位、动作触点、人物距离、光影层次的前置判断。
- 4.10.2：同步用户对 Canon、人设表现、固定画师层、双格叙事及 Prompt-only 等近期反馈；保持设计层与 NAI5 renderer 分离。
- Artist Eye：融会动画、电影、平面、绘画与建筑等研究；引入视觉反事实、不同结构的多案竞争与证据约束评价；README 增加原生 Mermaid 工作流图。

## [4.8–4.9] — 2026-10-14 · 偏好学习与运行轻量化

- 区分可验证的成图反馈、文本认可与待审核偏好；加入去重、审阅、晋升、撤销与跨会话接力能力。
- 优化 Always-on 体积、选择性引用与 Web-first 运行；保留 Aesthetic / Blueprint / Prompt / Tag / Renderer 分工。

## [4.7.0] — 2026-10-14

- Added the on-demand NAI5 control matrix: actionable shot/framing/P​​OV/foreshortening, local Positive negative weights, specific light-source effects, colors, dataset/complexity cautions, source-reported identity limits, and A/B discipline; kept the original long-form study as provenance rather than duplicating it in every prompt.
- Added shared `visible_geometry` packet contract and illustrator camera handoff. NAI5 serializes the existing design instead of inventing its own camera.
- Clarified Danbooru canonical evidence vs NovelAI character recognition; no unverified model cutoff treated as official.
- Reworked NAI5 negative/scene references, slim task routing, and evaluation failure assignment.
- Added explicit image-pending regression matrix; untouched Anima renderer and original artist pool.
- GitHub Actions regenerate web runtime bundles from sources after successful checks.

## [4.5.0] - 2026-10-10

### Multi-reference 小画师 portrait synthesis
- Added a source-aware style atlas for 鈴観, 速冻汤圆, and research entries for 抹茶, 丘布林大地, 稻叶时雨 and ORRRRRRRR with explicit confidence levels.
- Separated confirmed visual observations from ambiguous identity / search-only signals rather than inventing style attributes.
- Fused transferable portrait mechanisms: face-first appeal, engineered costume, local detail clusters, hand / accessory interaction, crisp form plus selective tactile rendering, and active white-space control.
- Routed named-artist fusion to the new atlas and added Taste-19 regression checks.

## [4.4.0] - 2026-10-10

### 烹饪嘶哑 — painterly story illustration case study
- Added a separately routed case-study reference based on a directly inspected artist-posted illustration, with other public portfolio posts and a course-promotion notice as contextual evidence.
- Extracted motion geometry, value / light path, color-role hierarchy, environment-as-composition, and selective painterly-resolution rules.
- Documented evidence boundaries: direct Xiaohongshu gallery access was not available in search indexing; a reposted process note is not attributed as the artist's own statement.
- Added Taste-18 and deterministic regression checks; kept this mode separate from clean-background 小画师 portraits and from the 若干爪 reference grammar.

## [4.3.0] - 2026-10-10

### Small-artist polished portrait mode
- Added a dedicated “小画师肖像脑” reference for clean-background chest-up / half-body character portraits with face-first hierarchy, engineered costume detail, controlled detail clusters, material separation, and hand-drawn line texture.
- Added a specific route so white-background commission portraits do not default to cinematic poster, environment-scene, or painterly game-card logic.
- Updated always-on taste core to distinguish small-artist portrait mode from high-density scene illustration and cinematic poster modes.
- Added Taste-17 and deterministic regression checks for the portrait brain.

## [4.2.0] - 2026-10-10

### Painterly game-illustration aesthetic calibration
- Added a dedicated calibration reference extracting transferable composition, environmental-light, color-mass, material and information-hierarchy rules from the user's supplied reference and a cross-checked public sample set associated with 若干爪.
- Routed relevant premium character-card / dynamic illustrated-scene requests to the new mode without hard-coding the artist's palette, motifs, or dual-scale composition.
- Expanded the personal `ruoganzhao` pool record to balance the earlier yellow/blur caution with broader observed strengths; retained the user's direct experiment evidence.
- Added Taste-16 and deterministic regression guards for the new calibration.

## [4.1.0] - 2026-10-10

### Web-first runtime efficiency
- Reduced the always-on identity payload to a compact taste core and explicit dislike list; moved the full taste archive and NAI5 artist pool to task-specific fetching.
- Added FULL CREATIVE, FAST VARIANT, and PROMPT ONLY execution modes while preserving Audit, Blueprint, Prompt Core, Tag Gate, Renderer, and Design Lock contracts.
- Added hard Core token-budget enforcement and structural regression checks.
- Replaced runtime download of the full upstream Danbooru/Anima index with generated root/group manifests and group-aware prefix shards (artists use three routing characters; other groups use two).
- Added an explicit exact-name bridge from NAI5 `artist:name` inputs to upstream Anima `@name` artist canonical values; preserved source identity and disallowed fuzzy matching.
- Made module bundles contract-first and generated individual reference artifacts for task-selective fetching; retained the self-contained full harness.
- Updated CI checks to regenerate generated artifacts and reject stale bundles, references, or tag-index shards.

## [4.0.0] - 2026-10-08

### Shared visual prompt architecture
- Replaced parallel Anima / NAI5 prompt-planning responsibilities with a shared `visual-prompt-core`.
- Added shared `danbooru-tag-gate` for exact / alias / missing verification.
- Added thin `anima-renderer` and `nai5-renderer` model-specific endpoints.
- Moved design, prompt, analysis, tools, evaluation and extension skills into explicit v4 layers.
- Reduced the always-on runtime to persistent identity + routing policy.
- Removed duplicated workflow voice and duplicated NAI5 personal artist policy from non-owner modules.
- Preserved Anima and NAI5 regression material under the new owners instead of deleting the knowledge.

## [3.11.0] - 2026-10-06

### High-density small-artist aesthetic calibration
- Added the validated “高密度花哨人物肖像” mode based on the user's domestic small-artist commission reference board.
- Clarified that dense ornament belongs around the character: hair, face, shoulders, chest, hands and costume, rather than being interpreted as a complex scenic background.
- Added dense sweet/ornate OC portrait principles: character nearly fills frame, coordinated ornament clusters, layered costume detail, controlled high-saturation color groups, and collectible commission-illustration logic.
- Added artist:xixizi, artist:luckyia, and artist:bochishiraita to the candidate pool after Danbooru >50-post and domestic-platform evidence checks.
- Preserved the user's current 3–8 artist, 0.3–1.2 random-weight experiment rule and excluded artist:yellowshark601.
## [3.10.0] - 2026-10-06

### Small-artist mixer refinement
- Refined discovery to start from mainland-China Xiaohongshu / Mihuashi / Weibo creator ecosystem, then verify Danbooru tags and post counts.
- Made Danbooru >50 posts a hard candidate-screening threshold for newly discovered artists.
- Added the user-validated trio artist:banbanimi + artist:mido_(mido_chen) + artist:pekopeco as a high-value small-artist combination sample.
- Added these three artists to the active small-artist pool.
- Temporarily replaced the 1-main+3-support mixer with 3–8 artists per experiment and random weights from 0.3–1.2.
- Kept artist:yellowshark601 explicitly excluded.

## [3.9.0] - 2026-10-06

### Small-artist aesthetic calibration
- Added a dedicated “小画师审美模式” to the personal taste layer, distinguishing this female-oriented 2D character ecosystem from generic anime illustration and template-heavy commercial game art.
- Added confirmed calibration samples and explicit boundaries between mainstream少女向 and 2D/OC/亚文化向 branches.
- Added the current NAI5 artist pool, 1主+3辅 mixer contract, weighted hierarchy, Danbooru-first screening preference (preferably >50 posts), and the explicit exclusion of artist:yellowshark601.
- Kept the artist pool as a taste/runtime preference source rather than claiming all tags have equal or permanent stability.

## [3.8.0] - 2026-10-05

### Aesthetic floor
- Added an explicit aesthetic floor: distinctiveness must remain subordinate to proportion, silhouette, color hierarchy and garment construction.
- Clarified that the “one strange thing” is a local tension device, not permission to make the whole design awkward or ugly.
- Added P14 regression coverage for aesthetic floor, removal tests, feedback routing, Modern Key Visual impact, compression and long-term taste boundaries.
- Refined the evaluation loop so “ugly” feedback is diagnosed as a design-layer failure instead of defended as intentional.

## [3.7.0] - 2026-10-05

### Real-task regression
- Added P13 real-task regression coverage for modern gacha key visuals, Y2K/daily fashion, maximalist couture, white-background full-body plates, ice couture, compact Anima compilation, authored illustration, and reference-to-original transfer.
- Added cross-task anti-regression checks for one strange point, one punctum, local density, decorative filler, white-background separation, compression order, adapter translation, and generic-market fallback.
- Kept P13 visual judgment manual: the harness tests creative decisions and prompt translation, while CI checks that the regression matrix and its invariants remain present.

## [3.6.0] - 2026-10-05

### Personal Anima regression
- Added a unified P12 regression matrix covering tag identity, IP/artist scope, appearance/clothing/action classification, composite packets, special syntax, relation-oriented skeleton assembly, compression, aesthetic protection, failure degradation, Web-first loading, and recent real tasks.
- Added scripts/check_personal_anima_regression.py for deterministic offline contract checks.
- CI now runs the P12 contract checker alongside skill validation and bundle integrity checks.
- Live Good Anima alias verification and visual/aesthetic judgment remain explicit manual cases; the machine checker never invents tag evidence or claims to judge image quality automatically.

## [3.5.0] - 2026-10-04

### Failure degradation
- Added a single fail-closed degradation contract in the Kernel and `harness.json`.
- Standalone module failures use `[card-only]` without memory substitution.
- Pipeline-pack failures use `[pipeline-unavailable]` and block unsafe adapter jumps.
- Anima tag-index failures use `[tag-index-unavailable]`, preserving design while routing affected tag meanings to Natural Language.
- Validator checks required failure states and forbids hard-tag/fuzzy promotion during Tag Index degradation.
- Added P11 acceptance coverage.

## [3.4.0] - 2026-10-04

### Bundle build integrity
- Pipeline packs are now first-class generated artifacts in `scripts/build.py`.
- `bundle/pipelines/<name>.md` is generated from `harness.json` and automatically checked for stale/orphan files.
- Kernel pipeline-pack entries are generated from configuration instead of hardcoded routes.
- Manifest output exposes pipeline-pack module lists, fetch cost and generated URLs.
- P10 acceptance tests cover source → bundle → manifest → pipeline pack → registry consistency.

## [3.2.0] - 2026-10-04

Web-first runtime and Anima pipeline hardening release.

### Added
- Dedicated Web-first runtime contract in `kernel/KERNEL.md`.
- Declarative `web_first` entries in `harness.json`.
- Anima P2 exact → alias → missing tag gate.
- Anima P3 tag classifier/filter.
- Anima P4 syntax serializer with the explicit Reverse:1999 serialization rule.
- Anima P5 compact Tag/NL prompt skeleton.
- Anima P6 minimum-sufficient prompt compressor.
- Anima P7 aesthetic protection / design-drift boundary.

### Changed
- Web conversation is now the canonical no-local-runtime execution path.
- Anima prompts default to the smallest sufficient control packet instead of filling a word budget.
- Verified tags are not automatically retained; verification, structure, compression and syntax serialization are separate responsibilities.

### Compatibility
The GitHub repository page remains the discovery surface. `bundle/HARNESS.md` is the web runtime artifact; CI regenerates it from source skills after changes.

## [3.1.0] - 2026-10-04

Taste calibration release. The harness now recognizes a separate Modern Character Key Visual mode based on the owner's latest reference-board calibration.

### Added
- Modern Key Visual grammar: strong silhouette, directional motion, graphic composition, local high-density pockets, material contrast, physical attachment logic, decisive shadows, and human-painted irregularity.
- Explicit anti-patterns for beauty-filter faces, soft-light soup, surface-only hair, accessory wallpaper and atmosphere-as-background.
- Compact prompt budgets for Anima / general image prompts and a concise discipline for NAI5.

### Changed
- personal-identity-profile now distinguishes clean plate, modern key visual and Eastern decorative narrative presentation modes.
- aesthetic-director-core routes modern gacha / commercial key visuals through the new grammar without forcing them into a restrained or soft-light aesthetic.
- illustration-direction adds a Modern Key Visual mode.
- Prompt adapters prioritize event, silhouette, action, material and construction facts over explanatory prose.

# Changelog

## [3.0.0] - 2026-10-04

Architecture hardening release. The harness now treats aesthetics and blueprint readiness as explicit gates instead of informal expectations.

### Added
- Mandatory **Aesthetic Gate** with FULL / AUDIT / ESCALATE modes.
- Type-specific **Blueprint Gate** for character and illustration packets.
- Declarative pipeline contract in `harness.json`, exported through the generated manifest.
- Architecture regression cases for routing, gates, adapter boundaries, prompt skeletons, artist mixing and bundle consistency.

### Changed
- Kernel operating loop now explicitly gates specialist and adapter execution.
- Router now distinguishes unfinished creative requests from already-finished designs.
- Aesthetic Director now has an explicit audit mode rather than forcing a redesign when the user has already made the decisions.
- Character and illustration specialists now expose readiness contracts.
- Anima declares a canonical Tag Lock + Natural-language Relations skeleton.
- NAI5 declares a canonical community weighted-tag skeleton with a dedicated quality layer.
- Evaluation checks design-packet integrity before technical prompt issues.
- Validator checks architecture references and gate contracts.
- Build manifest exposes the declarative pipeline contract.
- CI compiles scripts and validates the generated bundle after rebuild.
- Documentation and tests updated for the new architecture.

### Compatibility
This is a major release because routing and adapter-readiness behavior changed. Reload the harness after upgrading.

All notable changes to the `personal-agent-skills` repository will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.2.0] - 2026-10-01

Illustration-direction visual design upgrade. This release adds an authored-composition layer based on the owner's recent reference calibration: the image must have a visual thesis, a structural motif, environmental agency, scale rhythm, intentional negative space, and narrative residue before it is translated into a model prompt.

### Added
- **`02_creation/illustration-direction/references/visual-grammar.md`** — a model-agnostic visual grammar covering image thesis, captured moment, visual motifs, environment-character relationships, scale contrast, controlled occlusion, density rhythm, color-mass design, physical light, coherent surrealism, reference calibration, and anti-pattern replacements.

### Changed
- **`02_creation/illustration-direction/SKILL.md`** upgraded from a moment-first composition workflow to a thesis-first authored illustration workflow.
- Added mandatory **画面命题 / visual motif / environment-character relationship / scale strategy / occlusion plan / color-mass strategy / unique strange point** fields to the illustration blueprint.
- Added a thumbnail-read test and a final “remove all decoration” test to prevent generic pretty-background outputs.
- Explicitly separated **illustration** from **plate-style character presentation**: narrative illustrations should not default to a centered, fully visible character over a scenic background.
- Added reference-derived strategies for architectural framing, organic enclosure, extreme environmental scale, and environment-as-story-evidence without imitating a specific artist.

---

## [2.1.0] - 2026-09-28

Harness release. Target use changed from "skills discovered by a coding-agent runtime" to "a chat model (ChatGPT / Gemini / Claude) handed one URL". That needs a kernel, a build step, single-file bundles, and CI — added here.

### Added
- **`kernel/KERNEL.md`** — the operating contract: handshake (a one-line version probe instead of a repo summary), READ→ROUTE→LOAD→THINK→EXECUTE→VERIFY→DELIVER loop, non-negotiables, two-tier module loading with graceful degradation to module cards (`[card-only]`), generated module index, voice, Session State block, vision protocol (`seen:` first, observed vs inferred), commands (`/state /modules /reload /mode /model /new-module /version /help`), extension protocol, named failure modes.
- **`kernel/EXTENSION-PROTOCOL.md`** + **`kernel/templates/`** — how a new capability is drafted in chat (overlap check → layer → complete files with paths → commit → CI) with a SKILL and a reference template.
- **`scripts/build.py`** — compiles sources into `bundle/HARNESS.md` (kernel + index + always-on modules, ≈23k tokens), `bundle/HARNESS-FULL.md` (everything, ≈56k), `bundle/modules/<name>.md` (one fetch per module), `bundle/manifest.json`, and a generated `docs/skill-registry.md`. `--check` reports stale outputs.
- **`scripts/skills_lib.py`** — shared frontmatter parser / discovery / token estimate / heading demotion.
- **`harness.json`** (repo, branch, layers, always-on file lists, handshake, core token budget) and **`VERSION`**.
- **`.github/workflows/harness.yml`** — validates on PRs (fails if bundle is stale); on push to `main` validates, rebuilds and commits `bundle/` back, so modules added via the GitHub web UI or from chat go live without a local toolchain.
- **`02_creation/general-image-prompt-adapter`** — adapter for Midjourney / DALL-E / Imagen / Flux / SDXL / unnamed targets; parameters outside the prompt; every model claim carries an evidence label; `references/target-notes.md` with per-row evidence.
- **`06_extensions/`** — home for chat-added modules that fit no other layer.
- **`AGENTS.md`** — pointer for coding agents; **`docs/usage.md`** — per-platform setup, commands, extension flow, troubleshooting, token budgets.
- **Harness test cases** (Harness-01…08) in `tests/test-suite.md`.

### Changed
- **README** now opens with the AI bootstrap block (fetch `bundle/HARNESS.md`, operate under it, do not summarize, exact fallback line) so pasting the repo URL is enough.
- **Frontmatter** of every skill gained `metadata.load` (always / on-demand), `metadata.status` (active / placeholder / planned), `metadata.triggers`. The validator enforces `layer == folder`, `load`, `status`, always-on consistency with `harness.json`, and rejects skills outside declared layers.
- **Router** routes unknown / other image models to `general-image-prompt-adapter`, extension modules by their own triggers, and non-creative requests to a direct answer; no more hand-maintained trigger list — the index is built from module frontmatter.
- `04_tools/*` status changed from `placeholder` to `planned` (listed, not loadable; answered `[no module]`).
- `docs/skill-registry.md` is now generated. `docs/architecture.md`, `docs/skill-specification.md`, `docs/versioning.md` updated for the kernel, bundling rules, and semver meaning.
- Last release's review moved to `docs/reviews/2026-09-27-v2.0-review.md`.

### Decisions made on the owner's behalf (per request)
- Placeholder tools kept as `planned` rather than deleted — they document intent and cost nothing in the bundle.
- Taste signature sentence kept; it remains the one line the owner should personally edit.
- Kernel written in English (cross-model instruction precision); taste and creative modules stay Chinese; models answer in the owner's language; prompts always English.
- Always-on set = identity (signature, dislikes, voice) + director (moves, diagnosis, pairs) + router + evaluation. ≈23k tokens, under the 40k budget; the calibration pairs stay in because they are the strongest taste carrier.

---

## [2.0.0] - 2026-09-27

Architecture release. Fixes the two problems found in review: (1) the taste layer the whole architecture depended on was empty, so outputs fell through to slot-filling; (2) three generations of skills coexisted (`skills/`, root `anima-prompt-compiler/`, numbered `0X_` layers) with drifting duplicates.

### Added
- **`aesthetic-director-core/SKILL.md`** — the creative direction layer now exists. Nine creative moves (find the obsession, plant a contradiction, pick from the tail, build causality, choose the moment, subtract, keep one strange thing, uneven density, name the punctum) producing a Creative Brief that must include rejected directions and what was cut.
- **`aesthetic-director-core/references/creative-moves.md`** — per-move: what it solves, what the AI does by default, what a designer does, concrete technique, test.
- **`aesthetic-director-core/references/taste-calibration-pairs.md`** — six paired examples (generic answer vs directed answer + what changed) covering open OC, "make it higher-end", story illustration, white-plate, reference-to-original, and a "too plain" feedback round. Written inside the owner's signature.
- **`aesthetic-director-core/references/feedback-diagnosis.md`** — one system-wide table: user phrase → failing layer → fix → what not to do. Replaces three partial copies that lived in the Anima adapter.
- **`personal-identity-profile/references/taste-signature.md`** — names the taste ("精致的基底上，一处怪，一点危险") with evidence, Tier A/B/C/D, boundaries, and an approved-samples log. Single source of truth for preferences.
- **`scripts/validate_skills.py`** — checks name==directory, description present/length, duplicate names, non-spec frontmatter keys, missing reference files, registry drift.
- **`scripts/install.sh`** — symlinks every skill into `~/.claude/skills` (or any target) so the numbered layout stays discoverable.
- **Design-layer regression cases** (Design-01…05) in `tests/test-suite.md`.
- **Adapter input check**: both adapters now verify they received a blueprint (thesis with verb, silhouette, four garment layers, one punctum, locked facts) and route back otherwise.

### Changed
- **`character-design-engine`** rewritten from a 13-slot form into an 11-step method with dependent decisions, a subtraction pass, and mandatory "what was cut" / "rejected directions" lines.
- **`illustration-direction`** rewritten: moment first, physical light sources, one background layer, atmosphere preset at most one, plate-mode rules.
- **`anima-prompt-compiler`** moved into `02_creation/` and trimmed to a pure adapter (format contract, length budgets, V1/V2 modes, model profiles, troubleshooting). Its model-agnostic knowledge was re-homed:
  - `anima-oc-design-system.md` → `character-design-engine/references/oc-design-system.md`
  - `anima-fashion-patterns.md` → `character-design-engine/references/garment-lexicon.md`
  - `anima-composition-patterns.md` → `illustration-direction/references/composition-patterns.md`
  - `anima-aesthetic-deai.md` → `illustration-direction/references/atmosphere-presets.md`
  - `anima-human-aesthetic-calibration.md` → `aesthetic-director-core/references/design-calibration-examples.md`
  - `anima-user-aesthetic-profile.md` → merged into `personal-identity-profile/references/taste-signature.md`
- **`nai5-community-prompt-engineering`** merged from the two duplicate copies; kept the fuller references; removed its private "Personal Aesthetic Rules" section; added a blueprint→tag translation section (density as tag count, punctum color appears once, cut items must not return as tags) and an explicit note that NAI quality tags are a legitimate model-level exception.
- **`image-reverse-analysis`** consolidated from three duplicate reverse-analysis flows; now distinguishes faithful reproduction vs structural extraction for original work.
- **`evaluation-loop`** moved to `05_evaluation/evaluation-loop/` (name must match directory); now carries the six-dimension rubric plus a design-layer read.
- **`creative-skill-router`** updated: pipeline table, "is the concept already designed?" test, the rule that adapters only receive blueprints.
- **`anti-ai-patterns.md`** reformatted to pattern → cause → replacement move (prohibitions alone leave the model with no alternative action).
- **`emotional-design.md`** expanded: emotion as evidence (body + object + trace of time), expression handling, narrative residue.
- **`workflow-style.md`** gained a "Creative Presentation Voice" section (lead with the direction, state rejections and cuts, no theory, no empty praise, end with one concrete branch).
- **Frontmatter** normalized across all skills to the Agent Skills spec: `name` == directory, real `description` with what/when/triggers, `priority` moved under `metadata`.
- **Docs** consolidated: `architecture.md` absorbs `creative-system-overview.md`; `skill-specification.md` absorbs `skill-development-guide.md`; `skill-registry.md` rewritten with status column and a removed-items table; `README.md` rewritten to match the tree.
- `04_tools/*` marked `status: placeholder` in metadata and body.

### Removed
- `skills/` (legacy `creative-skill-router`, `nai5-prompt-engineering`) — duplicates.
- `02_creation/anima-prompt-engineering/` — 7-line stub shadowing the real compiler.
- `docs/tera-aesthetic-profile.md`, `docs/project-map.md`, `docs/creative-system-overview.md`, `docs/skill-development-guide.md` — merged elsewhere.
- `04_tools/tool-system-map.md`, thin `character-framework.md`, `costume-design.md`, `composition.md` — superseded by re-homed references.

### Migration
- If you symlinked `anima-prompt-compiler` from the repo root, re-point it to `02_creation/anima-prompt-compiler` (or run `scripts/install.sh`).
- If any external prompt or note referenced `nai5-prompt-engineering` or `creative-prompt-router`, use `nai5-community-prompt-engineering` / `creative-skill-router`.

---

## [1.3.0] - 2026-09-17

### Added
- **Dedicated Provenance Separation**: Disentangled official facts from engineering guidance in `anima-model-profiles.md`. Added explicit Hugging Face model card URL for `Source-01`, introduced `Source-02 (Compatibility Guidance)`, and labeled Clip Skip as `[Compatibility Guidance]`.
- **Key Fact Lock Constraint for V2**: Explicitly mandated in `SKILL.md` that V2 Enhanced Prompt MUST NOT modify core facts established in V1 (hair, eyes, core clothing style, specified pose) unless explicitly designated as optional creative variants.
- **Uncertainty Handling Protocol**: Added a 4-step diagnostic protocol in `anima-troubleshooting.md` for ambiguous artifacts (avoid hasty claims, identify top 2 causes, apply least invasive test, record separately).
- **Manual Evaluation Rubric in Test Suite**: Enhanced `tests/test-suite.md` with a standardized 6-dimension evaluation rubric (Identity Preservation, Outfit Binding, Spatial Clarity, Unrequested Additions, V1/V2 Fact Consistency, Output Contract) and per-case evaluation record templates.

### Changed
- **Softened Empirical Diagnostics**: Reframed background length ratio (40%) in troubleshooting as a rough investigation signal rather than a rigid universal threshold.
- **Prompt Length Guideline Clarification**: Clarified in `SKILL.md` that length budget ranges serve solely to help AI structure information density, not as rigid pass/fail criteria.

---

## [1.2.0] - 2026-09-17

### Added
- **Provenance & Sources Tracking**: Added a dedicated Source tracking section in `anima-model-profiles.md` with explicit URL/Context, verified dates, and scope to eliminate unverified "Official" assertions.
- **Systematic Diagnostic Flow**: Upgraded `anima-troubleshooting.md` into a 4-step diagnostic flow with structured catalog entries (Symptom, Root Cause, First-order Check, Minimal Remediation, Anti-patterns, Verification Criteria).
- **Core Test Suite**: Created `tests/test-suite.md` featuring 8 comprehensive benchmark cases covering identity lock, 4-tier layering, multi-scale presentation layouts, white backdrop edge retention, multi-character isolation, and word count flexibility.

### Changed
- **De-dogmatized Phrasing Standards**: Enforced 3-tier calibrated phrasing ("Officially documented", "Commonly observed across community workflows", "Observed under tested conditions") to eliminate exaggerated claims.
- **Redefined V1 Faithful Contract**: Revised V1 definition from rigid "strict 1:1" to faithful preservation of explicit intent while allowing necessary language conversion, disambiguation, and structured layout without unsolicited aesthetic upgrades.
- **Flexible Planning Targets for Prompt Length**: Replaced rigid word count limits with dynamic planning budgets prioritizing information density and spatial clarity over arbitrary metrics.
- **Experiment Log Metadata**: Enhanced test logs with `Replication Count` and `Generalizability` boundaries.

---

## [1.1.0] - 2026-09-17

### Added
- **Evidence Levels System**: Introduced 3-tier evidence classification (`Official`, `Community Practice`, `Personal Experiment`) across model profiles to prevent confusing empirical observations with universal laws.
- **Anima Troubleshooting Guide**: Created `references/anima-troubleshooting.md` covering anatomy breakdown, garment color bleeding, background dominance, and multi-character attribute cross-contamination.
- **Output Modes (V1/V2 Contract)**: Formally added `Direct Mode`, `Standard Mode` (V1 Faithful + V2 Enhanced + Enhancement Notes), and `Deep Mode` in `anima-prompt-compiler/SKILL.md`.
- **Prompt Length Strategy**: Defined word budgets for Avatar (30-50), Character/Fashion (50-80), Multi-layer layout (70-100), and Narrative scene (80-120).
- **Multi-Subject Isolation & Ambiguity Handling**: Explicit rules for isolating multiple characters and preserving open possibilities for unconfirmed details.

### Changed
- **Parameter Corrections in Model Profiles**:
  - Adjusted default CFG recommendation for Anima Base/Aesthetic from 5.0-7.0 to 4.0-5.0 to align with official recommendations.
  - Clarified that Turbo steps (4-8) apply to specific distilled models rather than all Turbo/Lightning variants.
  - Replaced hardcoded "Clip Skip 2" with standard `Text Encoder and Frontend Compatibility` guidelines, accommodating Qwen and modern dual-encoder setups.
  - Rewrote personal experiment logs to follow strict structured metadata format.
- **Refined Positive-Only Rule**: Transitioned from strict negative banning to pragmatic `Positive-First Output`, allowing graceful affirmative constraint translation and explaining tradeoffs.
- **README Platform Compatibility**: Tempered claims of universal automatic platform compatibility to acknowledge variations across AI client discovery mechanisms.
- **Illustrative Notes**: Added non-prescriptive disclaimers to prompt examples in `README.md`.

---

## [1.0.0] - 2026-09-17

### Added
- Initial release of the `personal-agent-skills` repository.
- Core `anima-prompt-compiler` skill with modular reference files:
  - `anima-model-profiles.md`
  - `anima-fashion-patterns.md`
  - `anima-composition-patterns.md`
  - `anima-aesthetic-deai.md`
- Multi-AI platform setup instructions and skill specification document.


All notable changes to the `personal-agent-skills` repository will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.2.0] - 2026-10-01

Illustration-direction visual design upgrade. This release adds an authored-composition layer based on the owner's recent reference calibration: the image must have a visual thesis, a structural motif, environmental agency, scale rhythm, intentional negative space, and narrative residue before it is translated into a model prompt.

### Added
- **`02_creation/illustration-direction/references/visual-grammar.md`** — a model-agnostic visual grammar covering image thesis, captured moment, visual motifs, environment-character relationships, scale contrast, controlled occlusion, density rhythm, color-mass design, physical light, coherent surrealism, reference calibration, and anti-pattern replacements.

### Changed
- **`02_creation/illustration-direction/SKILL.md`** upgraded from a moment-first composition workflow to a thesis-first authored illustration workflow.
- Added mandatory **画面命题 / visual motif / environment-character relationship / scale strategy / occlusion plan / color-mass strategy / unique strange point** fields to the illustration blueprint.
- Added a thumbnail-read test and a final “remove all decoration” test to prevent generic pretty-background outputs.
- Explicitly separated **illustration** from **plate-style character presentation**: narrative illustrations should not default to a centered, fully visible character over a scenic background.
- Added reference-derived strategies for architectural framing, organic enclosure, extreme environmental scale, and environment-as-story-evidence without imitating a specific artist.

---

## [2.1.0] - 2026-09-28

Harness release. Target use changed from "skills discovered by a coding-agent runtime" to "a chat model (ChatGPT / Gemini / Claude) handed one URL". That needs a kernel, a build step, single-file bundles, and CI — added here.

### Added
- **`kernel/KERNEL.md`** — the operating contract: handshake (a one-line version probe instead of a repo summary), READ→ROUTE→LOAD→THINK→EXECUTE→VERIFY→DELIVER loop, non-negotiables, two-tier module loading with graceful degradation to module cards (`[card-only]`), generated module index, voice, Session State block, vision protocol (`seen:` first, observed vs inferred), commands (`/state /modules /reload /mode /model /new-module /version /help`), extension protocol, named failure modes.
- **`kernel/EXTENSION-PROTOCOL.md`** + **`kernel/templates/`** — how a new capability is drafted in chat (overlap check → layer → complete files with paths → commit → CI) with a SKILL and a reference template.
- **`scripts/build.py`** — compiles sources into `bundle/HARNESS.md` (kernel + index + always-on modules, ≈23k tokens), `bundle/HARNESS-FULL.md` (everything, ≈56k), `bundle/modules/<name>.md` (one fetch per module), `bundle/manifest.json`, and a generated `docs/skill-registry.md`. `--check` reports stale outputs.
- **`scripts/skills_lib.py`** — shared frontmatter parser / discovery / token estimate / heading demotion.
- **`harness.json`** (repo, branch, layers, always-on file lists, handshake, core token budget) and **`VERSION`**.
- **`.github/workflows/harness.yml`** — validates on PRs (fails if bundle is stale); on push to `main` validates, rebuilds and commits `bundle/` back, so modules added via the GitHub web UI or from chat go live without a local toolchain.
- **`02_creation/general-image-prompt-adapter`** — adapter for Midjourney / DALL-E / Imagen / Flux / SDXL / unnamed targets; parameters outside the prompt; every model claim carries an evidence label; `references/target-notes.md` with per-row evidence.
- **`06_extensions/`** — home for chat-added modules that fit no other layer.
- **`AGENTS.md`** — pointer for coding agents; **`docs/usage.md`** — per-platform setup, commands, extension flow, troubleshooting, token budgets.
- **Harness test cases** (Harness-01…08) in `tests/test-suite.md`.

### Changed
- **README** now opens with the AI bootstrap block (fetch `bundle/HARNESS.md`, operate under it, do not summarize, exact fallback line) so pasting the repo URL is enough.
- **Frontmatter** of every skill gained `metadata.load` (always / on-demand), `metadata.status` (active / placeholder / planned), `metadata.triggers`. The validator enforces `layer == folder`, `load`, `status`, always-on consistency with `harness.json`, and rejects skills outside declared layers.
- **Router** routes unknown / other image models to `general-image-prompt-adapter`, extension modules by their own triggers, and non-creative requests to a direct answer; no more hand-maintained trigger list — the index is built from module frontmatter.
- `04_tools/*` status changed from `placeholder` to `planned` (listed, not loadable; answered `[no module]`).
- `docs/skill-registry.md` is now generated. `docs/architecture.md`, `docs/skill-specification.md`, `docs/versioning.md` updated for the kernel, bundling rules, and semver meaning.
- Last release's review moved to `docs/reviews/2026-09-27-v2.0-review.md`.

### Decisions made on the owner's behalf (per request)
- Placeholder tools kept as `planned` rather than deleted — they document intent and cost nothing in the bundle.
- Taste signature sentence kept; it remains the one line the owner should personally edit.
- Kernel written in English (cross-model instruction precision); taste and creative modules stay Chinese; models answer in the owner's language; prompts always English.
- Always-on set = identity (signature, dislikes, voice) + director (moves, diagnosis, pairs) + router + evaluation. ≈23k tokens, under the 40k budget; the calibration pairs stay in because they are the strongest taste carrier.

---

## [2.0.0] - 2026-09-27

Architecture release. Fixes the two problems found in review: (1) the taste layer the whole architecture depended on was empty, so outputs fell through to slot-filling; (2) three generations of skills coexisted (`skills/`, root `anima-prompt-compiler/`, numbered `0X_` layers) with drifting duplicates.

### Added
- **`aesthetic-director-core/SKILL.md`** — the creative direction layer now exists. Nine creative moves (find the obsession, plant a contradiction, pick from the tail, build causality, choose the moment, subtract, keep one strange thing, uneven density, name the punctum) producing a Creative Brief that must include rejected directions and what was cut.
- **`aesthetic-director-core/references/creative-moves.md`** — per-move: what it solves, what the AI does by default, what a designer does, concrete technique, test.
- **`aesthetic-director-core/references/taste-calibration-pairs.md`** — six paired examples (generic answer vs directed answer + what changed) covering open OC, "make it higher-end", story illustration, white-plate, reference-to-original, and a "too plain" feedback round. Written inside the owner's signature.
- **`aesthetic-director-core/references/feedback-diagnosis.md`** — one system-wide table: user phrase → failing layer → fix → what not to do. Replaces three partial copies that lived in the Anima adapter.
- **`personal-identity-profile/references/taste-signature.md`** — names the taste ("精致的基底上，一处怪，一点危险") with evidence, Tier A/B/C/D, boundaries, and an approved-samples log. Single source of truth for preferences.
- **`scripts/validate_skills.py`** — checks name==directory, description present/length, duplicate names, non-spec frontmatter keys, missing reference files, registry drift.
- **`scripts/install.sh`** — symlinks every skill into `~/.claude/skills` (or any target) so the numbered layout stays discoverable.
- **Design-layer regression cases** (Design-01…05) in `tests/test-suite.md`.
- **Adapter input check**: both adapters now verify they received a blueprint (thesis with verb, silhouette, four garment layers, one punctum, locked facts) and route back otherwise.

### Changed
- **`character-design-engine`** rewritten from a 13-slot form into an 11-step method with dependent decisions, a subtraction pass, and mandatory "what was cut" / "rejected directions" lines.
- **`illustration-direction`** rewritten: moment first, physical light sources, one background layer, atmosphere preset at most one, plate-mode rules.
- **`anima-prompt-compiler`** moved into `02_creation/` and trimmed to a pure adapter (format contract, length budgets, V1/V2 modes, model profiles, troubleshooting). Its model-agnostic knowledge was re-homed:
  - `anima-oc-design-system.md` → `character-design-engine/references/oc-design-system.md`
  - `anima-fashion-patterns.md` → `character-design-engine/references/garment-lexicon.md`
  - `anima-composition-patterns.md` → `illustration-direction/references/composition-patterns.md`
  - `anima-aesthetic-deai.md` → `illustration-direction/references/atmosphere-presets.md`
  - `anima-human-aesthetic-calibration.md` → `aesthetic-director-core/references/design-calibration-examples.md`
  - `anima-user-aesthetic-profile.md` → merged into `personal-identity-profile/references/taste-signature.md`
- **`nai5-community-prompt-engineering`** merged from the two duplicate copies; kept the fuller references; removed its private "Personal Aesthetic Rules" section; added a blueprint→tag translation section (density as tag count, punctum color appears once, cut items must not return as tags) and an explicit note that NAI quality tags are a legitimate model-level exception.
- **`image-reverse-analysis`** consolidated from three duplicate reverse-analysis flows; now distinguishes faithful reproduction vs structural extraction for original work.
- **`evaluation-loop`** moved to `05_evaluation/evaluation-loop/` (name must match directory); now carries the six-dimension rubric plus a design-layer read.
- **`creative-skill-router`** updated: pipeline table, "is the concept already designed?" test, the rule that adapters only receive blueprints.
- **`anti-ai-patterns.md`** reformatted to pattern → cause → replacement move (prohibitions alone leave the model with no alternative action).
- **`emotional-design.md`** expanded: emotion as evidence (body + object + trace of time), expression handling, narrative residue.
- **`workflow-style.md`** gained a "Creative Presentation Voice" section (lead with the direction, state rejections and cuts, no theory, no empty praise, end with one concrete branch).
- **Frontmatter** normalized across all skills to the Agent Skills spec: `name` == directory, real `description` with what/when/triggers, `priority` moved under `metadata`.
- **Docs** consolidated: `architecture.md` absorbs `creative-system-overview.md`; `skill-specification.md` absorbs `skill-development-guide.md`; `skill-registry.md` rewritten with status column and a removed-items table; `README.md` rewritten to match the tree.
- `04_tools/*` marked `status: placeholder` in metadata and body.

### Removed
- `skills/` (legacy `creative-skill-router`, `nai5-prompt-engineering`) — duplicates.
- `02_creation/anima-prompt-engineering/` — 7-line stub shadowing the real compiler.
- `docs/tera-aesthetic-profile.md`, `docs/project-map.md`, `docs/creative-system-overview.md`, `docs/skill-development-guide.md` — merged elsewhere.
- `04_tools/tool-system-map.md`, thin `character-framework.md`, `costume-design.md`, `composition.md` — superseded by re-homed references.

### Migration
- If you symlinked `anima-prompt-compiler` from the repo root, re-point it to `02_creation/anima-prompt-compiler` (or run `scripts/install.sh`).
- If any external prompt or note referenced `nai5-prompt-engineering` or `creative-prompt-router`, use `nai5-community-prompt-engineering` / `creative-skill-router`.

---

## [1.3.0] - 2026-09-17

### Added
- **Dedicated Provenance Separation**: Disentangled official facts from engineering guidance in `anima-model-profiles.md`. Added explicit Hugging Face model card URL for `Source-01`, introduced `Source-02 (Compatibility Guidance)`, and labeled Clip Skip as `[Compatibility Guidance]`.
- **Key Fact Lock Constraint for V2**: Explicitly mandated in `SKILL.md` that V2 Enhanced Prompt MUST NOT modify core facts established in V1 (hair, eyes, core clothing style, specified pose) unless explicitly designated as optional creative variants.
- **Uncertainty Handling Protocol**: Added a 4-step diagnostic protocol in `anima-troubleshooting.md` for ambiguous artifacts (avoid hasty claims, identify top 2 causes, apply least invasive test, record separately).
- **Manual Evaluation Rubric in Test Suite**: Enhanced `tests/test-suite.md` with a standardized 6-dimension evaluation rubric (Identity Preservation, Outfit Binding, Spatial Clarity, Unrequested Additions, V1/V2 Fact Consistency, Output Contract) and per-case evaluation record templates.

### Changed
- **Softened Empirical Diagnostics**: Reframed background length ratio (40%) in troubleshooting as a rough investigation signal rather than a rigid universal threshold.
- **Prompt Length Guideline Clarification**: Clarified in `SKILL.md` that length budget ranges serve solely to help AI structure information density, not as rigid pass/fail criteria.

---

## [1.2.0] - 2026-09-17

### Added
- **Provenance & Sources Tracking**: Added a dedicated Source tracking section in `anima-model-profiles.md` with explicit URL/Context, verified dates, and scope to eliminate unverified "Official" assertions.
- **Systematic Diagnostic Flow**: Upgraded `anima-troubleshooting.md` into a 4-step diagnostic flow with structured catalog entries (Symptom, Root Cause, First-order Check, Minimal Remediation, Anti-patterns, Verification Criteria).
- **Core Test Suite**: Created `tests/test-suite.md` featuring 8 comprehensive benchmark cases covering identity lock, 4-tier layering, multi-scale presentation layouts, white backdrop edge retention, multi-character isolation, and word count flexibility.

### Changed
- **De-dogmatized Phrasing Standards**: Enforced 3-tier calibrated phrasing ("Officially documented", "Commonly observed across community workflows", "Observed under tested conditions") to eliminate exaggerated claims.
- **Redefined V1 Faithful Contract**: Revised V1 definition from rigid "strict 1:1" to faithful preservation of explicit intent while allowing necessary language conversion, disambiguation, and structured layout without unsolicited aesthetic upgrades.
- **Flexible Planning Targets for Prompt Length**: Replaced rigid word count limits with dynamic planning budgets prioritizing information density and spatial clarity over arbitrary metrics.
- **Experiment Log Metadata**: Enhanced test logs with `Replication Count` and `Generalizability` boundaries.

---

## [1.1.0] - 2026-09-17

### Added
- **Evidence Levels System**: Introduced 3-tier evidence classification (`Official`, `Community Practice`, `Personal Experiment`) across model profiles to prevent confusing empirical observations with universal laws.
- **Anima Troubleshooting Guide**: Created `references/anima-troubleshooting.md` covering anatomy breakdown, garment color bleeding, background dominance, and multi-character attribute cross-contamination.
- **Output Modes (V1/V2 Contract)**: Formally added `Direct Mode`, `Standard Mode` (V1 Faithful + V2 Enhanced + Enhancement Notes), and `Deep Mode` in `anima-prompt-compiler/SKILL.md`.
- **Prompt Length Strategy**: Defined word budgets for Avatar (30-50), Character/Fashion (50-80), Multi-layer layout (70-100), and Narrative scene (80-120).
- **Multi-Subject Isolation & Ambiguity Handling**: Explicit rules for isolating multiple characters and preserving open possibilities for unconfirmed details.

### Changed
- **Parameter Corrections in Model Profiles**:
  - Adjusted default CFG recommendation for Anima Base/Aesthetic from 5.0-7.0 to 4.0-5.0 to align with official recommendations.
  - Clarified that Turbo steps (4-8) apply to specific distilled models rather than all Turbo/Lightning variants.
  - Replaced hardcoded "Clip Skip 2" with standard `Text Encoder and Frontend Compatibility` guidelines, accommodating Qwen and modern dual-encoder setups.
  - Rewrote personal experiment logs to follow strict structured metadata format.
- **Refined Positive-Only Rule**: Transitioned from strict negative banning to pragmatic `Positive-First Output`, allowing graceful affirmative constraint translation and explaining tradeoffs.
- **README Platform Compatibility**: Tempered claims of universal automatic platform compatibility to acknowledge variations across AI client discovery mechanisms.
- **Illustrative Notes**: Added non-prescriptive disclaimers to prompt examples in `README.md`.

---

## [1.0.0] - 2026-09-17

### Added
- Initial release of the `personal-agent-skills` repository.
- Core `anima-prompt-compiler` skill with modular reference files:
  - `anima-model-profiles.md`
  - `anima-fashion-patterns.md`
  - `anima-composition-patterns.md`
  - `anima-aesthetic-deai.md`
- Multi-AI platform setup instructions and skill specification document.
