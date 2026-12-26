// Fensterl's sender, a Cloudflare Worker (see wrangler.toml). It does the two things a static page can't:
// - notifications: "door 5 is open" for the loved one, "February is still empty" for the makers (when.js);
// - finding out which place a short Google Maps link leads to.
//
// It has no key to the database. The app sends its own short-lived sign-in token along, and the sender reads the
// calendar with that, so firestore.rules decide what it may know. The token is not kept. What is kept: when each
// window opens and whether it is filled (never with what), who belongs to the calendar, and where to reach their phones.
//
// GET ?key → { key }              what browsers subscribe with
// GET ?place=<url> → { name }
// POST { token, cals: [{ id, filled?: { ym: bool }, out? }], sub?: { endpoint, p256dh, auth }, lang }
// POST { off: endpoint }
import { due, over, words } from "./when.js";
import { newKeys, push } from "./webpush.js";

const SITE = "https://diemmarkus.github.io";
const APP = SITE + "/calendar-/";
const PUSH_HOST = /^https:\/\/(fcm\.googleapis\.com|([a-z0-9-]+\.)+push\.apple\.com|web\.push\.apple\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)+notify\.windows\.com)\//;
const KEY = /^\d{4}-\d\d(-\d\d)?$/, ID = /^[a-z0-9]{10,40}$/i;

export default {
  async fetch(req, env) {
    const head = { "Access-Control-Allow-Origin": env.SITE || SITE, "Content-Type": "application/json", Vary: "Origin" };
    const say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: head });
    if (req.method === "OPTIONS") return new Response(null, { headers: { ...head, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    try {
      const q = new URL(req.url).searchParams, post = env.POST.get(env.POST.idFromName("post"));
      if (req.method === "GET" && q.has("place")) return say({ name: await placeName(q.get("place")) });
      if (req.method === "GET" && q.has("key")) return say(await (await post.fetch("https://post/key")).json());
      if (req.method !== "POST") return say({ ok: true });
      const text = await req.text();
      if (text.length > 20000) return say({ error: "too long" }, 413);
      const res = await post.fetch("https://post/sync", { method: "POST", body: text });
      return say(await res.json(), res.status);
    } catch (e) { console.error(e); return say({ error: "failed" }, 500); }
  },
  async scheduled(_, env, ctx) { ctx.waitUntil(env.POST.get(env.POST.idFromName("post")).fetch("https://post/tick", { method: "POST" })); },
};

/** The one place where everything is kept: "keys", "cal:<id>", "sub:<endpoint>". */
export class Post {
  constructor(state, env) { this.db = state.storage; this.env = env; this.now = Date.now; }

  async fetch(req) {
    const path = new URL(req.url).pathname, say = (o, status = 200) => new Response(JSON.stringify(o), { status });
    if (path === "/key") return say({ key: (await this.keys()).pub });
    if (path === "/tick") return say({ sent: await this.tick() });
    let d; try { d = JSON.parse(await req.text()); } catch { return say({ error: "bad request" }, 400); }
    if (typeof d?.off === "string") { await this.db.delete(`sub:${d.off}`.slice(0, 1500)); return say({ ok: true }); }
    return this.sync(d, say);
  }
  async keys() {
    let k = await this.db.get("keys");
    if (!k) { const made = await newKeys(); k = await this.db.get("keys"); if (!k) await this.db.put("keys", k = made); } // two first visitors at once must get the same
    return k;
  }

  async sync({ token, cals, sub, lang }, say) {
    if (typeof token !== "string" || !Array.isArray(cals)) return say({ error: "bad request" }, 400);
    let uid; try { uid = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub; } catch { return say({ error: "bad token" }, 400); }
    let known = 0;
    for (const c of cals.slice(0, 20)) {
      if (!ID.test(c?.id)) continue;
      const fresh = await this.read(c.id, token); // answers only if the token is genuine and its owner belongs to the calendar
      if (!fresh?.members.includes(uid)) continue;
      known++;
      const old = await this.db.get(`cal:${c.id}`), maker = fresh.makers.includes(uid);
      if (c.out && uid === fresh.makers[0]) { await this.db.delete(`cal:${c.id}`); continue; }
      if (c.out) for (const l of [fresh.members, fresh.makers]) if (l.includes(uid)) l.splice(l.indexOf(uid), 1);
      const filled = { ...old?.filled };
      if (maker) for (const [k, v] of Object.entries(c.filled || {})) if (KEY.test(k) && k in fresh.opens) filled[k] = !!v;
      const cal = { ...fresh, filled, sent: old?.sent || {} };
      if (over(cal, this.now())) { if (old) await this.db.delete(`cal:${c.id}`); } else await this.db.put(`cal:${c.id}`, cal);
    }
    if (!known) return say({ error: "no calendar" }, 403);
    if (sub) {
      if (!(PUSH_HOST.test(sub.endpoint) || (this.env.PUSH_HOST && sub.endpoint?.startsWith(this.env.PUSH_HOST))) || sub.endpoint.length > 1400 || !/^[\w-]{80,100}$/.test(sub.p256dh) || !/^[\w-]{16,40}$/.test(sub.auth)) return say({ error: "bad address" }, 400);
      const key = `sub:${sub.endpoint}`, isNew = !(await this.db.get(key)), s = { uid, endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth, lang: lang === "de" ? "de" : "en" };
      await this.db.put(key, s);
      if (isNew) await this.send([s], { kind: "hello", key: "hello" }, {}, "");
    }
    return say({ ok: true });
  }

  /** The calendar's own page in the database, read as the person who asks. */
  async read(id, token) {
    const res = await fetch(`${this.env.FIRESTORE || "https://firestore.googleapis.com"}/v1/projects/${this.env.PROJECT || "fensterl"}/databases/(default)/documents/calendars/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) { await res.body?.cancel(); return null; }
    const f = (await res.json()).fields, map = v => v?.mapValue?.fields || {}, list = v => (v?.arrayValue?.values || []).map(x => x.stringValue);
    const creator = f.createdBy.stringValue;
    return { to: f.to?.stringValue || "", from: map(map(f.members)[creator]).name?.stringValue || "", advent: f.style?.stringValue === "advent", created: Number(f.createdAt?.integerValue || f.createdAt?.doubleValue || 0),
      opens: Object.fromEntries(Object.entries(map(f.opens)).filter(([k]) => KEY.test(k)).map(([k, v]) => [k, Date.parse(v.timestampValue)])),
      members: list(f.memberUids), makers: [creator, ...list(f.adminUids)] };
  }

  /** Every quarter of an hour. Something is ticked off before it is sent: rather one too few than the same twice. */
  async tick() {
    const now = this.now(), cals = await this.db.list({ prefix: "cal:" }), subs = [...(await this.db.list({ prefix: "sub:" })).values()];
    let n = 0;
    for (const [key, cal] of cals) {
      if (over(cal, now)) { await this.db.delete(key); continue; }
      for (const d of due(cal, now)) {
        const to = subs.filter(s => cal.members.includes(s.uid) && cal.makers.includes(s.uid) === (d.to === "makers"));
        if (n && n + to.length > 40) return n; // the free plan allows 50 calls at a time; the rest goes out next time
        const latest = await this.db.get(key); if (!latest) break; // the app may have written to it while we were sending
        latest.sent[d.key] = cal.sent[d.key] = 1; await this.db.put(key, latest);
        n += to.length; await this.send(to, d, cal, key.slice(4));
      }
    }
    return n;
  }
  async send(subs, d, cal, id) {
    const keys = await this.keys();
    await Promise.all(subs.map(async s => {
      const status = await push(keys, s, words(d, cal, id, s.lang), APP).catch(e => { console.error(e); return 0; });
      if (status === 404 || status === 410) await this.db.delete(`sub:${s.endpoint}`);
      else if (status < 200 || status > 299) console.error("push", new URL(s.endpoint).host, status);
    }));
  }
}

/** Follows a map link, and only ever a map link, until its address names the place. */
const MAPS = /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.|maps\.)?google\.[a-z.]{2,6}\/(maps|url)|maps\.google\.[a-z.]{2,6}|consent\.google\.[a-z.]{2,6}|g\.co\/kgs)([/?]|$)/;
export async function placeName(url) {
  for (let i = 0; i < 6 && MAPS.test(url); i++) {
    const u = new URL(url), name = nameIn(u);
    if (name) return name;
    const res = await fetch(url, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36", "Accept-Language": "de,en" } });
    await res.body?.cancel();
    const next = u.hostname.startsWith("consent.") ? u.searchParams.get("continue") : res.headers.get("location");
    if (!next) return "";
    url = new URL(next, url).href;
  }
  return "";
}
function nameIn(u) {
  const s = decodeURIComponent((u.pathname.match(/\/maps\/(?:place|search)\/([^/@]+)/) || [])[1] || "").replace(/\+/g, " ") || u.searchParams.get("query") || u.searchParams.get("q") || "";
  return /[a-zà-ž]{3}/i.test(s) && !/^https?:/.test(s) ? s.trim().slice(0, 160) : "";
}
