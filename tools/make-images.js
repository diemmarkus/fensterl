// Draws the app icons and the link preview from icon.svg and icon-maskable.svg with Playwright:
//   node tools/make-images.js
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM }), p = await b.newPage();
  const sized = (svg, s) => svg.replace("<svg ", `<svg width="${s}" height="${s}" style="display:block" `);
  const shot = async (file, s, svg) => {
    await p.setViewportSize({ width: s, height: s });
    await p.setContent(`<body style="margin:0">${sized(svg, s)}`);
    await p.screenshot({ path: path.join(ROOT, file), omitBackground: true });
  };
  for (const [f, s] of [["icon-192.png", 192], ["icon-512.png", 512], ["favicon-32.png", 32]]) await shot(f, s, read("icon.svg"));
  for (const [f, s] of [["icon-maskable-192.png", 192], ["icon-maskable-512.png", 512], ["apple-touch-icon.png", 180]]) await shot(f, s, read("icon-maskable.svg"));
  const { scene } = await import(path.join(ROOT, "scenes.js"));
  const font = fs.readFileSync(path.join(ROOT, "fonts/young-serif.woff2")).toString("base64");
  await p.setViewportSize({ width: 1200, height: 630 });
  await p.setContent(`<style>@font-face{font-family:Y;src:url(data:font/woff2;base64,${font})}${read("style.css").replace(/@font-face[^}]*}/g, "")}
    body{background:var(--wall);width:1200px;height:630px;display:grid;grid-template-columns:600px 1fr;gap:90px;align-items:center;padding:0 80px}
    .t{font:400 104px/1 Y;color:#17233f}.s{font:400 42px/1.35 Y;color:#17233f;margin-top:22px}.frame{width:300px;border-width:10px;perspective:1100px}.shut{transition:none}</style>
    <div><div class="t">Fensterl</div><div class="s">One window a month<br>Jeden Monat ein Fenster</div></div>
    <div class="is-open"><span class="frame"><span class="pic">${scene("2027-05")}</span><span class="shut l"></span><span class="shut r"></span></span></div>`);
  await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(ROOT, "og-image.png") });
  await b.close(); console.log("images written");
})();
