#!/usr/bin/env python3
"""Inline src/phys.mjs and src/levels.mjs into src/app.html and write index.html."""
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
page = (src / "app.html").read_text(encoding="utf-8")
phys = (src / "phys.mjs").read_text(encoding="utf-8").replace("export ", "")
levels = (src / "levels.mjs").read_text(encoding="utf-8").replace("export ", "")
out = page.replace("/*PHYS*/", phys).replace("/*LEVELS*/", levels)
(root / "index.html").write_text(out, encoding="utf-8")
print(f"index.html written ({len(out) // 1024} KB)")
