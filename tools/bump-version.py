#!/usr/bin/env python3
"""Give every page asset a new ?v= number so browsers fetch fresh copies after a deploy.

Updates style.css, app.js and the local modules (imports in app.js, store.js and push.js + modulepreload
links in index.html) to the same version. Run from the repo root before committing:
    python3 tools/bump-version.py
"""
import re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
index, app, store, push = (root / n for n in ["index.html", "app.js", "store.js", "push.js"])
html, js, st, pu = (f.read_text() for f in [index, app, store, push])
mods = ["store.js", "firebase-config.js", "i18n.js", "scenes.js", "legal.js", "push.js"]

nums = [int(n) for n in re.findall(r"app\.js\?v=(\d+)", html)]
v = max(nums + [0]) + 1

for name in ["style.css", "app.js"] + mods:
    pat = re.escape(name) + r'(\?v=\d+)?"'
    html = re.sub(r'(href|src)="' + pat, lambda m: f'{m.group(1)}="{name}?v={v}"', html)
for name in mods:
    js = re.sub(r'from "\./' + re.escape(name) + r'(\?v=\d+)?"', f'from "./{name}?v={v}"', js)
    st = re.sub(r'from "\./' + re.escape(name) + r'(\?v=\d+)?"', f'from "./{name}?v={v}"', st)
    pu = re.sub(r'from "\./' + re.escape(name) + r'(\?v=\d+)?"', f'from "./{name}?v={v}"', pu)

index.write_text(html)
app.write_text(js)
store.write_text(st)
push.write_text(pu)
print(f"assets now at ?v={v}")
