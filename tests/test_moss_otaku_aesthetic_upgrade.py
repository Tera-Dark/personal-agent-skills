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


if __name__ == "__main__":
    unittest.main()
