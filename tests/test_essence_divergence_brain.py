"""Contract tests for the standalone essence-divergence-brain skill."""
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
MOD = ROOT / "02_design" / "essence-divergence-brain"


class EssenceDivergenceBrainTests(unittest.TestCase):
    def test_standalone_skill_is_on_demand_and_referenced(self):
        s = (MOD / "SKILL.md").read_text(encoding="utf-8")
        self.assertIn("name: essence-divergence-brain", s)
        self.assertIn('layer: "02_design"', s)
        self.assertIn('load: "on-demand"', s)
        for ref in (
            "references/invisible-imitation-methodology.md",
            "references/oc-and-illustration-transfer.md",
        ):
            self.assertIn(f"`{ref}`", s)
            self.assertTrue((MOD / ref).is_file(), ref)
            bundled_ref = ROOT / "bundle/references/essence-divergence-brain" / ref
            self.assertTrue(bundled_ref.is_file(), bundled_ref)
        self.assertTrue((ROOT / "bundle/modules/essence-divergence-brain.md").is_file())

    def test_two_step_methodology_and_boundaries(self):
        skill_text = (MOD / "SKILL.md").read_text(encoding="utf-8")
        for token in (
            "四轴排除法",
            "形式→感受升维",
            "核心本质",
            "四阶跨形式缝合",
            "Essence Divergence Packet",
            "aesthetic-director-core",
            "character-design-engine",
            "illustration-direction",
            "small-artist-brain",
        ):
            self.assertIn(token, skill_text)

        method = (MOD / "references/invisible-imitation-methodology.md").read_text(encoding="utf-8")
        for token in ("色彩抽离", "服装抽离", "场景抽离", "动作与姿态抽离", "绝不停留在形式上面", "公共环境下不拘小节的松弛"):
            self.assertIn(token, method)

        transfer = (MOD / "references/oc-and-illustration-transfer.md").read_text(encoding="utf-8")
        for token in ("5 关自我评价门", "单一机位解剖安全"):
            self.assertIn(token, transfer)

    def test_router_discovers_skill_and_not_always_on(self):
        cfg = json.loads((ROOT / "harness.json").read_text(encoding="utf-8"))
        self.assertNotIn("essence-divergence-brain", cfg["always_on"])

        router = (ROOT / "01_router/creative-skill-router/SKILL.md").read_text(encoding="utf-8")
        quickstart = (ROOT / "01_router/creative-skill-router/references/router-quickstart.md").read_text(
            encoding="utf-8"
        )
        skill_map = (ROOT / "01_router/creative-skill-router/references/skill-map.md").read_text(encoding="utf-8")
        for doc in (router, quickstart, skill_map):
            self.assertIn("essence-divergence-brain", doc)


if __name__ == "__main__":
    unittest.main()
