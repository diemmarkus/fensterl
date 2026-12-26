// The service worker: notifications, and its half of "share into Fensterl": posts a form as Android does. Needs no emulators:
//   NODE_PATH=... CHROMIUM=... node tools/test/share.js
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../.."), TYPES = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", webmanifest: "application/manifest+json" };
const srv = http.createServer((q, r) => {
  const f = path.join(ROOT, new URL(q.url, "http://x").pathname.replace(/^\/calendar-\//, "/").replace(/\/$/, "/index.html"));
  if (q.method !== "GET" || !f.startsWith(ROOT) || !fs.existsSync(f)) { r.statusCode = 405; return r.end(); }
  r.setHeader("content-type", TYPES[f.split(".").pop()] || "application/octet-stream"); r.end(fs.readFileSync(f));
}).listen(5998, "127.0.0.1", async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM }), p = await b.newPage();
  await p.goto("http://127.0.0.1:5998/calendar-/"); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller);
  const target = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"))).share_target;
  if (!target.params.files[0].accept.includes("text/plain")) { console.log("FAIL Android would not offer Fensterl for links"); process.exitCode = 1; }
  await p.evaluate(t => {
    const f = Object.assign(document.createElement("form"), { method: t.method, enctype: t.enctype, action: t.action }), d = new DataTransfer();
    d.items.add(new File(["hello"], "Zug \u{1F682}.jpg", { type: "image/jpeg" }));
    for (const k of ["title", "text", "url"]) f.append(Object.assign(document.createElement("input"), { name: t.params[k], value: k + " \u00e4" }));
    const i = Object.assign(document.createElement("input"), { type: "file", name: t.params.files[0].name }); i.files = d.files; f.append(i); document.body.append(f); f.submit();
  }, target);
  await p.waitForURL(/#shared$/);
  const got = await p.evaluate(async () => { const c = await caches.open("fl-shared"); return [await (await c.match("/calendar-/shared/list")).json(), await (await c.match("/calendar-/shared/0")).text()]; });
  const ok = got[0].title === "title ä" && got[0].files[0].name === "Zug \u{1F682}.jpg" && got[0].files[0].type === "image/jpeg" && got[1] === "hello";
  console.log(ok ? "ok   the service worker takes what is shared" : "FAIL share " + JSON.stringify(got)); process.exitCode = ok ? 0 : 1;

  // a notification arrives and is tapped (this Chromium can't show any, so we look at what the worker asks for)
  const sw = p.context().serviceWorkers()[0];
  const seen = await sw.evaluate(async () => {
    let shown; self.registration.showNotification = async (title, o) => { shown = { title, ...o }; };
    self.dispatchEvent(new PushEvent("push", { data: JSON.stringify({ title: "Türchen 5 ist offen", body: "Schau nach.", hash: "imprint", tag: "t" }) })); return shown;
  });
  const good = seen?.title === "Türchen 5 ist offen" && seen.data.hash === "imprint" && (await p.request.get("http://127.0.0.1:5998" + seen.badge)).ok();
  console.log(good ? "ok   a push becomes a notification" : "FAIL notification " + JSON.stringify(seen)); if (!good) process.exitCode = 1;
  await sw.evaluate(() => { const e = new ExtendableEvent("notificationclick"); e.notification = { close() {}, data: { hash: "imprint" } }; self.dispatchEvent(e); });
  const went = await p.waitForURL(/#imprint$/, { timeout: 4000 }).then(() => true, () => false);
  console.log(went ? "ok   tapping it leads to the right page" : "FAIL tapping a notification"); if (!went) process.exitCode = 1;
  await b.close(); srv.close();
});
