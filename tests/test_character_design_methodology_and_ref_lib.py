"""Tests for v7.3.0 foundational character design methodology and local reference library."""
from pathlib import Path
import json
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import ref_library  # noqa: E402


class CharacterDesignMethodologyAndRefLibTests(unittest.TestCase):
    def test_methodology_reference_exists_linked_and_bundled(self):
        skill = (ROOT / "02_design/character-design-engine/SKILL.md").read_text(encoding="utf-8")
        ref_rel = "references/foundational-character-design-methodology.md"
        self.assertIn(f"`{ref_rel}`", skill)

        ref_path = ROOT / "02_design/character-design-engine" / ref_rel
        bundled_path = ROOT / "bundle/references/character-design-engine" / ref_rel
        self.assertTrue(ref_path.is_file(), ref_path)
        self.assertTrue(bundled_path.is_file(), bundled_path)

        text = ref_path.read_text(encoding="utf-8")
        for token in (
            "抽“骨”不抽“皮”",
            "跨维反差钩子",
            "极端上重心悬浮型",
            "中蓬下空大靴型",
            "大-中-小（BMS）",
            "5 部位同源闭环",
            "3 级明度分组",
            "scripts/ref_library.py",
        ):
            self.assertIn(token, text)

    def test_gitignore_isolates_local_refs(self):
        gitignore = (ROOT / ".gitignore").read_text(encoding="utf-8")
        self.assertIn("local_refs/", gitignore)

    def test_ref_library_init_rebuild_and_filter_in_tempdir(self):
        with tempfile.TemporaryDirectory() as tmp:
            lib_root = Path(tmp) / "character-design-library"
            payload = ref_library.init_library(lib_root)
            self.assertEqual(payload["total"], 0)
            self.assertTrue((lib_root / "images").is_dir())
            self.assertTrue((lib_root / "cards").is_dir())
            self.assertTrue((lib_root / "CARD-TEMPLATE.md").is_file())

            (lib_root / "images" / "REF-001.jpg").write_bytes(b"stub")
            card = """---
id: REF-001
title: 牵牛花黑电话立绘样本
domain: xiaohongshu-oc
branch: hand-drawn-watercolor
silhouette_gravity: middle-heavy-chunky-boots
palette:
  - pure-white
  - charcoal-black
  - mist-lavender
  - fresh-leaf-green-3pct
medium: sketchy-grey-ink + airy-watercolor-wash
hook: 复古黑电话 × 牵牛花藤蔓 × 花瓣廓形闭环
image_file: images/REF-001.jpg
rating: 9
tags:
  - hand-drawn
  - designer-set
added_at: 2026-12-17
---
# REF-001
"""
            (lib_root / "cards" / "REF-001.md").write_text(card, encoding="utf-8")
            rebuilt = ref_library.rebuild_index(lib_root)
            self.assertEqual(rebuilt["total"], 1)
            self.assertEqual(rebuilt["by_domain"]["xiaohongshu-oc"], 1)
            self.assertTrue(rebuilt["entries"][0]["image_exists"])

            saved = json.loads((lib_root / "index.json").read_text(encoding="utf-8"))
            self.assertEqual(len(saved["entries"]), 1)

            matches = ref_library.filter_entries(
                saved, domain="xiaohongshu-oc", gravity="middle-heavy-chunky-boots", tag="hand-drawn"
            )
            self.assertEqual(len(matches), 1)
            self.assertEqual(matches[0]["id"], "REF-001")
            self.assertEqual(ref_library.filter_entries(saved, domain="onmyoji"), [])


if __name__ == "__main__":
    unittest.main()
