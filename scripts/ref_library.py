#!/usr/bin/env python3
"""
ref_library.py — Local private character-design reference library manager.

Manages `local_refs/character-design-library/` (git-ignored):
  - `init`          create directory scaffold, README, CARD-TEMPLATE.md, and index.json
  - `rebuild-index` parse YAML frontmatter from `cards/*.md` into `index.json`
  - `list`          filter and print reference cards by domain, gravity, or tag
  - `stats`         summarize library counts and dimension coverage
"""
from __future__ import annotations

import argparse
from collections import Counter
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any


REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_LIB_ROOT = REPO_ROOT / "local_refs" / "character-design-library"

README_TEXT = """# Local Character Design Reference Library (Private / Git-Ignored)

本目录用于存放个人收集的优秀角色设计与服设参考图及其 **8 维设计基因拆解卡**。
`.gitignore` 已完整忽略 `local_refs/`，这里的图片与私有拆解卡**永远不会被提交到公开 GitHub 仓库**。

## 目录结构

- `images/` — 原图文件（建议按卡片 ID 命名，如 `REF-001.jpg`）
- `cards/` — 每张原图对应的 8 维基因拆解 Markdown 卡（`REF-001.md`）
- `index.json` — 由 `python scripts/ref_library.py rebuild-index` 自动生成的结构化索引
- `CARD-TEMPLATE.md` — 新建基因卡标准模板

## 常用命令

```bash
python scripts/ref_library.py rebuild-index
python scripts/ref_library.py list --domain xiaohongshu-oc
python scripts/ref_library.py stats
```
"""

CARD_TEMPLATE_TEXT = """---
id: REF-001
title: 示例参考名（不写画师隐私）
domain: xiaohongshu-oc  # xiaohongshu-oc | gacha-kv | onmyoji | subculture | aesthetic-photo
branch: hand-drawn-watercolor  # maximalist-couture | hand-drawn-watercolor | suspended-silhouette | graphic-narrative
silhouette_gravity: middle-heavy-chunky-boots  # top-suspended | middle-heavy-chunky-boots | crouched-wrap | cutout-frame | balanced
palette:
  - pure-white
  - charcoal-black
  - mist-lavender
  - fresh-leaf-green-3pct
medium: sketchy-grey-ink + airy-watercolor-wash
hook: 复古日常小物 × 植物共生 × 植物长成腰胯大廓形
image_file: images/REF-001.jpg
rating: 9
tags:
  - hand-drawn
  - designer-set
  - cold-palette
added_at: 2026-12-17
---

# REF-001 · 设计基因拆解卡

## 1. 抽骨核心与跨维反差（Concept & Gap Hook）
- 

## 2. 廓形原型、重心分布与内部负形切割（Silhouette & Gravity）
- 

## 3. 大-中-小（BMS）体量与疏密地图（BMS & Density）
- Big:
- Medium:
- Small / Focal Pocket:
- Quiet Void:

## 4. 套装 5 部位闭环与 60/30/10 材质配比（Designer Set & Materials）
- 5 部位呼应：
- 60% 基底 / 30% 结构 / 10% 点睛：

## 5. 3 级明度分组与 60-30-10 色卡（Value Grouping & Palette）
- 

## 6. 画风媒介与笔触签名（Medium & Brushwork）
- 

## 7. 视线路径与情绪神态（Visual Flow & Appeal）
- 

## 8. 可迁移底层规律 & 不可复制红线
- **可迁移机制**：
- **不可复制元素**：
"""


def _strip_inline_comment(value: str) -> str:
    in_single = False
    in_double = False
    for idx, ch in enumerate(value):
        if ch == "'" and not in_double:
            in_single = not in_single
        elif ch == '"' and not in_single:
            in_double = not in_double
        elif ch == "#" and not in_single and not in_double:
            if idx == 0 or value[idx - 1].isspace():
                return value[:idx].rstrip()
    return value.strip()


def _unquote(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and ((value[0] == '"' and value[-1] == '"') or (value[0] == "'" and value[-1] == "'")):
        return value[1:-1]
    return value


def parse_frontmatter(text: str) -> dict[str, Any]:
    """Parse minimal YAML frontmatter (scalars and simple lists) using stdlib only."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}
    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        return {}

    meta: dict[str, Any] = {}
    current_list_key: str | None = None
    for raw in lines[1:end_idx]:
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        stripped = raw.strip()
        if stripped.startswith("- ") and current_list_key is not None:
            item = _unquote(_strip_inline_comment(stripped[2:]))
            if item:
                meta[current_list_key].append(item)
            continue
        if ":" in raw and not raw[0].isspace():
            key, rest = raw.split(":", 1)
            key = key.strip()
            val = _strip_inline_comment(rest)
            if not val:
                meta[key] = []
                current_list_key = key
            else:
                current_list_key = None
                if val.startswith("[") and val.endswith("]"):
                    inner = val[1:-1].strip()
                    meta[key] = [_unquote(x.strip()) for x in inner.split(",") if x.strip()] if inner else []
                else:
                    unquoted = _unquote(val)
                    if unquoted.isdigit():
                        meta[key] = int(unquoted)
                    else:
                        meta[key] = unquoted
    return meta


def init_library(lib_root: Path, force: bool = False) -> dict[str, Any]:
    images_dir = lib_root / "images"
    cards_dir = lib_root / "cards"
    images_dir.mkdir(parents=True, exist_ok=True)
    cards_dir.mkdir(parents=True, exist_ok=True)

    readme_path = lib_root / "README.md"
    if force or not readme_path.exists():
        readme_path.write_text(README_TEXT, encoding="utf-8")

    template_path = lib_root / "CARD-TEMPLATE.md"
    if force or not template_path.exists():
        template_path.write_text(CARD_TEMPLATE_TEXT, encoding="utf-8")

    return rebuild_index(lib_root)


def rebuild_index(lib_root: Path) -> dict[str, Any]:
    cards_dir = lib_root / "cards"
    cards_dir.mkdir(parents=True, exist_ok=True)
    entries: list[dict[str, Any]] = []

    for card_path in sorted(cards_dir.glob("*.md")):
        if card_path.name.upper() in {"README.MD", "CARD-TEMPLATE.MD"}:
            continue
        text = card_path.read_text(encoding="utf-8")
        meta = parse_frontmatter(text)
        card_id = str(meta.get("id") or card_path.stem)
        image_rel = str(meta.get("image_file") or "")
        image_exists = bool(image_rel) and (lib_root / image_rel).is_file()
        entries.append(
            {
                "id": card_id,
                "title": str(meta.get("title") or card_path.stem),
                "domain": str(meta.get("domain") or "unspecified"),
                "branch": str(meta.get("branch") or "unspecified"),
                "silhouette_gravity": str(meta.get("silhouette_gravity") or "unspecified"),
                "palette": meta.get("palette") if isinstance(meta.get("palette"), list) else [],
                "medium": str(meta.get("medium") or ""),
                "hook": str(meta.get("hook") or ""),
                "rating": meta.get("rating", ""),
                "tags": meta.get("tags") if isinstance(meta.get("tags"), list) else [],
                "added_at": str(meta.get("added_at") or ""),
                "card_file": f"cards/{card_path.name}",
                "image_file": image_rel,
                "image_exists": image_exists,
            }
        )

    by_domain = dict(Counter(e["domain"] for e in entries))
    by_gravity = dict(Counter(e["silhouette_gravity"] for e in entries))
    payload = {
        "schema_version": "1.0.0",
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "total": len(entries),
        "by_domain": by_domain,
        "by_gravity": by_gravity,
        "entries": entries,
    }
    index_path = lib_root / "index.json"
    index_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return payload


def load_or_build_index(lib_root: Path) -> dict[str, Any]:
    index_path = lib_root / "index.json"
    if index_path.is_file():
        return json.loads(index_path.read_text(encoding="utf-8"))
    return rebuild_index(lib_root)


def filter_entries(
    payload: dict[str, Any],
    domain: str | None = None,
    gravity: str | None = None,
    tag: str | None = None,
) -> list[dict[str, Any]]:
    results = []
    for entry in payload.get("entries", []):
        if domain and entry.get("domain") != domain:
            continue
        if gravity and entry.get("silhouette_gravity") != gravity:
            continue
        if tag and tag not in (entry.get("tags") or []):
            continue
        results.append(entry)
    return results


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Manage local private character-design reference library.")
    parser.add_argument("--root", type=Path, default=DEFAULT_LIB_ROOT, help="Override library root directory")
    sub = parser.add_subparsers(dest="command", required=True)

    p_init = sub.add_parser("init", help="Initialize local reference library scaffold")
    p_init.add_argument("--force", action="store_true", help="Overwrite template and README")

    sub.add_parser("rebuild-index", help="Rebuild index.json from cards/*.md")

    p_list = sub.add_parser("list", help="List matching reference cards")
    p_list.add_argument("--domain", help="Filter by domain")
    p_list.add_argument("--gravity", help="Filter by silhouette_gravity")
    p_list.add_argument("--tag", help="Filter by tag")

    sub.add_parser("stats", help="Show library summary statistics")

    args = parser.parse_args(argv)
    lib_root: Path = args.root

    if args.command == "init":
        payload = init_library(lib_root, force=args.force)
        print(f"Initialized {lib_root} (total={payload['total']})")
        return 0

    if args.command == "rebuild-index":
        payload = rebuild_index(lib_root)
        print(f"Rebuilt {lib_root / 'index.json'} (total={payload['total']})")
        return 0

    if args.command == "list":
        payload = load_or_build_index(lib_root)
        matches = filter_entries(payload, domain=args.domain, gravity=args.gravity, tag=args.tag)
        if not matches:
            print("No matching reference cards.")
            return 0
        for item in matches:
            print(
                f"{item['id']} | {item['title']} | domain={item['domain']} | "
                f"gravity={item['silhouette_gravity']} | hook={item['hook']}"
            )
        return 0

    if args.command == "stats":
        payload = load_or_build_index(lib_root)
        print(f"Total cards: {payload['total']}")
        print(f"By domain: {json.dumps(payload['by_domain'], ensure_ascii=False)}")
        print(f"By gravity: {json.dumps(payload['by_gravity'], ensure_ascii=False)}")
        return 0

    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
