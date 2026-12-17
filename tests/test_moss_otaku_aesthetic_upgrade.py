"""Regression tests for v7.1.0 MOSS unified otaku aesthetic & web-Gemini upgrade."""
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class MossOtakuAestheticUpgradeTests(unittest.TestCase):
    def test_new_references_exist_linked_and_bundled(self):
        pairs = [
            (
                "00_core/aesthetic-director-core/SKILL.md",
                "references/unified-otaku-aesthetic-atlas.md",
                "bundle/references/aesthetic-director-core/references/unified-otaku-aesthetic-atlas.md",
            ),
            (
                "02_design/character-design-engine/SKILL.md",
                "references/otaku-garment-lexicon.md",
                "bundle/references/character-design-engine/references/otaku-garment-lexicon.md",
            ),
            (
                "03_prompt/moss-image-renderer/SKILL.md",
                "references/otaku-aesthetic-playbook.md",
                "bundle/references/moss-image-renderer/references/otaku-aesthetic-playbook.md",
            ),
        ]
        for skill_rel, ref_rel, bundled_rel in pairs:
            skill_text = (ROOT / skill_rel).read_text(encoding="utf-8")
            self.assertIn(f"`{ref_rel}`", skill_text)
            ref_path = (ROOT / skill_rel).parent / ref_rel
            self.assertTrue(ref_path.is_file(), ref_path)
            bundled_path = ROOT / bundled_rel
            self.assertTrue(bundled_path.is_file(), bundled_path)

    def test_moss_pipeline_contains_five_domains_and_candidate_boundary(self):
        moss_pack = (ROOT / "bundle/pipelines/moss.md").read_text(encoding="utf-8")
        for token in (
            "女画师约稿",
            "二游高完成度立绘",
            "日系亚萌 / 亚文化",
            "阴阳师东方妖异插画",
            "美学摄影感",
            "反干瘪笔录化",
            "[Candidate]",
            "IMAGE-PENDING",
        ):
            self.assertIn(token, moss_pack)

    def test_examples_and_garment_lexicon_cover_requested_aesthetics(self):
        examples = (ROOT / "03_prompt/moss-image-renderer/references/examples.md").read_text(encoding="utf-8")
        for marker in ("E1", "E2", "E3", "E4", "E5", "IMAGE-PENDING"):
            self.assertIn(marker, examples)
        lexicon = (ROOT / "02_design/character-design-engine/references/otaku-garment-lexicon.md").read_text(
            encoding="utf-8"
        )
        for marker in ("furisode", "junihitoe", "jirai-kei", "oversized slouchy knit sleeves"):
            self.assertIn(marker, lexicon)

    def test_server_does_not_truncate_moss_pipeline_at_5500(self):
        server_text = (ROOT / "server.ts").read_text(encoding="utf-8")
        self.assertNotIn("? 3500 : 5500", server_text)
        self.assertIn("28000", server_text)

    def test_v72_graphic_narrative_anatomy_safety_and_style_soul(self):
        atlas = (ROOT / "00_core/aesthetic-director-core/references/unified-otaku-aesthetic-atlas.md").read_text(
            encoding="utf-8"
        )
        for token in ("≥30%–40%", "图形叙事与留白铁律", "反安全平庸", "五槽美学变量轮换表"):
            self.assertIn(token, atlas)

        director_doc = (ROOT / "02_design/illustration-direction/SKILL.md").read_text(encoding="utf-8")
        prompt_core = (ROOT / "03_prompt/visual-prompt-core/SKILL.md").read_text(encoding="utf-8")
        moss_pack = (ROOT / "bundle/pipelines/moss.md").read_text(encoding="utf-8")
        for doc in (director_doc, prompt_core, moss_pack):
            self.assertIn("单一机位解剖", doc)

        self.assertIn("图形叙事与留白铁律", moss_pack)

        analysis_skill = (ROOT / "04_analysis/image-reverse-analysis/SKILL.md").read_text(encoding="utf-8")
        analysis_bundle = (ROOT / "bundle/modules/image-reverse-analysis.md").read_text(encoding="utf-8")
        for doc in (analysis_skill, analysis_bundle):
            self.assertIn("去主体留灵魂 · 进阶 6 维", doc)
            self.assertIn("正负形与色块极性", doc)

    def test_v721_xiaohongshu_oc_scoped_to_small_artist_brain(self):
        small_skill = (ROOT / "02_design/small-artist-brain/SKILL.md").read_text(encoding="utf-8")
        ref_rel = "references/xiaohongshu-oc-couture-grammar.md"
        self.assertIn(f"`{ref_rel}`", small_skill)
        ref_path = ROOT / "02_design/small-artist-brain" / ref_rel
        bundled_path = ROOT / "bundle/references/small-artist-brain" / ref_rel
        self.assertTrue(ref_path.is_file(), ref_path)
        self.assertTrue(bundled_path.is_file(), bundled_path)

        content = ref_path.read_text(encoding="utf-8")
        for token in ("不适用于", "极繁高定约稿插画", "轻手绘淡彩服设立绘", "皮带铁笼", "IMAGE-PENDING"):
            self.assertIn(token, content)

        ledger = (ROOT / "00_core/personal-identity-profile/references/feedback-ledger.md").read_text(
            encoding="utf-8"
        )
        for fid in ("FB-20261217-01", "FB-20261217-02", "FB-20261217-03", "FB-20261217-04"):
            self.assertIn(fid, ledger)

    def test_v74_xiaohongshu_female_aesthetic_five_gate_self_critique(self):
        grammar = (
            ROOT / "02_design/small-artist-brain/references/xiaohongshu-oc-couture-grammar.md"
        ).read_text(encoding="utf-8")
        for token in (
            "5 条底层公理",
            "减法雕塑高定",
            "5 关自我评价门",
            "Gate 1",
            "Gate 5",
            "faceted glass-prism overskirt",
            "porcelain / doll-like / clockwork / gears / crackle / gouache",
        ):
            self.assertIn(token, grammar)

        small_skill = (ROOT / "02_design/small-artist-brain/SKILL.md").read_text(encoding="utf-8")
        self.assertIn("5 关自我评价门", small_skill)

        playbook = (
            ROOT / "bundle/references/moss-image-renderer/references/otaku-aesthetic-playbook.md"
        ).read_text(encoding="utf-8")
        self.assertIn("faceted glass-prism overskirt", playbook)
        self.assertNotIn("dark-navy corset bodice flares into an asymmetrical pleated skirt", playbook)


if __name__ == "__main__":
    unittest.main()
