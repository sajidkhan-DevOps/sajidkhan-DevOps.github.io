"""Fail if index.html points to a local file that is not in the repo."""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")

refs = re.findall(r'(?:href|src)="([^"]+)"', html)
missing = []
for ref in refs:
    if re.match(r"^(https?:|mailto:|tel:|#|data:)", ref):
        continue
    path = ref.split("#")[0].split("?")[0]
    if path and not (root / path).exists():
        missing.append(ref)

ids = set(re.findall(r'id="([^"]+)"', html))
for anchor in re.findall(r'href="#([^"]+)"', html):
    if anchor not in ids:
        missing.append("#" + anchor)

if missing:
    print("Broken local references:", *missing, sep="\n  ")
    sys.exit(1)
print(f"OK: {len(refs)} references checked")
