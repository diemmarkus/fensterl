// The sender without Cloudflare: storage, database and push service are stand-ins. Needs no emulators:
//   node --test tools/test/sender.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import worker, { Post, placeName } from "../sender/worker.js";
import { due, words } from "../sender/when.js";

const H = 3600e3, DAY = 24 * H, at = (y, m, d, h = 0) => new Date(y, m - 1, d, h).getTime(), b64 = b => Buffer.from(b).toString("base64url");
const year = { to: "Lena", from: "Jonas", advent: false, created: at(2026, 12, 1), sent: {}, opens: { "2027-01": at(2027, 1, 1), "2027-02": at(2027, 2, 1), "2027-04": at(2027, 4, 1) }, filled: { "2027-01": true, "2027-02": false, "2027-04": false } };
const advent = { ...year, advent: true, opens: Object.fromEntries([1, 2, 3].map(d => [`2027-12-0${d}`, at(2027, 12, d)])), filled: { "2027-12-01": true, "2027-12-02": false, "2027-12-03": false } };
const keys = (c, t) => due(c, t).map(d => d.key).join();

test("a month is announced in the morning, not at midnight", () => {
  assert.equal(keys(year, at(2027, 1, 1, 0)), ""); assert.equal(keys(year, at(2027, 1, 1, 7)), "");
  assert.equal(keys(year, at(2027, 1, 1, 8)), "open:2027-01");
  assert.equal(keys(year, at(2027, 1, 1, 22)), ""); assert.equal(keys(year, at(2027, 1, 2, 9)), "open:2027-01");
  assert.equal(keys(year, at(2027, 1, 7, 9)), "");
  assert.equal(keys({ ...year, sent: { "open:2027-01": 1 } }, at(2027, 1, 1, 9)), "");
});
test("makers hear about an empty month two days before, and the loved one only once something is in it", () => {
  assert.equal(keys(year, at(2027, 1, 29, 20)), ""); assert.equal(keys(year, at(2027, 1, 30, 8)), "");
  assert.deepEqual(due(year, at(2027, 1, 30, 9)), [{ key: "empty:2027-02", to: "makers", kind: "empty", ym: "2027-02", days: 2 }]);
  assert.equal(due(year, at(2027, 1, 31, 9))[0].days, 1);
  assert.equal(keys({ ...year, filled: { ...year.filled, "2027-02": true } }, at(2027, 1, 30, 9)), "");
  assert.equal(keys(year, at(2027, 2, 1, 9)), ""); assert.equal(keys({ ...year, filled: { "2027-02": true } }, at(2027, 2, 2, 12)), "open:2027-02");
  assert.equal(keys(year, at(2027, 3, 30, 9)), "empty:2027-04"); // across the change to summer time
  assert.equal(keys({ ...year, created: at(2027, 1, 30, 8) }, at(2027, 1, 30, 9)), "");
});
test("doors open every morning; an empty one is mentioned the evening before", () => {
  assert.deepEqual(due(advent, at(2027, 11, 29, 9)), [{ key: "empty:advent", to: "makers", kind: "advent", n: 2, days: 2 }]);
  assert.equal(keys(advent, at(2027, 12, 1, 8)), "open:2027-12-01"); assert.equal(keys(advent, at(2027, 12, 1, 17)), "open:2027-12-01");
  assert.equal(keys({ ...advent, sent: { "open:2027-12-01": 1 } }, at(2027, 12, 1, 18)), "empty:2027-12-02");
});
test("it speaks both languages", () => {
  const [d] = due(year, at(2027, 1, 1, 8));
  assert.equal(words(d, year, "x", "de").title, "Dein Jänner ist offen"); assert.equal(words(d, year, "x", "en").body, "See what Jonas put inside.");
  const e = words(due(year, at(2027, 1, 30, 9))[0], year, "x", "de"); assert.deepEqual([e.title, e.body, e.hash], ["Februar ist noch leer", "Für Lena geht es in 2 Tagen auf.", "c-x-2027-02"]);
  assert.equal(words({ kind: "open", ym: "2027-12-05" }, advent, "x", "de").title, "Türchen 5 ist offen");
});

/* the whole way, from the app to a browser that can read the message */
const CAL = "abcdefghijkmnpqrstuv", phone = () => { const e = crypto.createECDH("prime256v1"); e.generateKeys(); const auth = crypto.randomBytes(16); return { e, auth, got: [], sub: { endpoint: `https://fcm.googleapis.com/fcm/send/${b64(crypto.randomBytes(9))}`, p256dh: b64(e.getPublicKey()), auth: b64(auth) } }; };
const hkdf = (salt, ikm, info, n) => Buffer.from(crypto.hkdfSync("sha256", ikm, salt, info, n));
function read(body, { e, auth }) { // RFC 8291 from the receiving side
  const salt = body.subarray(0, 16), len = body[20], from = body.subarray(21, 21 + len), data = body.subarray(21 + len);
  const ikm = hkdf(auth, e.computeSecret(from), Buffer.concat([Buffer.from("WebPush: info\0"), e.getPublicKey(), from]), 32);
  const d = crypto.createDecipheriv("aes-128-gcm", hkdf(salt, ikm, "Content-Encoding: aes128gcm\0", 16), hkdf(salt, ikm, "Content-Encoding: nonce\0", 12)); d.setAuthTag(data.subarray(-16));
  const text = Buffer.concat([d.update(data.subarray(0, -16)), d.final()]); assert.equal(text.at(-1), 2); return JSON.parse(text.subarray(0, -1));
}
const token = uid => `x.${b64(JSON.stringify({ sub: uid }))}.${uid === "liar" ? "bad" : "good"}`;
function setup(cal) {
  const phones = [], db = new Map(), env = {}, str = stringValue => ({ stringValue }), arr = l => ({ arrayValue: { values: l.map(str) } }), store = { get: async k => structuredClone(db.get(k)), put: async (k, v) => void db.set(k, structuredClone(v)), delete: async k => db.delete(k), list: async ({ prefix }) => new Map([...db].filter(([k]) => k.startsWith(prefix)).map(x => structuredClone(x))) };
  const members = ["maker", "helper", "loved"], post = new Post({ storage: store }, env); env.POST = { idFromName: () => 1, get: () => ({ fetch: (u, o) => post.fetch(new Request(u, o)) }) };
  globalThis.fetch = async (url, o) => {
    if (String(url).startsWith("https://firestore.googleapis.com/")) {
      const t = o.headers.Authorization.slice(7), uid = JSON.parse(Buffer.from(t.split(".")[1], "base64url")).sub;
      if (!t.endsWith("good") || !members.includes(uid) || !url.endsWith(`/calendars/${CAL}`)) return new Response("{}", { status: 403 });
      return Response.json({ fields: { to: str(cal.to), createdBy: str("maker"), createdAt: { integerValue: String(cal.created) }, memberUids: arr(members), adminUids: arr(["helper"]), members: { mapValue: { fields: { maker: { mapValue: { fields: { name: str("Jonas") } } } } } }, opens: { mapValue: { fields: Object.fromEntries(Object.entries(cal.opens).map(([k, v]) => [k, { timestampValue: new Date(v).toISOString() }])) } } } });
    }
    const p = phones.find(p => p.sub.endpoint === url); assert.ok(p, url); if (p.dead) return new Response("", { status: 410 });
    const [, jwt, k] = o.headers.Authorization.match(/^vapid t=(\S+), k=(\S+)$/), [a, b, sig] = jwt.split("."), pub = Buffer.from(k, "base64url");
    assert.ok(crypto.verify("sha256", Buffer.from(`${a}.${b}`), { key: crypto.createPublicKey({ format: "jwk", key: { kty: "EC", crv: "P-256", x: b64(pub.subarray(1, 33)), y: b64(pub.subarray(33)) } }), dsaEncoding: "ieee-p1363" }, Buffer.from(sig, "base64url")));
    assert.equal(JSON.parse(Buffer.from(b, "base64url")).aud, "https://fcm.googleapis.com");
    p.got.push(read(Buffer.from(o.body), p)); return new Response("", { status: 201 });
  };
  const ask = async body => { const r = await worker.fetch(new Request("https://s/", { method: "POST", body: JSON.stringify(body) }), env); return [r.status, await r.json()]; };
  return { phones, db, post, ask, env, members, add: () => { const p = phone(); phones.push(p); return p; } };
}
test("from the app to the phones", async () => {
  const s = setup(year), maker = s.add(), helper = s.add(), loved = s.add(), c = { id: CAL }, titles = p => p.got.splice(0).map(m => m.title);
  assert.match((await (await worker.fetch(new Request("https://s/?key"), s.env)).json()).key, /^[\w-]{87}$/);
  assert.deepEqual(await s.ask({ token: token("maker"), cals: [{ ...c, filled: year.filled }], sub: maker.sub, lang: "de" }), [200, { ok: true }]);
  await s.ask({ token: token("helper"), cals: [c], sub: helper.sub, lang: "en" });
  await s.ask({ token: token("loved"), cals: [{ ...c, filled: { "2027-02": true } }], sub: loved.sub, lang: "de" }); // claims of a loved one count for nothing
  assert.deepEqual([titles(maker), titles(helper), titles(loved)], [["Benachrichtigungen sind an"], ["Notifications are on"], ["Benachrichtigungen sind an"]]);
  s.post.now = () => at(2027, 1, 1, 8); assert.equal(await s.post.tick(), 1); assert.equal(await s.post.tick(), 0);
  assert.deepEqual([titles(maker), titles(helper), titles(loved)], [[], [], ["Dein Jänner ist offen"]]);
  s.post.now = () => at(2027, 1, 30, 9); await s.post.tick(); assert.deepEqual([titles(maker), titles(helper), titles(loved)], [["Februar ist noch leer"], ["February is still empty"], []]);
  s.post.now = () => at(2027, 2, 1, 9); assert.equal(await s.post.tick(), 0);
  await s.ask({ token: token("helper"), cals: [{ ...c, filled: { "2027-02": true } }] }); helper.dead = true; await s.post.tick(); assert.deepEqual(titles(loved), ["Dein Februar ist offen"]);
  s.post.now = () => at(2027, 3, 30, 9); await s.post.tick(); assert.equal(s.db.has(`sub:${helper.sub.endpoint}`), false); // its browser is gone
  await s.ask({ off: maker.sub.endpoint }); assert.equal([...s.db.keys()].filter(k => k.startsWith("sub:")).length, 1);
  s.members.splice(2, 1); await s.ask({ token: token("maker"), cals: [{ ...c, filled: { "2027-04": true } }] }); s.post.now = () => at(2027, 4, 1, 9); await s.post.tick(); assert.deepEqual(titles(loved), []); // no longer invited
  await s.ask({ token: token("maker"), cals: [{ ...c, out: true }] }); assert.equal(s.db.has(`cal:${CAL}`), false);
});
test("strangers get nowhere", async () => {
  const s = setup(year), p = s.add();
  for (const who of ["stranger", "liar"]) assert.equal((await s.ask({ token: token(who), cals: [{ id: CAL }], sub: p.sub }))[0], 403);
  assert.equal((await s.ask({ token: token("loved"), cals: [{ id: CAL }], sub: { ...p.sub, endpoint: "https://evil.example/x" } }))[0], 400);
  assert.equal((await s.ask({ token: 5, cals: [] }))[0], 400); assert.equal((await s.ask({ token: "x".repeat(30000), cals: [] }))[0], 413);
  assert.equal([...s.db.keys()].some(k => /^sub/.test(k)), false);
});
test("a short map link leads to a name, other addresses are not touched", async () => {
  const hops = { "https://maps.app.goo.gl/x": "https://www.google.com/maps/place/Caf%C3%A9+Sperl/@48.2,16.3,17z", "https://maps.app.goo.gl/c": "https://consent.google.com/ml?continue=https%3A%2F%2Fwww.google.com%2Fmaps%2Fplace%2FNaschmarkt%2F" , "https://maps.app.goo.gl/e": "https://evil.example/" }, seen = [];
  globalThis.fetch = async u => { seen.push(u); return new Response("", { status: 302, headers: hops[u] ? { location: hops[u] } : {} }); };
  assert.equal(await placeName("https://maps.app.goo.gl/x"), "Café Sperl"); assert.equal(await placeName("https://maps.app.goo.gl/c"), "Naschmarkt");
  assert.equal(await placeName("https://maps.app.goo.gl/e"), ""); assert.equal(await placeName("http://127.0.0.1/maps"), ""); assert.ok(!seen.some(u => /evil|127/.test(u)));
});
