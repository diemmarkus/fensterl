// Stands in for store.js in the click-through demo: same functions, data only in this page's memory,
// plus a strip on top to switch between the two people and to move the date.
import { lang } from "./i18n.js";
import { scene } from "./scenes.js";

export const ready = true;
export const MAX_FILE = 10 * 1024 * 1024;
export const SAFE = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|x-m4a|wav|ogg|webm)|application\/pdf)$/;
const de = lang === "de", say = (e, d) => de ? d : e;
const PEOPLE = { maker: { uid: "maker", name: "Jonas", guest: false, email: "jonas@example.com", photo: "" }, loved: { uid: "loved", name: "Lena", guest: true, email: "", photo: "" } };
const YEAR = 2027, MONTHS = Array.from({ length: 12 }, (_, i) => `${YEAR}-${String(i + 1).padStart(2, "0")}`);
let date = new Date(YEAR, 2, 1, 9).getTime();
export const now = () => date;
export let me = PEOPLE.maker;
let hooks;

const cals = new Map(), months = new Map(), files = new Map(), subs = new Set();
const fire = () => setTimeout(() => subs.forEach(f => f()), 0);
const sub = f => { subs.add(f); setTimeout(f, 0); return () => subs.delete(f); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const rid = () => Math.random().toString(36).slice(2, 14);
const copy = x => structuredClone(x);

const opens = ms => Object.fromEntries(ms.map(m => { const [y, n] = m.split("-"); return [m, new Date(y, n - 1, 1).getTime()]; }));
cals.set("demo", { id: "demo", to: "Lena", message: say("Twelve small reasons to look forward to this year.", "Zwölf kleine Gründe, sich auf dieses Jahr zu freuen."), code: "DEMO234567", createdBy: "maker", createdAt: 1, opens: opens(MONTHS), seen: { "2027-01": new Date(YEAR, 0, 1, 10).getTime(), "2027-02": new Date(YEAR, 1, 2, 8).getTime() }, memberUids: ["maker", "loved"], members: { maker: { name: "Jonas" }, loved: { name: "Lena" } } });
const seed = {
  "2027-01": [say("Slow mornings", "Langsame Morgen"), [{ type: "note", title: say("Happy new year", "Ein gutes neues Jahr"), text: say("This month I make breakfast every Sunday. You stay in bed.", "In diesem Monat mache ich jeden Sonntag Frühstück. Du bleibst liegen.") }]],
  "2027-02": [say("Onto the ice", "Ab aufs Eis"), [{ type: "plan", do: say("Skating at the Rathausplatz", "Eislaufen am Rathausplatz"), date: "2027-02-13", time: "18:00", place: say("City hall, Vienna", "Rathausplatz, Wien"), more: say("I bring the punch.", "Den Punsch bringe ich mit.") }]],
  "2027-03": [say("A month in colour", "Ein Monat in Farbe"), [
    { type: "poem", title: say("March", "März"), poem: say("The snow has gone without a word,\nthe courtyard smells of rain.\nI hung my winter coat away\nand walked you home again.", "Der Schnee ist ohne Wort gegangen,\nder Hof riecht nach dem ersten Regen.\nMein Wintermantel hängt im Kasten,\nund ich lauf dir entgegen."), by: "Jonas" },
    { type: "ticket", what: say("The Magic Flute", "Die Zauberflöte"), date: "2027-03-20", time: "19:00", place: "Volksoper", more: say("Two seats in the second row. I kept them secret since autumn.", "Zwei Plätze in der zweiten Reihe. Seit Herbst mein Geheimnis.") },
    { type: "photo", caption: say("The poppies behind the house. We go back this July.", "Der Mohn hinterm Haus. Im Juli fahren wir wieder hin."), file: { id: "sample", n: 1, name: "poppies.jpg", type: "image/jpeg", size: 1 } }]],
  "2027-04": [say("Umbrella weather", "Schirmwetter"), [{ type: "note", text: say("A rainy Saturday, a sofa and the film you choose.", "Ein verregneter Samstag, ein Sofa und der Film, den du aussuchst.") }]],
  "2027-06": ["", [{ type: "plan", do: say("Strawberry picking", "Erdbeeren pflücken"), date: "2027-06-12" }]],
};
for (const m of MONTHS) { const [headline = "", blocks = []] = seed[m] || []; months.set(`demo/${m}`, { headline, blocks: blocks.map(b => ({ id: rid(), ...b })), files: {} }); }
const DOORS = Array.from({ length: 24 }, (_, i) => `${YEAR}-12-${String(i + 1).padStart(2, "0")}`);
cals.set("advent", { ...copy(cals.get("demo")), id: "advent", style: "advent", message: "", code: "ADVENT2345", createdAt: 0, opens: Object.fromEntries(DOORS.map((d, i) => [d, new Date(YEAR, 11, i + 1).getTime()])), seen: {} });
const LITTLE = [["note", say("Tonight we light the first candle.", "Heute zünden wir die erste Kerze an.")], ["note", say("Your mittens are mended. Look in your coat.", "Deine Handschuhe sind geflickt. Schau in den Mantel.")], ["poem", say("Snow on the sill,\ntea in the pot,\nyou in the armchair.\nI don't need a lot.", "Schnee auf dem Sims,\nTee in der Kanne,\ndu im Ohrensessel.\nMehr brauch ich nicht.")], ["note", say("Cherry twigs in the blue vase. They bloom by Christmas.", "Barbarazweige in der blauen Vase. Zu Weihnachten blühen sie.")], ["plan", say("Krampus run in the village", "Krampuslauf im Dorf")], ["note", say("Look in your left boot.", "Schau in deinen linken Stiefel.")]];
DOORS.forEach((d, i) => { const [type, x] = LITTLE[i % 6]; months.set(`advent/${d}`, { headline: "", files: {}, blocks: i > 5 && i % 5 ? [] : [{ id: rid(), type, ...(type === "poem" ? { poem: x } : type === "plan" ? { do: x, date: d } : { text: x }) }] }); });
files.set("sample", URL.createObjectURL(new Blob([scene("2027-07").replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" ')], { type: "image/svg+xml" })));

export async function start(onUser) { onUser(); }
const become = p => { me = p; hooks.onUser(); strip(); };
export const signInGoogle = async () => become(PEOPLE.maker);
export const signInGuest = async name => { PEOPLE.loved.name = name; me = PEOPLE.loved; strip(); };
export const keepWithGoogle = async () => {};
export const token = async () => "";
export const signOut = async () => become(null);

const mineOnly = () => [...cals.values()].filter(c => c.memberUids.includes(me?.uid)).sort((a, b) => b.createdAt - a.createdAt).map(copy);
export const watchCalendars = cb => sub(() => me && cb(mineOnly()));
export const watchMonth = (id, ym, cb, fail) => sub(() => { const c = cals.get(id); c && (c.createdBy === me?.uid || c.opens[ym] <= date) ? cb(copy(months.get(`${id}/${ym}`))) : fail(new Error("locked")); });
export const watchMonths = (id, cb) => sub(() => cals.has(id) && cb(Object.fromEntries(Object.keys(cals.get(id).opens).map(m => [m, copy(months.get(`${id}/${m}`))]))));
export async function createCalendar({ to, style, months: ms, opens }) {
  const id = rid();
  cals.set(id, { id, to, style, message: "", code: rid().toUpperCase(), createdBy: me.uid, createdAt: Date.now(), opens, seen: {}, memberUids: [me.uid], members: { [me.uid]: { name: me.name } } });
  ms.forEach(m => months.set(`${id}/${m}`, { headline: "", blocks: [], files: {} }));
  fire(); return id;
}
export const updateCalendar = async (id, p) => { Object.assign(cals.get(id), p); fire(); };
export const saveMonth = async (id, ym, d) => { Object.assign(months.get(`${id}/${ym}`), copy({ headline: d.headline, blocks: d.blocks })); fire(); };
export const addGift = (id, ym, m) => saveMonth(id, ym, m);
export const moveGift = async (id, from, to, target, g) => { const a = months.get(`${id}/${from}`), b = months.get(`${id}/${to}`); a.blocks = a.blocks.filter(x => x.id !== g.id); b.blocks.push(copy(g)); fire(); };
export const readMonth = async (id, ym) => copy(months.get(`${id}/${ym}`));
export const watchDates = (id, cb) => sub(() => cals.has(id) && cb(Object.fromEntries(Object.keys(cals.get(id).opens).map(m => [m, months.get(`${id}/${m}`).blocks.filter(b => b.date).map(({ id, date, time = "" }) => ({ id, date, time }))]))));
export const syncDates = async () => {};
export const markSeen = async (id, ym) => { cals.get(id).seen[ym] = date; fire(); };
export const syncMe = () => {};
export const join = async code => [...cals.values()].find(c => c.code === code)?.id ?? null;
export const adminCode = async () => "DEMO";
export const leave = async c => removeMember(c, me.uid);
export const removeMember = async (c, uid) => { const x = cals.get(c.id); x.memberUids = x.memberUids.filter(u => u !== uid); delete x.members[uid]; fire(); };
export const deleteCalendar = async c => { cals.delete(c.id); fire(); };
export async function upload(id, ym, file, progress = () => {}) {
  for (const n of [.3, .7]) { progress(n); await wait(150); }
  const f = rid(); files.set(f, URL.createObjectURL(file));
  return { id: f, n: 1, name: file.name, type: file.type, size: file.size };
}
export const fileUrl = async (id, ym, f) => files.get(f.id);
export const tidyFiles = async () => {};

function strip() {
  let el = document.getElementById("demo");
  if (!el) { el = Object.assign(document.createElement("div"), { id: "demo" }); document.body.prepend(el); }
  const days = [...Array.from({ length: 13 }, (_, i) => new Date(YEAR, i - 1, i ? 1 : 20, 9)), ...[6, 12, 24].map(d => new Date(YEAR, 11, d, 9))];
  el.innerHTML = `<div class="who2" role="group">${["maker", "loved"].map(p => `<button data-p="${p}" aria-pressed="${me?.uid === p}">${p === "maker" ? say("You make it", "Du machst ihn") : say("Lena opens it", "Lena öffnet ihn")}</button>`).join("")}</div>
    <label>${say("Pretend today is", "Heute wäre der")} <select id="demo-date">${days.map(d => `<option value="${d.getTime()}" ${d.getTime() === date ? "selected" : ""}>${d.toLocaleDateString(de ? "de-AT" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</option>`).join("")}</select></label>
    <small>${say("Demo with made-up people. Nothing is saved.", "Demo mit erfundenen Personen. Nichts wird gespeichert.")}</small>`;
  el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { if (location.hash) history.replaceState(null, "", "#c-demo"); become(PEOPLE[b.dataset.p]); });
  el.querySelector("select").onchange = e => { date = Number(e.target.value); hooks.render(); };
}
export const demo = {
  link: () => say("https://… (works once Firebase is connected)", "https://… (geht, sobald Firebase verbunden ist)"),
  init(h) { hooks = h; if (!location.hash) history.replaceState(null, "", "#c-demo"); strip(); },
};
