// Phones for the app tests: Chromium with the real app, talking to the Firebase emulators.
const { chromium } = require("playwright");
const path = require("path"), fs = require("fs");
const ROOT = path.resolve(__dirname, "../.."), OUT = path.join(__dirname, "out");
const SDK = path.dirname(require.resolve("firebase/package.json"));
fs.mkdirSync(OUT, { recursive: true });

module.exports = async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--disable-features=LocalNetworkAccessChecks"] });
  const errs = [];
  async function phone(locale, dark, opt = {}) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale, colorScheme: dark ? "dark" : "light", permissions: ["clipboard-read", "clipboard-write"], hasTouch: true });
    const p = await ctx.newPage();
    p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error" && !/404|400|403/.test(m.text())) errs.push(m.text()); });
    await ctx.route("https://www.gstatic.com/firebasejs/**", r => r.fulfill({ path: path.join(SDK, path.basename(new URL(r.request().url()).pathname)), contentType: "text/javascript" }));
    await ctx.route("http://localhost:5999/**", r => {
      const rel = new URL(r.request().url()).pathname.slice(1) || "index.html";
      if (rel === "helper" && opt.sender) return opt.sender(r);
      if (rel === "helper" && !/place=/.test(r.request().url())) return r.fulfill({ status: 404, body: "" }); // as long as the sender is not there
      if (rel === "helper") return r.fulfill({ json: { name: new URL(r.request().url()).searchParams.get("place").includes("goo.gl") ? "Café Sperl" : "" } });
      if (rel === "sw.js") return r.fulfill({ status: 404, body: "" });
      if (rel === "firebase-config.js") return r.fulfill({ contentType: "text/javascript", body: 'export const firebaseConfig={apiKey:"x",authDomain:"x",projectId:"demo-fensterl"};export const EMULATOR=true;export const SERVICE="http://localhost:5999/helper";' });
      r.fulfill({ path: path.join(ROOT, rel) });
    });
    return p;
  }
  let bad = 0;
  const ok = (name, c) => { console.log((c ? "ok   " : "FAIL ") + name); if (!c) { bad++; process.exitCode = 1; } };
  const shot = async (p, n) => { await p.waitForTimeout(350); return p.screenshot({ path: path.join(OUT, n + ".png") }); };
  const URL0 = "http://localhost:5999/";
  const text = p => p.locator("#app").innerText();
  const done = async () => { ok("no script errors " + errs.join(" | "), !errs.length); await b.close(); console.log(bad ? `${bad} failed` : "all passed"); };
  return { phone, ok, shot, text, done, URL0, OUT };
};
