"""Smoke test: every local file referenced by index.html / manifest must exist."""
import json, re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text()
refs = re.findall(r'(?:src|href)="([^"]+)"', html)
refs += [i["src"] for i in json.loads((root / "manifest.webmanifest").read_text())["icons"]]

missing = [r for r in refs if not r.startswith(("#", "http", "tel:", "mailto:")) and not (root / r).exists()]
assert not missing, f"missing files: {missing}"
for needle in ("id=\"booking-form\"", "id=\"estimate\"", "assets/css/style.css", "assets/js/main.js"):
    assert needle in html, f"index.html missing {needle}"
print(f"ok: {len(refs)} references, all present")
