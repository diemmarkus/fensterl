// Notifications from the app through the real sender code, with the emulators as its database. Run with tools/test/run.sh.
const http = require("http");
(async () => {
  const { phone, ok, shot, done, URL0 } = await require("./phone.js")();
  const { default: worker, Post } = await import("../sender/worker.js");
  const db = new Map(), storage = { get: async k => structuredClone(db.get(k)), put: async (k, v) => void db.set(k, structuredClone(v)), delete: async k => db.delete(k), list: async ({ prefix }) => new Map([...db].filter(([k]) => k.startsWith(prefix))) };
  const got = {}, box = http.createServer((q, r) => { got[q.url] = (got[q.url] || 0) + 1; q.resume(); r.statusCode = 201; r.end(); }).listen(5997, "127.0.0.1");
  const env = { SITE: "*", PROJECT: "demo-fensterl", FIRESTORE: "http://127.0.0.1:8080", PUSH_HOST: "http://127.0.0.1:5997/" }, post = new Post({ storage }, env);
  env.POST = { idFromName: () => 1, get: () => ({ fetch: (u, o) => post.fetch(new Request(u, o)) }) };
  const sender = async r => { const q = r.request(), a = await worker.fetch(new Request(q.url(), { method: q.method(), body: q.postData() || undefined }), env); r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: await a.text() }); };
  // a phone with the app installed, whose browser subscribes at our own push service
  const installed = async (who, ...a) => { const p = await phone(...a, { sender }); await p.addInitScript(who => {
    const mm = matchMedia.bind(window); window.matchMedia = q => /standalone/.test(q) ? { matches: true, addEventListener() {} } : mm(q); localStorage.setItem("fl-install", "1");
    let allowed = "default"; Object.defineProperty(Notification, "permission", { get: () => allowed }); Notification.requestPermission = async () => allowed = "granted";
    let sub = null; const pushManager = { getSubscription: async () => sub, subscribe: async o => {
      const k = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]), pub = await crypto.subtle.exportKey("raw", k.publicKey), auth = crypto.getRandomValues(new Uint8Array(16)).buffer;
      return sub = { endpoint: "http://127.0.0.1:5997/" + who, options: o, getKey: n => n === "auth" ? auth : pub, unsubscribe: async () => { sub = null; } }; } };
    Object.defineProperty(ServiceWorkerContainer.prototype, "ready", { get: async () => ({ pushManager }) });
  }, who); return p; };

  const m = await installed("maker", "de-AT", false);
  await m.goto(URL0); await m.waitForSelector("#google"); await m.evaluate(() => window.__google("Jonas Berg " + Date.now())); await m.waitForSelector("#fab:not([hidden])");
  await m.waitForTimeout(3000); ok("nobody is asked before there is a calendar", !(await m.locator("#bell").count()));
  await m.click("#fab"); await m.fill("#newname", "Lena"); await m.fill("#newstart", `${new Date().getFullYear() + 1}-04-15`); await m.click("#create"); await m.waitForSelector(".windows .win");
  await m.waitForSelector("#bell", { timeout: 6000 }); await shot(m, "40-notify-offer"); await m.click("#bell"); await m.waitForFunction(() => /sind an/.test(document.querySelector("#toast").innerText)); await m.waitForTimeout(300);
  ok("turning it on brings a first notification", got["/maker"] === 1);
  const cal = () => [...db].find(([k]) => k.startsWith("cal:"))[1]; await m.waitForTimeout(1700);
  ok("the sender knows that all is empty", Object.values(cal().filled).length === 12 && !Object.values(cal().filled).includes(true));
  const days = Object.keys(cal().opens).sort().map(k => new Date(cal().opens[k]).getDate()); ok("the first window opens on the picked day, the others on the 1st", days.join() === "15" + ",1".repeat(11));
  await m.locator(".windows .win").nth(1).click(); await m.waitForSelector("#headline"); await m.click("#fab"); await m.click("[data-k=note]"); await m.fill("#g-text", "TOP SECRET"); await m.click("#g-save"); await m.waitForTimeout(2200);
  const second = Object.keys(cal().opens).sort()[1]; ok("and when a month is filled, but not with what", cal().filled[second] === true && !JSON.stringify([...db]).includes("SECRET"));
  await m.click("[data-go]"); await m.waitForSelector("#share"); await m.click("#share"); await m.waitForTimeout(300); const link = await m.evaluate(() => navigator.clipboard.readText());

  const l = await installed("loved", "de-AT", true);
  await l.goto(link); await l.waitForSelector("#gname"); await l.fill("#gname", "Lena"); await l.click("#guest button"); await l.waitForSelector("#bell", { timeout: 9000 }); await shot(l, "41-notify-loved"); await l.click("#bell"); await l.waitForTimeout(600);
  post.now = () => cal().opens[second] + 9 * 36e5; await post.tick(); ok("the loved one hears when it opens, the maker does not", got["/loved"] === 2 && got["/maker"] === 1);
  post.now = () => cal().opens[Object.keys(cal().opens).sort()[2]] - 38 * 36e5; await post.tick(); ok("the maker hears when the next is empty, the loved one does not", got["/loved"] === 2 && got["/maker"] === 2);
  await l.click("#me"); await shot(l, "42-notify-menu"); await l.click("[data-m=notify]"); await l.waitForTimeout(500); ok("it can be turned off", !db.has("sub:http://127.0.0.1:5997/loved"));
  post.now = Date.now; await m.click("#set"); await m.click("#s-del"); await m.click("#yes"); await m.waitForTimeout(1500); ok("a deleted calendar is forgotten", ![...db.keys()].some(k => k.startsWith("cal:")));
  box.close(); await done();
})().catch(e => { console.error(e); process.exit(1); });
