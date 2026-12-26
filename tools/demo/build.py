#!/usr/bin/env python3
"""Builds the click-through demo into demo-dist/: the real app with tools/demo/store.js in place of Firebase."""
import pathlib, re, shutil
root = pathlib.Path(__file__).resolve().parents[2]
out = root / "demo-dist"
shutil.rmtree(out, ignore_errors=True)
(out / "fonts").mkdir(parents=True)
unversion = lambda s: re.sub(r"\?v=\d+", "", s)
for f in ["app.js", "i18n.js", "scenes.js", "legal.js", "push.js"]:
    (out / f).write_text(unversion((root / f).read_text()))
(out / "firebase-config.js").write_text('export const SERVICE = "";\n')
(out / "store.js").write_text((root / "tools/demo/store.js").read_text())
css = """
#demo{background:#23291d;color:#fff;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:center;padding:10px 14px;font-size:14px}
#demo .who2{display:flex;border:1.500px solid #fff;border-radius:10px;overflow:hidden}
#demo button{border:0;background:none;color:#fff;min-height:44px;padding:6px 14px;font-weight:650}
#demo button[aria-pressed=true]{background:#fff;color:#23291d}
#demo select{font:inherit;font-size:16px;min-height:44px;border-radius:10px;border:0;background:#fff;color:#23291d;padding:4px 8px}
"""
(out / "style.css").write_text((root / "style.css").read_text() + css)
for f in (root / "fonts").glob("*.woff2"): shutil.copy(f, out / "fonts")
shutil.copy(root / "icon.svg", out)
html = unversion((root / "index.html").read_text())
html = re.sub(r'<link rel="(modulepreload|preconnect|manifest|apple-touch-icon|icon)"[^>]*>\n', "", html)
html = re.sub(r'<meta property="og:[^>]*>\n|<meta name="twitter[^>]*>\n', "", html)
html = html.replace("<title>Fensterl</title>", '<title>Fensterl demo</title>\n<meta name="claude:search" content="Click-through demo of a surprise calendar app: a rose-tiled Vienna house after Otto Wagner with twelve shuttered windows, one per month, each unlocking on the 1st. Switch between the maker, who fills windows with poems, photos, tickets and plans, and the recipient who opens them, and move the date. Like an advent calendar for a whole year.">')
(out / "index.html").write_text(html)
print("demo in", out)
