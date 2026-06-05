#!/usr/bin/env python3
"""Regenerate kubejs/server_scripts/_generated_mod_advancement_strips.js from installed mod JARs."""

from __future__ import annotations

import zipfile
from pathlib import Path

KEEP_NAMESPACES = {"minecraft", "kubejs"}
INSTANCE_ROOT = Path(__file__).resolve().parents[1]
MODS_DIR = INSTANCE_ROOT.parent / "mods"
OUT_FILE = INSTANCE_ROOT / "server_scripts" / "_generated_mod_advancement_strips.js"


def advancement_ids_from_jar(jar_path: Path) -> set[str]:
    ids: set[str] = set()
    with zipfile.ZipFile(jar_path) as jar:
        for name in jar.namelist():
            if not name.startswith("data/") or "/advancement/" not in name or not name.endswith(".json"):
                continue
            parts = name.split("/")
            if len(parts) < 4:
                continue
            namespace = parts[1]
            if namespace in KEEP_NAMESPACES:
                continue
            rel = "/".join(parts[3:])[:-5]
            ids.add(f"{namespace}:{rel}")
    return ids


def main() -> None:
    all_ids: set[str] = set()
    for jar_path in sorted(MODS_DIR.glob("*.jar")):
        try:
            all_ids.update(advancement_ids_from_jar(jar_path))
        except zipfile.BadZipFile:
            print(f"skip bad zip: {jar_path.name}")

    lines = [
        "// Auto-generated — re-run kubejs/scripts/generate_advancement_strips.py after adding/removing mods",
        "const MOD_ADVANCEMENTS_TO_STRIP = [",
    ]
    lines.extend(f'  "{adv_id}",' for adv_id in sorted(all_ids))
    lines.append("]")
    OUT_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote {len(all_ids)} entries to {OUT_FILE}")


if __name__ == "__main__":
    main()
