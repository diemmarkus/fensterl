import { SERVICE } from "./firebase-config.js?v=40";
import * as store from "./store.js?v=40";
import { t, has, lang, setLang, locale } from "./i18n.js?v=40";
import { scene, LOOKS } from "./scenes.js?v=40";
import * as push from "./push.js?v=40";
import { legalDoc } from "./legal.js?v=40";

globalThis.flRuns = true; // for the script in index.html that steps in when the start hangs
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };

/* ---------- state ---------- */
let known = false;             // is the sign-in checked?
let cals = null;               // my calendars, null until loaded
let loadFailed = false;
let stopCals = null;
let view = {};                 // what the open page listens to: { key, stop, months | month, denied }
const calById = id => cals?.find(c => c.id === id);
const mine = c => c.createdBy === store.me?.uid;
// The preview (#view-ID): a maker sees the calendar as the loved one does, on a day of their choice. Nothing is written.
let pre = null; // { id, at: the pretended time or null for now, seen }
const now = () => pre?.at ?? store.now();
const asLoved = c => ({ ...c, preview: true, seen: pre.seen });
const path = c => `${c.preview ? "view" : "c"}-${c.id}`;
const isAdmin = (c, u = store.me?.uid) => !!c.adminUids?.includes(u);
const edits = c => !c.preview && (mine(c) || isAdmin(c)); // sees and fills every month
const guests = c => c.memberUids.filter(u => u !== c.createdBy && !isAdmin(c, u));
const maker = c => c.members?.[c.createdBy]?.name || "";
const fromLine = c => c.line || t("home.from", { name: maker(c) }); // written on the house, or above the cards
const titleOf = c => c.message || tl("house.motto", lookOf(c));

/* ---------- dates ---------- */
const parts = s => s.split("-").map(Number);
const day = s => { const [y, m, d = 1] = parts(s); return new Date(y, m - 1, d); };
const fmt = (d, o) => d.toLocaleDateString(locale(), o);
// A window's key is its month, "2027-03". In an Advent calendar it is a day, "2027-12-05", and called a door.
const isDoor = k => k.length === 10;
const doorNo = k => Number(k.slice(8));
const doorKey = (y, n) => `${y}-12-${String(n).padStart(2, "0")}`;
const monthName = k => isDoor(k) ? t("door", { n: doorNo(k) }) : fmt(day(k), { month: "long" });
const monthYear = k => fmt(day(k), { ...(isDoor(k) ? { day: "numeric" } : {}), month: "long", year: "numeric" });
const shortName = k => isDoor(k) ? String(doorNo(k)) : fmt(day(k), { month: "short" });
const ymOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const addMonths = (ym, n) => { const [y, m] = parts(ym); return ymOf(new Date(y, m - 1 + n, 1)); };
const isOpen = (c, ym) => c.opens[ym] <= now();
const monthsOf = c => Object.keys(c.opens).sort();
const isAdvent = c => c.style === "advent";
// The doors hang in no order, as they should. Whoever fills them sees them from 1 to 24.
const HUNG = [17, 4, 22, 9, 12, 1, 19, 6, 8, 23, 14, 3, 20, 11, 5, 16, 2, 15, 24, 10, 13, 7, 21, 18];
const hung = c => isAdvent(c) ? HUNG.map(n => monthsOf(c)[n - 1]).filter(Boolean) : monthsOf(c);
function daysTo(ts) {
  const a = new Date(now()), b = new Date(ts);
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
}
const when = ts => { const n = daysTo(ts); return n < 1 ? t("when.today") : t("when.days", { n }); };

/* ---------- small parts ---------- */
const IC = {
  move: '<path d="M3 12h11M10 8l4 4-4 4M12 4h8v16h-8"/>',
  sound: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  window: '<path d="M5 3h14v16H5zM12 3v16M5 10h14M3 21h18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', next: '<path d="M9 5l7 7-7 7"/>',
  share: '<circle cx="18" cy="5.500" r="2.500"/><circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="18.500" r="2.500"/><path d="M8.200 10.800l7.600-4.100M8.200 13.200l7.600 4.100"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', bin: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  note: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>', poem: '<path d="M20 4C10 4 6 10 5 20M5 20c6 0 12-3 15-16M8 14h6"/>',
  eye: '<path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>',
  photo: '<path d="M3 5h18v14H3zM3 16l5-5 5 5 3-3 5 4"/><circle cx="16" cy="9" r="1.500"/>', ticket: '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM14 6v12"/>',
  plan: '<path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const iconBtn = (n, label, attr) => `<button class="icon" aria-label="${esc(label)}" title="${esc(label)}" ${attr}>${ico(n)}</button>`;

let toastT;
function toast(text, label, run) {
  const el = $("#toast");
  el.innerHTML = `<span>${esc(text)}</span>${label ? `<button>${esc(label)}</button>` : ""}`;
  el.hidden = false; clearTimeout(toastT);
  if (label) $("button", el).onclick = () => { el.hidden = true; run(); };
  toastT = setTimeout(() => { el.hidden = true; }, label ? 6000 : 3000);
}
const sorry = e => { console.warn(e); toast(t(navigator.onLine ? "err.generic" : "err.offline")); };

function avatar(p, cls = "") {
  const name = p?.name || "?";
  return p?.photo ? `<img class="av ${cls}" src="${esc(p.photo)}" alt="" title="${esc(name)}" referrerpolicy="no-referrer">` : `<span class="av ${cls}" title="${esc(name)}">${esc(name[0].toUpperCase())}</span>`;
}

/* ---------- the house ---------- */
const lookOf = c => LOOKS[c?.style] ? c.style : "wagner";
/** The same words in the tone of a look, where it has its own. */
const tl = (key, look, vars) => t(has(`${key}.${look}`) ? `${key}.${look}` : key, vars);
const dress = look => look === "wagner" ? "" : `data-look="${look}"`; // the first look is the page's own colours
const art = (ym, look, photo) => `<span class="pic">${photo || (LOOKS[look].scene || scene)(ym)}</span>`;
const cover = (c, ym) => typeof c === "function" ? c(ym) : c;
const frame = (ym, look = "wagner", photo = "") => `<span class="frame">${art(ym, look, photo)}${cover(LOOKS[look].cover, ym) || `<span class="shut l"></span><span class="shut r"></span><span class="knob">${LOOKS[look].knob}</span>`}</span>`;
const plate = w => isDoor(w.ym) ? `<span class="plate">${doorNo(w.ym)}</span>` : `<span class="plate">${esc(monthName(w.ym))}<i>${esc(w.line || "")}</i></span>`;
/** All windows of a calendar: a house for the places, and what the other looks have instead. */
function house(items, look = "wagner", words = tl("house.motto", look)) {
  const L = LOOKS[look], ground = L.yard && items.length > 3 && items.length % 3 === 0 ? items.length - 3 : Infinity; // the last three are the ground floor: window, front door, window
  const trim = i => L.trim && i < ground ? `<span class="${L.front ? "front" : ""}">${L.trim(Math.floor(i / 3), i % 3)}</span>` : "";
  const floor = i => i === ground ? `<li class="storey" aria-hidden="true">${L.storey || ""}</li>` : "", yard = i => i >= ground && i !== ground + 1 ? `<span class="yard">${L.yard(i > ground)}</span>` : "";
  const list = `<ul class="windows">${items.map((w, i) => `${floor(i)}
  <li class="${i < ground ? "" : i === ground + 1 ? "gd" : "gw"}">${trim(i)}<button class="win ${w.open ? "is-open" : ""} ${w.fresh ? "is-new" : ""} ${w.photo ? "has-photo" : ""}" data-ym="${w.ym}" aria-label="${esc(`${isDoor(w.ym) ? monthName(w.ym) : monthYear(w.ym)}. ${w.line || ""}`)}">${i === ground + 1 ? `<span class="fan">${L.fan}</span>` : ""}${frame(w.ym, look, w.photo)}${plate(w)}</button>${yard(i)}</li>`).join("")}</ul>`;
  const motto = `<div class="frieze"><span>${esc(words)}</span></div>`;
  return L.board ? `<div class="street board"><div class="plain">${motto}${list}</div></div>` : `<div class="street ${L.yard ? "ground" : ""}"><div class="house">${L.crown()}${motto}<div class="wall">${L.band()}${list}${L.rail}</div><div class="base">${L.road || ""}</div></div></div>`;
}
/** A small piece of a look, to choose by: `n` of its windows. */
function sample(l, keys) {
  const L = LOOKS[l], wins = keys.map((k, i) => `<span class="win ${i % 2 ? "" : "is-open"}">${frame(k, l)}${isDoor(k) ? plate({ ym: k }) : ""}</span>`).join("");
  return `<span class="street ${L.board ? "board" : ""}" ${dress(l)}>${L.board ? `<span class="few">${wins}</span>` : `<span class="house">${L.crown()}<span class="wall">${wins}</span></span>`}</span>`;
}

/** The photo for a month's window: the one the maker chose (`win`), else the first. Photos carry a small copy; older ones are loaded whole. */
const isImage = b => b.type === "photo" && /^image\//.test(b.file?.type);
const inWindow = m => { const l = m?.blocks.filter(isImage) || []; return l.find(b => b.win) || l[0]; };
const chooseWindow = (blocks, id) => blocks.forEach(b => { if (b.id === id) b.win = true; else delete b.win; });
function photoOf(m) {
  const f = inWindow(m)?.file;
  return !f ? "" : /^data:image\/jpeg;base64,/.test(f.thumb) ? `<img src="${esc(f.thumb)}" alt="">` : `<img data-whole="${esc(f.id)}" alt="">`;
}
function fillWindows(c, months) {
  $$(".win [data-whole]").forEach(i => { const ym = i.closest(".win").dataset.ym, f = months[ym].blocks.find(b => b.file?.id === i.dataset.whole).file; store.fileUrl(c.id, ym, f).then(u => { i.src = u; }, () => {}); });
}

/* ---------- pages ----------
   #c-ID · #c-ID-2027-03 · #view-ID, #view-ID-2027-03 (preview) · #join-CODE · #admin-CODE (both with -advent at the end for an Advent calendar) · #shared · #imprint · #privacy */
let lent = null; // the page being shown while the address is lent out, see learnIcon
const hash = () => lent ? lent.hash : location.hash.slice(1);
const go = (h, replace) => { giveBack(); if (hash() === h) return render(); if (replace || !h) { history[replace ? "replaceState" : "pushState"](null, "", h ? `#${h}` : location.pathname + location.search); render(true); } else location.hash = h; };
// The ending only lets the sign-in page look the part.
const inviteLink = (kind, code, c) => store.demo?.link() ?? `${location.origin}${location.pathname}#${kind}-${code}${isAdvent(c) ? "-advent" : ""}`;

function listen(key, begin) {
  if (view.key === key) return view;
  view.stop?.();
  view = { key };
  const v = view;
  v.stop = begin(v, () => { if (v === view) render(); });
  return v;
}

// A calendar's look colours its own pages; everything else keeps the app's.
let look = "wagner";
function wear(l) {
  look = l;
  for (const el of [app, $("#fab")]) l === "wagner" ? el.removeAttribute("data-look") : el.dataset.look = l;
}

let lastPage = null;
function render(moved) {
  if (drag) { if (!moved) { drag.again = true; return; } drag.stop(); } // never rebuild the page under a finger
  // Live updates must not pull the text field from under someone's fingers.
  if (!moved && app.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { document.activeElement.addEventListener("blur", () => setTimeout(render, 50), { once: true }); return; }
  const h = hash(), legal = /^(imprint|privacy)$/.test(h);
  if (h !== lastPage) { closeSheet(); if (lastPage !== null) scrollTo(0, 0); lastPage = h; }
  $("#fab").hidden = true; wear("wagner");
  if (legal) return pageLegal(h);
  if (!store.ready) return pageNote(t("setup.title"), t("setup.text"));
  if (!known) return;
  if (!store.me || (store.me.guest && !store.me.name)) return pageSignIn();
  const code = h.match(/^(?:join|admin)-([A-Z0-9]{6,16})(?:-advent)?$/i)?.[1];
  if (loadFailed) return pageNote(t("err.generic"), t("err.load"));
  if (code) { pageNote("", t("loading")); return joinWith(code.toUpperCase()); }
  if (!cals) return pageNote("", t("loading"));
  if (h === "shared") return pageShared();
  const [, kind, id, ym] = h.match(/^(c|view)-([a-z0-9]+)(?:-(\d{4}-\d\d(?:-\d\d)?))?$/i) || [];
  let c = calById(id);
  if (kind !== "view" || !c || !edits(c)) pre = null;
  else { if (pre?.id !== id) pre = { id, at: null, seen: { ...c.seen } }; c = asLoved(c); }
  if (!c) return id ? go("", true) : pageHome();
  ls.set("fl-last", c.id); wear(lookOf(c));
  if (ym && c.opens[ym] && (edits(c) || isOpen(c, ym))) return pageMonth(c, ym);
  return edits(c) ? pageMaker(c) : pageLoved(c);
}
addEventListener("hashchange", () => { lent = null; render(true); });
addEventListener("popstate", () => { lent = null; render(true); });

const head = (back, title, right = "") => `<header class="top">${back != null ? iconBtn("back", t("back"), `data-go="${back}"`) : ""}${title}${right}
  ${pre ? avatar({ name: calById(pre.id)?.to }) : `<button class="me" id="me" aria-label="${esc(t("menu"))}" aria-haspopup="true">${avatar(store.me)}</button>`}</header>`;
const brand = '<span class="brand"><img src="icon.svg?v=4" alt="" width="32" height="32">Fensterl</span>';
function previewBar() {
  const c = calById(pre.id), later = monthsOf(c).filter(m => c.opens[m] > store.now());
  return `<div class="pbar"><label for="p-at">${esc(t("pre.as", { name: c.to }))}</label><select id="p-at"><option value="">${esc(t("pre.today"))}</option>${later.map(m => `<option value="${c.opens[m]}" ${pre.at === c.opens[m] ? "selected" : ""}>${esc(fmt(new Date(c.opens[m]), { day: "numeric", month: "short", year: "numeric" }))}</option>`).join("")}</select><button class="btn" data-go="c-${c.id}">${esc(t("pre.done"))}</button></div>`;
}
function draw(html) {
  app.innerHTML = (pre ? previewBar() : "") + html;
  $("#p-at")?.addEventListener("change", e => { pre.at = Number(e.target.value) || null; e.target.blur(); go(`view-${pre.id}`, true); });
  $("#me")?.addEventListener("click", openMenu);
}
document.addEventListener("click", e => { const b = e.target.closest?.("[data-go]"); if (b) { e.preventDefault(); closeSheet(); go(b.dataset.go); } });

function pageNote(title, text) {
  draw(`<div class="note">${title ? `<h1>${esc(title)}</h1>` : ""}<p>${esc(text)}</p></div>`);
}
function pageLegal(kind) {
  const d = legalDoc(kind, lang);
  draw(`<header class="top">${iconBtn("back", t("back"), 'data-go=""')}<h1 class="name">${esc(d.title)}</h1></header>
    <article class="col legal">${d.sections.map(s => `<h2>${esc(s.h)}</h2>${s.p.map(p => `<p>${esc(p)}</p>`).join("")}`).join("")}</article>`);
}

/* ---------- sign in ---------- */
function pageSignIn() {
  const kind = hash().match(/^(join|admin)-/)?.[1], invited = !!kind, admin = kind === "admin", style = invited && /-advent$/i.test(hash()) ? "advent" : "wagner";
  wear(style);
  const year = new Date(store.now()).getFullYear(), wins = style === "advent" ? HUNG.map(n => ({ ym: doorKey(year, n) })) : Array.from({ length: 12 }, (_, i) => ({ ym: addMonths(`${year}-01`, i), open: !invited && [0, 4, 6].includes(i) }));
  draw(`<div class="sign"><div class="copy">${brand}<h1>${esc(tl(admin ? "sign.admHead" : invited ? "sign.invHead" : "sign.head", style))}</h1><p>${esc(tl(admin ? "sign.admText" : invited ? "sign.invText" : "sign.text", style))}</p>
    ${invited ? `<form class="one" id="guest"><input id="gname" autocomplete="given-name" maxlength="40" placeholder="${esc(t("sign.name"))}" aria-label="${esc(t("sign.name"))}"><button class="btn" disabled>${esc(t("sign.open"))}</button></form><p class="muted">${esc(t("sign.or"))}</p>` : ""}
    <button class="btn ${invited ? "alt" : ""}" id="google">${esc(t("sign.google"))}</button>
    <p class="foot"><button class="text" id="lang">${esc(t("lang.switch"))}</button><button class="text" data-go="imprint">${esc(t("legal.imprint"))}</button><button class="text" data-go="privacy">${esc(t("legal.privacy"))}</button></p></div>
    ${house(wins, style)}</div>`);
  $("#lang").onclick = () => { setLang(lang === "de" ? "en" : "de"); render(); };
  $("#google").onclick = () => store.signInGoogle().catch(sorry);
  if (!invited) $$(".win").forEach(w => w.onclick = () => w.classList.toggle("is-open"));
  const f = $("#guest");
  if (f) {
    grayUntil(f);
    f.onsubmit = async e => {
      e.preventDefault();
      const name = $("#gname").value.trim(); if (!name) return;
      $("button", f).disabled = true;
      try { await store.signInGuest(name); document.activeElement?.blur(); onUser(); }
      catch (x) { $("button", f).disabled = false; /operation-not-allowed|admin-restricted/.test(x.code) ? toast(t("sign.guestOff")) : sorry(x); }
    };
  }
}
const grayUntil = f => { const i = $("input", f), b = $("button", f); const s = () => { b.disabled = !i.value.trim(); }; i.addEventListener("input", s); s(); };

let joining = null;
async function joinWith(code) {
  if (joining === code) return;
  joining = code;
  const admin = /^admin-/i.test(hash());
  try {
    const id = await store.join(code, cals || []);
    if (!id) { toast(t("err.code")); return go("", true); }
    const until = Date.now() + 8000; // the list of calendars follows a moment later
    while (!(calById(id) && (!admin || edits(calById(id)))) && Date.now() < until) await new Promise(r => setTimeout(r, 80));
    go(`c-${id}`, true);
  } catch (e) { sorry(e); go("", true); } finally { joining = null; }
}

/* ---------- home ---------- */
function pageHome() {
  draw(`${head(null, brand)}<div class="col"><h1>${esc(t("home.title"))}</h1>
    ${cals.length ? `<ul class="cals">${cals.map(c => {
      const next = monthsOf(c).find(m => !isOpen(c, m));
      const people = c.memberUids.filter(u => u !== store.me.uid);
      return `<li><button data-go="c-${c.id}"><span class="mini" ${dress(lookOf(c))}>${frame(next || monthsOf(c).at(-1), lookOf(c))}</span><span class="grow"><b>${esc(edits(c) ? tl("home.for", lookOf(c), { name: c.to }) : tl("home.from", lookOf(c), { name: maker(c) }))}</b><i>${esc(next ? t("month.next", { month: monthName(next), when: when(c.opens[next]) }) : tl("cal.all", lookOf(c)))}</i></span>
      <span class="stack">${(edits(c) ? people : [c.createdBy]).slice(0, 3).map(u => avatar(c.members?.[u])).join("")}</span></button></li>`;
    }).join("")}</ul>` : `<div class="first"><button class="win" id="first" ${store.me.guest ? "disabled" : ""} aria-label="${esc(t("home.new"))}">${frame(ymOf(new Date(store.now())))}</button><p>${esc(t(store.me.guest ? "home.emptyGuest" : "home.empty"))}</p></div>`}</div>`);
  $("#first")?.addEventListener("click", newCalendar);
  if (!store.me.guest) fab(t("home.new"), newCalendar);
}
function fab(label, run) { const f = $("#fab"); f.hidden = false; f.setAttribute("aria-label", label); f.innerHTML = ico("plus"); f.onclick = run; }

const looksPicker = now => `<div class="looks" role="radiogroup" aria-label="${esc(t("look"))}">${Object.entries(LOOKS).filter(([l, L]) => (!L.old && !L.advent) || l === now).map(([l]) => `<button type="button" role="radio" data-l="${l}" aria-checked="${l === now}">${sample(l, ["2027-05", "2027-07"])}${esc(t(`look.${l}`))}</button>`).join("")}</div>`;
const pickLook = (s, run) => $$("[data-l]", s).forEach(b => b.onclick = () => { $$("[data-l]", s).forEach(x => x.setAttribute("aria-checked", x === b)); run(b.dataset.l); });

// Creating is one sentence, and its underlined words are what can be changed
function newCalendar() {
  const now = new Date(store.now()), today = `${ymOf(now)}-${String(now.getDate()).padStart(2, "0")}`, usual = `${addMonths(ymOf(now), 1)}-01`;
  const year = now.getFullYear() + (now.getMonth() === 11 && now.getDate() > 24 ? 1 : 0); // the next Advent, or the one that is on
  let style = "wagner";
  const select = (id, label, opts, on) => `<select class="pill" id="${id}" aria-label="${esc(label)}">${opts.map(([v, x]) => `<option value="${v}" ${v === on ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
  const pills = {
    kind: select("newkind", t("new.kind"), ["year", "advent"].map(k => [k, t(`new.${k}`)]), "year"),
    who: `<input class="pill" id="newname" maxlength="60" autocomplete="off" placeholder="${esc(t("new.who"))}" aria-label="${esc(t("new.ph"))}">`,
    start: `<label class="pill when"><span></span><input type="date" id="newstart" min="${today}" value="${usual}" aria-label="${esc(t("new.start"))}"></label>`,
  };
  sheet(`<form id="new"><div class="acts"><button class="btn" id="create" disabled>${esc(t("new.create"))}</button></div><p class="sentence"></p><div id="looklist">${looksPicker(style)}</div><div class="show" id="show" aria-hidden="true">${sample("advent", [7, 3, 24, 12].map(n => doorKey(year, n)))}</div></form>`, s => {
    const f = $("#new", s), box = document.createElement("div"), el = {}; // the pills live on while the words around them change
    for (const [k, html] of Object.entries(pills)) { box.innerHTML = html; el[k] = box.firstElementChild; }
    const advent = () => el.kind.value === "advent";
    const say = () => {
      const words = t(advent() ? "new.adventSentence" : "new.sentence", { year, kind: "{kind}", who: "{who}", start: "{start}" });
      $(".sentence", s).replaceChildren(...words.split(/(\{\w+\})/).filter(x => x.trim()).map(x => el[x.slice(1, -1)] || Object.assign(document.createElement("span"), { textContent: x.trim() })));
      $("#looklist", s).hidden = advent(); $("#show", s).hidden = !advent();
    };
    const start = $("input", el.start), starts = () => { if (!start.value) start.value = usual; $("span", el.start).textContent = fmt(day(start.value), { day: "numeric", month: "long", ...(start.value.slice(0, 4) !== today.slice(0, 4) ? { year: "numeric" } : {}) }); };
    starts(); start.onchange = starts; start.onclick = () => { try { start.showPicker(); } catch { /* then it is typed */ } };
    say(); el.kind.onchange = () => { say(); el.kind.focus(); };
    pickLook(s, l => { style = l; });
    const check = () => { $("#create", s).disabled = !el.who.value.trim(); }; el.who.addEventListener("input", check); el.who.focus();
    f.onsubmit = async e => {
      e.preventDefault();
      const to = el.who.value.trim(); if (!to) return;
      const pasted = to.match(/#((?:join|admin)-[A-Z0-9]{6,16})/i); if (pasted) return go(pasted[1]);
      $("#create", s).disabled = true;
      const from = start.value < today ? today : start.value;
      const opensOn = (m, i) => day(!i && !advent() ? from : m).getTime(); // the first window on the day they picked, the others on the 1st
      const months = advent() ? Array.from({ length: 24 }, (_, i) => doorKey(year, i + 1)) : Array.from({ length: 12 }, (_, i) => addMonths(from.slice(0, 7), i));
      try {
        const id = await store.createCalendar({ to, style: advent() ? "advent" : style, months, opens: Object.fromEntries(months.map((m, i) => [m, opensOn(m, i)])) });
        for (let i = 0; !calById(id) && i < 100; i++) await new Promise(r => setTimeout(r, 50));
        go(shared?.length ? "shared" : `c-${id}`);
      } catch (x) { check(); sorry(x); }
    };
  });
}

/* ---------- the maker's house ---------- */
function pageMaker(c) {
  const v = listen(`all:${c.id}`, (v, again) => store.watchMonths(c.id, m => { if (!v.months) store.syncDates(c.id, m).catch(e => console.warn(e)); v.months = m; again(); }, sorry));
  const data = v.months || {}, ms = monthsOf(c), next = ms.find(m => !isOpen(c, m));
  const count = m => data[m]?.blocks.length || 0;
  const own = mine(c);
  if (own && !v.warm) { v.warm = true; store.adminCode(c).catch(() => {}); } // so the share sheet opens at once
  if (!own) store.syncMe(c);
  if (v.months) push.filled(c, Object.fromEntries(ms.map(m => [m, count(m) > 0])));
  const line = next ? t(count(next) || !v.months || isAdvent(c) ? "cal.nextIn" : "cal.nextEmpty", { month: monthName(next), when: when(c.opens[next]) }) : tl("cal.all", look);
  const bare = isAdvent(c) && v.months ? ms.filter(m => !count(m)).length : 0;
  const title = `<h1>${esc(t("cal.for", { name: c.to }))}</h1>`;
  draw(`${head("", own ? `<button class="name" id="set" aria-label="${esc(t("settings"))}">${title}</button>` : `<div class="name">${title}</div>`, iconBtn("eye", t("pre.show", { name: c.to }), `data-go="view-${c.id}"`))}
    <div class="col line"><p><b>${esc(line)}</b>${bare ? ` ${esc(t("cal.bare", { n: bare }))}` : ""}</p>${guests(c).length ? "" : `<p class="muted">${esc(tl("cal.alone", look, { name: c.to }))}</p>`}
      <div class="shares"><button class="btn" id="share">${ico("share")}<span>${esc(t("share.to", { name: c.to }))}</span></button>${own ? `<button class="btn alt" id="shareadmin">${ico("pen")}<span>${esc(t("share.admin"))}</span></button>` : ""}</div></div>
    ${house(ms.map(m => ({ ym: m, open: count(m) > 0, photo: photoOf(data[m]), line: !v.months ? "" : c.seen[m] && count(m) ? t("cal.seen", { date: fmt(new Date(c.seen[m]), { day: "numeric", month: "short" }) }) : count(m) ? t("cal.n", { n: count(m) }) : t("cal.empty") })), look, fromLine(c))}${own ? "" : `<div class="col line"><button class="text" id="leave">${esc(t("set.leave"))}</button></div>`}`);
  fillWindows(c, data);
  $("#leave")?.addEventListener("click", () => ask(t("set.leaveAsk"), t("set.leave"), () => push.gone(c).then(() => store.leave(c)).then(() => go("", true)).catch(sorry)));
  $$(".win").forEach(w => w.onclick = () => enter(w, c, data));
  $("#share").onclick = () => share(inviteLink("join", c.code, c), tl("share.text", look, { name: c.to }), "share.copied");
  $("#shareadmin")?.addEventListener("click", () => store.adminCode(c).then(code => share(inviteLink("admin", code, c), tl("share.adminText", look, { name: c.to }), isAdvent(c) ? "share.adminCopied.advent" : "share.adminCopied"),
    e => e.code === "permission-denied" ? toast(t("err.rules"), "OK", () => {}) : sorry(e))); // the creator may always do this, unless Firebase still has older rules
  $("#set")?.addEventListener("click", () => settings(c, data));
  if (own) { const f = $(".frieze"); f.classList.add("mine"); f.innerHTML = `<button aria-label="${esc(t("set.lineLabel"))}">${f.innerHTML}</button>`; $("button", f).onclick = () => { settings(c, data); $("#s-line").focus(); }; }
}
// Chrome's share sheet shows the icon it has stored for the shared address. For one it has
// never opened it takes any page of the same host, so an invite could carry the icon of
// another app on this domain. Holding the invite address for a moment stores ours for it.
const iconKnown = new Set();
async function learnIcon(url) {
  if (iconKnown.has(url)) return;
  iconKnown.add(url);
  lent = { hash: hash(), href: location.href, url };
  history.replaceState(history.state, "", url);
  await new Promise(r => setTimeout(r, 400));
  giveBack();
}
function giveBack() {
  if (lent && location.href === lent.url) history.replaceState(history.state, "", lent.href);
  lent = null;
}
async function share(url, text, copied) {
  if (navigator.share && !store.demo) await learnIcon(url);
  if (navigator.share && !store.demo) { try { return await navigator.share({ text, url }); } catch (e) { if (e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast(t(copied)); } catch { toast(t("share.failed", { url })); }
}
function settings(c, data) {
  const people = c.memberUids.filter(u => u !== c.createdBy);
  sheet(`<form id="sform" class="fields"><input id="s-to" maxlength="60" value="${esc(c.to)}" placeholder="${esc(t("set.name"))}" aria-label="${esc(t("set.name"))}">
      <input id="s-msg" maxlength="120" value="${esc(c.message)}" placeholder="${esc(t("set.title", { title: tl("house.motto", lookOf(c)) }))}" aria-label="${esc(t("set.titleLabel"))}">
      <input id="s-line" maxlength="60" value="${esc(c.line)}" placeholder="${esc(t("set.line", { line: t("home.from", { name: maker(c) }) }))}" aria-label="${esc(t("set.lineLabel"))}"><button class="btn">${esc(t("save"))}</button></form>${isAdvent(c) ? "" : looksPicker(lookOf(c))}
    ${people.length ? `<ul class="people" aria-label="${esc(t("set.people"))}">${people.map(u => `<li>${avatar(c.members[u])}<span class="grow">${esc(c.members[u]?.name)}${isAdmin(c, u) ? `<i>${esc(t("set.admin"))}</i>` : ""}</span>${iconBtn("close", t("remove"), `data-out="${esc(u)}"`)}</li>`).join("")}</ul>` : `<p class="muted nobody">${esc(t("set.nobody"))}</p>`}
    <button class="text danger" id="s-del">${esc(t("set.delete"))}</button>`, s => {
    pickLook(s, style => store.updateCalendar(c.id, { style }).catch(sorry));
    $("#sform", s).onsubmit = e => {
      e.preventDefault();
      const to = $("#s-to", s).value.trim() || c.to;
      closeSheet(); store.updateCalendar(c.id, { to, message: $("#s-msg", s).value.trim(), line: $("#s-line", s).value.trim() }).catch(sorry);
    };
    $$("[data-out]", s).forEach(b => b.onclick = () => ask(t("set.removeAsk", { name: c.members[b.dataset.out]?.name }), t("remove"), () => store.removeMember(c, b.dataset.out).catch(sorry)));
    $("#s-del", s).onclick = () => ask(t("set.deleteAsk", { name: c.to }), t("set.delete"), async () => {
      try { await push.gone(c); await store.deleteCalendar(c, data); go("", true); toast(t("set.deleted")); } catch (e) { sorry(e); }
    });
  });
}

/* ---------- the loved one's house ---------- */
function pageLoved(c) {
  const v = listen(`house:${path(c)}`, (v, again) => { v.months = {}; return store.watchDates(c.id, d => { v.dates = d; again(); }); });
  const load = monthsOf(c).filter(m => isOpen(c, m) && !(m in v.months));
  if (load.length) {
    load.forEach(m => { v.months[m] = null; });
    Promise.all(load.map(m => store.readMonth(c.id, m).then(d => { v.months[m] = d; }, () => {}))).then(() => { if (v === view) render(); });
  }
  if (!c.preview) store.syncMe(c);
  const ms = monthsOf(c), next = ms.find(m => !isOpen(c, m)), fresh = ms.filter(m => isOpen(c, m) && !c.seen[m]);
  const line = fresh.length ? tl("cal.waiting", look, { n: fresh.length, month: monthName(fresh[0]) }) : next ? t("cal.nextIn", { month: monthName(next), when: when(c.opens[next]) }) : tl("cal.all", look);
  draw(`${head(c.preview ? `c-${c.id}` : "", `<h1 class="name whole">${esc(titleOf(c))}</h1>`, coming(v).length ? iconBtn("plan", t("ics.add"), 'id="ics"') : "")}
    <div class="col line"><p><b>${esc(line)}</b></p></div>
    ${house(hung(c).map(m => {
      const o = isOpen(c, m), n = daysTo(c.opens[m]);
      return { ym: m, photo: o ? photoOf(v.months[m]) : "", open: o && !!c.seen[m], fresh: o && !c.seen[m], line: o ? (c.seen[m] ? "" : tl("cal.openMe", look)) : n > 0 && n <= 31 ? t("when.short", { n }) : "" };
    }), look, fromLine(c))}${c.preview ? "" : `<div class="col line"><button class="text" id="leave">${esc(t("set.leave"))}</button></div>`}`);
  fillWindows(c, v.months);
  $("#ics")?.addEventListener("click", () => importCalendar(c, v).catch(sorry));
  $("#leave")?.addEventListener("click", () => ask(t("set.leaveAsk"), t("set.leave"), () => push.gone(c).then(() => store.leave(c)).then(() => go("", true)).catch(sorry)));
  $$(".win").forEach(w => w.onclick = async () => {
    const m = w.dataset.ym, at = hash();
    if (!isOpen(c, m)) {
      w.classList.remove("shake"); void w.offsetWidth; w.classList.add("shake");
      return toast(t("cal.notYet", { month: monthName(m), when: when(c.opens[m]) }));
    }
    if (!w.classList.contains("is-open")) { // each look opens its own way, style.css says how; we wait until it is done
      w.classList.replace("is-new", "opening"); w.classList.add("is-open");
      const parts = w.getAnimations({ subtree: true }).filter(a => a instanceof CSSTransition).map(a => a.finished);
      await Promise.race([Promise.allSettled(parts), new Promise(r => setTimeout(r, 1600))]);
    }
    if (hash() === at) enter(w, c, v.months); // unless they went elsewhere meanwhile
  });
}

/* ---------- into the loved one's own calendar app ----------
   A file, not a subscription: that would need a server. Dates of shut months come without their content. */
const coming = v => Object.entries(v.dates || {}).flatMap(([ym, l]) => l.map(e => ({ ...e, ym }))).filter(e => /^\d{4}-\d\d-\d\d$/.test(e.date) && daysTo(day(e.date).getTime()) >= 0);
async function importCalendar(c, v) {
  const months = {}, list = coming(v);
  await Promise.all([...new Set(list.map(e => e.ym))].filter(m => isOpen(c, m)).map(m => store.readMonth(c.id, m).then(d => { months[m] = d; }, () => {})));
  const text = icsOf(list.map(e => {
    const b = months[e.ym]?.blocks.find(x => x.id === e.id), link = `${location.origin}${location.pathname}#c-${c.id}-${e.ym}`;
    return { uid: `${c.id}-${e.id}@fensterl`, date: e.date, time: e.time, link, known: !!b, title: b ? b.what || b.do || t(`k.${b.type}`) : t("ics.surprise"), place: b ? placeOf(b).name : "",
      text: [b ? [b.more, placeOf(b).url].filter(Boolean).join("\n\n") : t("ics.hidden", { month: monthName(e.ym), when: fmt(new Date(c.opens[e.ym]), { day: "numeric", month: "long" }) }), link].filter(Boolean).join("\n\n") };
  }));
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  Object.assign(document.createElement("a"), { href: url, download: "fensterl.ics" }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast(tl("ics.done", look), "OK", () => {});
}
function icsOf(events) {
  const txt = s => String(s).replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const utc = d => d.toISOString().replace(/[-:]|\.\d+/g, ""), date = d => ymOf(d).replace("-", "") + String(d.getDate()).padStart(2, "0");
  const fold = l => { let out = "", n = 0; for (const ch of l) { const k = new TextEncoder().encode(ch).length; if (n + k > 73) { out += "\r\n "; n = 1; } out += ch; n += k; } return out; };
  const stamp = utc(new Date());
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fensterl//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", ...events.flatMap(e => {
    const [h, m] = (e.time || "").split(":").map(Number), a = day(e.date), timed = /^\d\d:\d\d$/.test(e.time);
    if (timed) a.setHours(h, m);
    const z = new Date(a); timed ? z.setHours(z.getHours() + 2) : z.setDate(z.getDate() + 1);
    return ["BEGIN:VEVENT", `UID:${e.uid}`, `DTSTAMP:${stamp}`, `SEQUENCE:${e.known ? 1 : 0}`, ...(timed ? [`DTSTART:${utc(a)}`, `DTEND:${utc(z)}`] : [`DTSTART;VALUE=DATE:${date(a)}`, `DTEND;VALUE=DATE:${date(z)}`]),
      `SUMMARY:${txt(e.title)}`, ...(e.place ? [`LOCATION:${txt(e.place)}`] : []), `DESCRIPTION:${txt(e.text)}`, `URL:${e.link}`, "END:VEVENT"];
  }), "END:VCALENDAR", ""].map(fold).join("\r\n");
}

/* ---------- one month: the maker edits exactly what the loved one will see ---------- */
const KINDS = {
  note: ["title", "text*"], poem: ["title", "poem*", "by"], photo: ["file", "caption"],
  ticket: ["file", "what,date,time,place", "more*"], plan: ["do,date,time,place", "more*"], link: ["url", "title", "why*"],
};
const MAXB = 30, newId = () => Math.random().toString(36).slice(2, 12);
// Android opens its gallery for pictures and videos only; one more type in the list and it shows a file chooser instead.
const MENU = ["note", "photo", "sound", "poem", "ticket", "plan"]; // links only come in through the share menu
const FILES = { photo: "image/*,video/*", sound: "audio/*" };
/** Straight to the phone's gallery or files, from a tap. Nothing happens when they come back without one. */
function pickFile(accept, then) {
  $("#picker")?.remove();
  const i = Object.assign(document.createElement("input"), { type: "file", id: "picker", accept, hidden: true });
  i.onchange = () => { const f = i.files[0]; i.remove(); if (f) then(f); };
  document.body.append(i); i.click();
}

/** Into a month: the picture in its window becomes the one on the month's page, where the browser can do that. */
let brought = null; // the month as the calendar already knows it, so that the page is there at once
function enter(w, c, months) {
  const m = w.dataset.ym, to = `${path(c)}-${m}`, was = w.classList.contains("is-open"), card = !!LOOKS[look].board;
  if (months[m]) brought = { key: `${c.preview ? "peek" : "month"}:${c.id}:${m}`, month: structuredClone(months[m]), still: was };
  if (!brought || !document.startViewTransition || !w.isConnected || matchMedia("(prefers-reduced-motion:reduce)").matches) return go(to);
  const from = $(card ? ".pic" : ".frame", w), root = document.documentElement.classList;
  if (was) from.style.viewTransitionName = "window";
  root.toggle("vt-card", card);
  document.startViewTransition(() => {
    from.style.viewTransitionName = "";
    giveBack(); history.pushState(null, "", `#${to}`); render(true); root.toggle("vt", was); // a class, because the page may be redrawn meanwhile
  }).finished.finally(() => root.remove("vt"));
}

function pageMonth(c, ym) {
  const edit = edits(c);
  const v = listen(`${c.preview ? "peek" : "month"}:${c.id}:${ym}`, (v, again) => store.watchMonth(c.id, ym, m => {
    v.month = m; again();
    if (edit && !v.tidied) { v.tidied = true; store.tidyFiles(c.id, ym, m).catch(() => {}); }
  }, () => { // the server says it is still shut (this phone's clock is ahead), or we are no longer invited
    if (v !== view) return;
    toast(t("cal.notYet", { month: monthName(ym), when: when(c.opens[ym]) })); go(path(c), true);
  }));
  if (brought) { if (brought.key === view.key && !v.month) { v.month = brought.month; v.drawn = brought.still; } brought = null; }
  const m = v.month;
  if (!m) return draw(`${head(path(c), "")}<div class="note"><p>${esc(t("loading"))}</p></div>`);
  if (!edit && !c.seen[ym] && !v.marked) { v.marked = true; if (pre) pre.seen[ym] = now(); else store.markSeen(c.id, ym).catch(() => {}); }
  const ms = monthsOf(c), next = ms[ms.indexOf(ym) + 1], fallback = tl("month.default", look, { month: monthName(ym), date: fmt(day(ym), { day: "numeric", month: "long" }) });
  draw(`${head(path(c), `<p class="name">${esc(isDoor(ym) ? monthName(ym) : monthYear(ym))}</p>`)}
    <div class="lintel ${v.drawn ? "still" : ""}"><div class="col">${LOOKS[look].board ? `<span class="frame">${art(ym, look, photoOf(m))}</span>` : frame(ym, look, photoOf(m))}${edit
      ? `<textarea id="headline" rows="1" maxlength="120" placeholder="${esc(fallback)}" aria-label="${esc(t("month.head", { month: monthName(ym) }))}">${esc(m.headline)}</textarea>`
      : `<h1>${esc(m.headline || fallback)}</h1>`}</div></div>
    <div class="col gifts">${edit ? `<p class="muted">${esc(isOpen(c, ym) ? t("month.isOpen", { name: c.to }) : t("month.opens", { name: c.to, when: when(c.opens[ym]) }))}</p>` : ""}
    ${m.blocks.map(b => edit ? `<div class="pick" role="button" tabindex="0" data-b="${esc(b.id)}" aria-label="${esc(t(`k.${b.type}`))}">${gift(b)}${isImage(b) ? `<button class="towin" aria-pressed="${b === inWindow(m)}" aria-label="${esc(tl("win.choose", look))}">${ico("window")}</button>` : ""}</div>` : gift(b)).join("")
      || `<p class="empty">${esc(edit ? tl("month.hint", look) : tl("month.none", look, { name: maker(c) }))}</p>`}
    ${!edit && next && isOpen(c, next) ? `<button class="btn" data-go="${path(c)}-${next}">${esc(t("month.goNext", { month: monthName(next) }))}</button>` : ""}</div>`);
  v.drawn = true;
  fillFiles(c, ym, m, app);
  const whole = $(".lintel [data-whole]"); if (whole) store.fileUrl(c.id, ym, inWindow(m).file).then(u => { whole.src = u; }, () => {});
  if (!edit) return;
  push.filled(c, { [ym]: m.blocks.length > 0 });

  const save = () => store.saveMonth(c.id, ym, v.month).catch(() => toast(t("err.save"), t("retry"), save));
  const hl = $("#headline"); let ht;
  const commit = () => { clearTimeout(ht); ht = 0; v.month.headline = hl.value.replace(/\s+/g, " ").trim(); save(); };
  hl.oninput = () => { clearTimeout(ht); ht = setTimeout(commit, 800); };
  hl.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); hl.blur(); } };
  hl.onblur = () => { if (ht) commit(); };
  $$("[data-b]").forEach(el => {
    const open = e => { if (e.target.closest("audio,video,.facts a,.towin")) return; e.preventDefault(); editGift(c, ym, m.blocks.find(b => b.id === el.dataset.b)); };
    el.addEventListener("click", open);
    el.onkeydown = e => { if (e.key === "Enter" && e.target === el) open(e); };
  });
  $$(".towin").forEach(el => el.onclick = () => { chooseWindow(v.month.blocks, el.parentElement.dataset.b); render(); save(); toast(tl("win.chosen", look)); });
  const shown = $(".lintel .frame"); // the window itself: tap it and add the photo that belongs in it
  if (shown) {
    Object.assign(shown, { tabIndex: 0, title: tl("win.add", look) }); shown.setAttribute("role", "button"); shown.setAttribute("aria-label", tl("win.add", look));
    shown.onclick = () => m.blocks.length >= MAXB ? toast(tl("month.full", look)) : pickFile("image/*", raw => editGift(c, ym, { id: newId(), type: "photo", win: true }, true, raw));
    shown.onkeydown = e => { if (e.key === "Enter") shown.onclick(); };
  }
  $$("[data-b]").forEach(el => holdToMove(el, c, ym));
  if (incoming?.key === view.key) setTimeout(() => incoming && putIncoming(c, ym), 0);
  fab(tl("month.hint", look), () => {
    if (m.blocks.length >= MAXB) return toast(tl("month.full", look));
    sheet(`<div class="kinds">${MENU.map(k => `<button data-k="${k}">${ico(k)}${esc(t(`k.${k}`))}</button>`).join("")}</div>`, s =>
      $$("[data-k]", s).forEach(({ dataset: { k } }, i, l) => l[i].onclick = () => FILES[k] ? pickFile(FILES[k], raw => editGift(c, ym, { id: newId(), type: "photo" }, true, raw)) : editGift(c, ym, { id: newId(), type: k }, true)));
  });
}

/* ---------- hold a surprise to move it: up, down, or onto another month ----------
   While it is held, the page is not redrawn (render waits) and the held card itself never leaves the page, because
   its touch events would end with it: the others make room around it. Anything that could swallow the finger's
   end (a second touch, a call, switching apps) also ends the move, so the page can't get stuck. */
let drag = null;
function holdToMove(el, c, ym) {
  let timer = 0, x0 = 0, y0 = 0;
  const off = () => { clearTimeout(timer); timer = 0; };
  const down = (x, y, touch) => { off(); if (drag) return; x0 = x; y0 = y; timer = setTimeout(() => { timer = 0; startMove(el, c, ym, x0, y0, touch); }, 420); };
  el.addEventListener("touchstart", e => e.touches.length > 1 || e.target.closest("audio,video") ? off() : down(e.touches[0].clientX, e.touches[0].clientY, true), { passive: true });
  // Not passive, and there before the finger is: Android decides at the first touch whether a page may keep it from scrolling.
  el.addEventListener("touchmove", e => { if (drag?.live) { if (e.cancelable) e.preventDefault(); } else if (timer && Math.hypot(e.touches[0].clientX - x0, e.touches[0].clientY - y0) > 9) off(); }, { passive: false });
  el.addEventListener("touchend", e => { if (drag?.live && e.cancelable) e.preventDefault(); }, { passive: false });
  for (const n of ["touchend", "touchcancel"]) el.addEventListener(n, off);
  el.addEventListener("mousedown", e => { if (e.button === 0 && !e.target.closest("audio,video")) down(e.clientX, e.clientY, false); });
  el.addEventListener("mousemove", e => { if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) off(); });
  el.addEventListener("mouseup", off);
  el.addEventListener("contextmenu", e => e.preventDefault()); el.addEventListener("dragstart", e => e.preventDefault());
}
function startMove(el, c, ym, x, y, touch) {
  if (!el.isConnected || sheetEl) return;
  const box = el.parentElement, id = el.dataset.b, others = monthsOf(c).filter(m => m !== ym);
  const tray = document.createElement("div"); tray.className = isAdvent(c) ? "tray many" : "tray"; if (look !== "wagner") tray.dataset.look = look;
  tray.innerHTML = `<p>${esc(tl("move.to", look))}</p><div>${others.map(m => `<span data-to="${m}">${esc(shortName(m))}</span>`).join("")}</div>`;
  const x1 = x, y1 = y, was = el.nextElementSibling; let over = null, raf = 0, shift = 0, moved = false;
  box.classList.add("sorting"); el.classList.add("held"); document.body.append(tray); $("#fab").hidden = true;
  navigator.vibrate?.(15);
  // the cards shrink to rows: scroll so that the held one stays under the finger
  const mid = () => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - shift; };
  scrollBy(0, mid() - y);
  const place = () => {
    over = document.elementsFromPoint(x, y).find(n => n.dataset?.to) || null;
    $$("[data-to]", tray).forEach(n => n.classList.toggle("on", n === over));
    if (!over && moved) for (;;) {
      const p = el.previousElementSibling, n = el.nextElementSibling;
      const pr = p?.dataset.b && p.getBoundingClientRect(), nr = n?.dataset.b && n.getBoundingClientRect();
      if (pr && y < pr.top + pr.height / 2) el.after(p); else if (nr && y > nr.top + nr.height / 2) el.before(n); else break;
    }
    shift = y - mid(); el.style.transform = `translateY(${over ? shift - 52 : shift}px) scale(${over ? .45 : 1.02})`; // small and above the finger, so the month stays in sight
  };
  const roll = () => { const edge = 90, top = innerHeight - tray.offsetHeight; const v = y < edge ? -8 : y > top - 50 && y < top ? 8 : 0; if (v) { scrollBy(0, v); place(); } raf = requestAnimationFrame(roll); };
  const move = e => { const p = e.touches ? e.touches[0] : e; if (e.cancelable) e.preventDefault(); x = p.clientX; y = p.clientY; moved ||= Math.hypot(x - x1, y - y1) > 12; place(); };
  const drop = e => { if (e.cancelable) e.preventDefault(); touch && !moved ? rest() : end(true); };
  // Let go without moving, or the phone took the finger away: the months stay, and a tap picks one.
  const rest = () => {
    if (!drag?.live) return;
    drag.live = false; el.parentElement?.insertBefore(el, was); cancelAnimationFrame(raf); el.style.transform = ""; on.slice(0, 4).forEach(([n, f]) => removeEventListener(n, f)); addEventListener("click", pick, true);
  };
  const pick = e => { mute(e); over = e.target.closest?.("[data-to]"); end(!!over); };
  const cancel = () => end(false), hide = () => { if (document.hidden) end(false); };
  const on = [[touch ? "touchmove" : "mousemove", move], [touch ? "touchend" : "mouseup", drop], ["touchcancel", rest], ["touchstart", cancel], ["blur", cancel], ["pagehide", cancel]];
  on.forEach(([n, f]) => addEventListener(n, f, { passive: false })); document.addEventListener("visibilitychange", hide);
  const mute = e => { e.stopPropagation(); e.preventDefault(); };
  // The phone's own long press comes a moment after ours and hits whatever lies under the held card: no menu, no marked text, no dragged picture.
  const own = ["contextmenu", "selectstart", "dragstart"]; own.forEach(n => addEventListener(n, mute, true)); getSelection()?.removeAllRanges(); document.documentElement.classList.add("moving");
  if (!touch) addEventListener("click", mute, true); // letting go of the mouse is no click
  drag = { live: true, again: false, stop: cancel }; place(); roll();
  function end(ok) {
    if (!drag) return;
    const to = ok && over?.dataset.to, order = $$("[data-b]", box).map(n => n.dataset.b);
    drag = null; removeEventListener("click", pick, true); setTimeout(() => { removeEventListener("click", mute, true); own.forEach(n => removeEventListener(n, mute, true)); document.documentElement.classList.remove("moving"); }, 50); cancelAnimationFrame(raf); on.forEach(([n, f]) => removeEventListener(n, f)); document.removeEventListener("visibilitychange", hide);
    tray.remove(); box.classList.remove("sorting"); el.classList.remove("held"); el.style.transform = "";
    const m = view.key === `month:${c.id}:${ym}` && view.month;
    if (ok && m) {
      if (to) moveTo(c, ym, to, m, id);
      else { const was = m.blocks.map(b => b.id).join(), at = b => { const i = order.indexOf(b.id); return i < 0 ? 1e3 : i; }; m.blocks.sort((a, b) => at(a) - at(b)); if (m.blocks.map(b => b.id).join() !== was) store.saveMonth(c.id, ym, m).catch(sorry); }
    }
    render();
    $(`[data-b="${id}"]`)?.scrollIntoView({ block: "nearest" });
  }
}
async function moveTo(c, from, to, m, id) {
  const b = m.blocks.find(x => x.id === id), name = monthName(to); if (!b) return;
  if (b.file) { toast(tl("move.now", look, { month: name })); clearTimeout(toastT); }
  try {
    const target = await store.readMonth(c.id, to);
    if (target.blocks.length >= MAXB) return toast(tl("month.full", look));
    await store.moveGift(c.id, from, to, target, b); push.filled(c, { [to]: true });
    toast(tl("move.done", look, { month: name }), t("move.see"), () => go(`c-${c.id}-${to}`));
  } catch (e) { sorry(e); }
}

// Holding a finger on a window, a button or a drawing must not open the browser's menu for pictures
addEventListener("contextmenu", e => { if (e.target.closest?.("button,.lintel,.street,.mini")) e.preventDefault(); });

/* what a surprise looks like */
const safeUrl = u => { u = (u || "").trim(); if (!u) return ""; if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = `https://${u}`; try { const p = new URL(u); return /^https?:$/.test(p.protocol) ? p.href : ""; } catch { return ""; } };
const p = (s, cls = "") => s ? `<p class="${cls}">${esc(s)}</p>` : "";
const h = s => s ? `<h2>${esc(s)}</h2>` : "";
/** Where something is: { name, url }. A map link may sit in its own field or, in older entries, in the text. */
function placeOf(b) {
  const raw = b.place || "", found = raw.match(/https?:\/\/\S+/)?.[0], url = safeUrl(b.map || found);
  return { url, name: (found ? raw.replace(found, " ") : raw).replace(/\s+/g, " ").replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, "") || (url ? placeName(url) : "") };
}
const isMap = u => /^https:\/\/((www\.)?google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl\/|goo\.gl\/maps|g\.co\/kgs|maps\.apple\.com|(www\.)?openstreetmap\.org)/i.test(u);
/** The name a long map address carries, or "" (short links carry none). */
function placeName(url) {
  try {
    const u = new URL(url), q = k => u.searchParams.get(k);
    const s = decodeURIComponent((u.pathname.match(/\/maps\/(?:place|search)\/([^/@]+)/) || [])[1] || "").replace(/\+/g, " ") || q("query") || q("name") || q("q") || q("destination") || q("daddr") || "";
    return /[a-zà-ž]{3}/i.test(s) && !/^https?:/.test(s) ? s.trim().slice(0, 160) : ""; // coordinates are no name
  } catch { return ""; }
}
/** Short links only tell Fensterl's sender where they lead (tools/sender). */
const lookUp = url => SERVICE ? fetch(`${SERVICE}?place=${encodeURIComponent(url)}`).then(r => r.json()).then(d => String(d.name || "").slice(0, 160)).catch(() => "") : Promise.resolve("");
const placeLine = b => { const { name, url } = placeOf(b); return url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name || t("t.map"))}</a>` : esc(name); };
const facts = b => { const d = [b.date && fmt(day(b.date), { weekday: "long", day: "numeric", month: "long" }), b.time].filter(Boolean).map(esc), w = placeLine(b); if (w) d.push(w); return d.length ? `<p class="facts">${d.map(x => `<span>${x}</span>`).join("")}</p>` : ""; };
const slot = f => f ? `<div class="slot" data-f="${esc(f.id)}"></div>` : "";
const gift = b => ({
  note: () => `<article class="letter">${h(b.title)}${p(b.text, "body")}</article>`,
  poem: () => `<article class="poem">${h(b.title)}${p(b.poem, "body")}${p(b.by, "muted")}</article>`,
  photo: () => `<figure>${slot(b.file)}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>`,
  ticket: () => `<article class="tix">${h(b.what || t("t.ticket"))}${facts(b)}${p(b.more, "body")}${slot(b.file)}</article>`,
  plan: () => `<article class="plan">${h(b.do || t("t.plan"))}${facts(b)}${p(b.more, "body")}</article>`,
  link: () => `<article class="letter">${h(b.title)}${p(b.why, "body")}${safeUrl(b.url) ? `<a class="btn alt" href="${esc(safeUrl(b.url))}" target="_blank" rel="noopener noreferrer">${esc(t("t.link"))}</a>` : ""}</article>`,
}[b.type]?.() ?? "");

function fillFiles(c, ym, m, root) {
  $$("[data-f]", root).forEach(el => {
    const f = m.blocks.find(b => b.file?.id === el.dataset.f)?.file; if (!f) return;
    const load = () => store.fileUrl(c.id, ym, f).then(u => { el.replaceChildren(fileEl(f, u)); }, () => {
      const b = Object.assign(document.createElement("button"), { className: "text", textContent: t("t.missing") });
      b.onclick = e => { e.stopPropagation(); load(); }; el.replaceChildren(b);
    });
    load();
  });
}
function fileEl(f, url) {
  const kind = f.type.split("/")[0];
  if (kind === "image") return Object.assign(new Image(), { src: url, alt: "" });
  if (kind === "video" || kind === "audio") return Object.assign(document.createElement(kind), { src: url, controls: true, playsInline: true, preload: "metadata" });
  return Object.assign(document.createElement("a"), { className: "btn", href: url, download: f.name, textContent: t("t.open") });
}

/* ---------- adding and changing a surprise ---------- */
/* ---------- shared into Fensterl from another app (Android, installed) ----------
   sw.js puts it into the cache "fl-shared" and opens #shared, where we ask which month it goes into. */
let shared = null, incoming = null; // what was shared: [{ block, raw? }]; and where it was put: { key, items }
async function readShared() {
  const c = await caches.open("fl-shared"), get = k => c.match(new URL(`shared/${k}`, location.href.split(/[?#]/)[0]).href);
  const d = await get("list").then(r => r?.json()); if (!d) return [];
  const id = () => Math.random().toString(36).slice(2, 12), words = [d.title, d.text].map(s => s.trim()).filter((s, i, l) => s && l.indexOf(s) === i).join("\n");
  if (d.files.length) return Promise.all(d.files.slice(0, 10).map(async (f, i) => {
    const pdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name), say = d.files.length === 1 && d.text.trim();
    return { block: { id: id(), type: pdf ? "ticket" : "photo", ...(say ? { [pdf ? "more" : "caption"]: say.slice(0, 160) } : {}) }, raw: new File([await (await get(i)).blob()], f.name, { type: f.type }) };
  }));
  const url = safeUrl(d.url) || (words.match(/https?:\/\/\S+/) || [])[0];
  if (!url) return words ? [{ block: { id: id(), type: "note", text: words.slice(0, 8000) } }] : [];
  if (isMap(url)) { const w = placeOf({ place: words.replace(/https?:\/\/\S+/g, "").trim().split("\n")[0], map: url }); return [{ block: { id: id(), type: "plan", map: url, place: w.name } }]; }
  const title = words.replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").replace(/[\s:–-]+$/, "").trim();
  return [{ block: { id: id(), type: "link", url, ...(title ? { title: title.slice(0, 160) } : {}) } }];
}
function pageShared() {
  if (!shared) {
    pageNote("", t("loading"));
    return void readShared().catch(e => { console.warn(e); return []; }).then(l => { shared = l; render(); });
  }
  if (!shared.length) { shared = null; toast(t("shared.none")); return go("", true); }
  const to = cals.filter(edits), one = shared[0], b = one.block;
  const what = shared.length > 1 ? t("shared.files", { n: shared.length }) : one.raw?.name || b.title || b.text || b.place || b.url || b.map;
  draw(`${head("", brand)}<div class="col shared"><p class="what">${ico(b.type)}<span>${esc(what)}</span></p>
    ${to.length ? `<h1>${esc(t("shared.where"))}</h1>${to.map(c => `<section><h2>${esc(tl("home.for", lookOf(c), { name: c.to }))}</h2><div class="pickm ${isAdvent(c) ? "many" : ""}">${monthsOf(c).map(m => `<button class="chip" data-c="${c.id}" data-m="${m}" aria-label="${esc(monthName(m))}">${esc(isDoor(m) ? shortName(m) : monthName(m))}</button>`).join("")}</div></section>`).join("")}`
      : `<p>${esc(t(store.me.guest ? "shared.guest" : "shared.first"))}</p>`}</div>`);
  if (!to.length && !store.me.guest) fab(t("home.new"), newCalendar);
  $$("[data-m]").forEach(x => x.onclick = () => {
    incoming = { key: `month:${x.dataset.c}:${x.dataset.m}`, items: shared }; shared = null; caches.delete("fl-shared");
    history.replaceState(null, "", `#c-${x.dataset.c}`); go(`c-${x.dataset.c}-${x.dataset.m}`);
  });
}
/** Opens what was shared in the editor; several files go in one after the other. */
async function putIncoming(c, ym) {
  const { items, key } = incoming; incoming = null;
  if (items.length === 1) return editGift(c, ym, items[0].block, true, items[0].raw);
  let n = 0;
  for (const { block, raw } of items) {
    toast(t("shared.adding", { n: n + 1, all: items.length })); clearTimeout(toastT);
    try {
      block.file = await bring(c, ym, raw, block.type);
      const m = view.key === key ? view.month : await store.readMonth(c.id, ym);
      if (m.blocks.length >= MAXB) { toast(tl("month.full", look)); return; }
      m.blocks.push(block); await store.addGift(c.id, ym, m, block); n++;
    } catch (e) { console.warn(e); }
  }
  toast(n === items.length ? t("shared.added", { n }) : t("shared.partly", { n, all: items.length }), "OK", () => {});
}
/** Prepares and uploads a file, and gives photos the small copy for their window. */
async function bring(c, ym, raw, type, progress) {
  const ready = await prepare(raw), thumb = type === "photo" && await small(ready), file = await store.upload(c.id, ym, ready, progress);
  return thumb ? { ...file, thumb } : file;
}

function editGift(c, ym, block, isNew, given) {
  const b = structuredClone(block), key = `month:${c.id}:${ym}`;
  let file = b.file || null, busy = false, map = "", badMap = false;
  if ("place" in b || b.map) { const w = placeOf(b); map = w.url; b.place = w.name; }
  const label = k => t(`f.${k}`);
  const field = (k, pill) => {
    const area = k.endsWith("*"); if (area) k = k.slice(0, -1);
    const a = `id="g-${k}" data-k="${k}" placeholder="${esc(label(k))}" aria-label="${esc(label(k))}"${pill ? ' class="pill" autocomplete="off"' : ""}`;
    if (k === "file") return `<div class="drop"><span id="g-status"></span><input id="g-file" type="file" aria-label="${esc(t(b.type === "photo" ? "f.pickPhoto" : "f.pickTicket"))}" accept="${b.type === "photo" ? FILES[/^audio/.test((given || file)?.type) ? "sound" : "photo"] : "application/pdf,image/*"}"></div>`;
    if (area) return `<textarea ${a} rows="${/poem|text/.test(k) ? 6 : 2}" maxlength="8000">${esc(b[k])}</textarea>`;
    if (/date|time/.test(k)) return `<label class="pill when"><span></span><input ${a} type="${k}" ${k === "date" ? `min="${ym.slice(0, 7)}-01"` : ""} value="${esc(b[k])}"></label>`; // the browser would write it its own way
    const type = k === "url" ? "url" : "text";
    return `<input ${a} type="${type}" maxlength="${/^(url|place)$/.test(k) ? 2000 : 160}" value="${esc(b[k])}">`;
  };
  // What, when and where are one sentence; its wording is in i18n.js
  const sentence = names => `<p class="sentence">${t(`say.${b.type}`).split(/(\{\w+\})/).filter(x => x.trim()).map(x => names.includes(x.slice(1, -1)) ? field(x.slice(1, -1), true) : `<span>${esc(x.trim())}</span>`).join("")}</p>
      <p class="mapped" id="g-map" hidden>${ico("link")}<input id="g-link" type="url" inputmode="url" maxlength="2000" autocomplete="off" aria-label="${esc(t("f.mapped"))}" placeholder="${esc(t("f.mapped"))}">${iconBtn("close", t("remove"), 'type="button" id="g-unmap"')}</p>`;
  sheet(`<form class="fields" id="gift" novalidate>${KINDS[b.type].map(k => k.includes(",") ? sentence(k.split(",")) : field(k)).join("")}
    <div class="acts">${isNew ? "" : iconBtn("bin", t("remove"), 'type="button" id="g-del"') + iconBtn("up", t("up"), 'type="button" id="g-up"') + iconBtn("down", t("down"), 'type="button" id="g-down"') + iconBtn("move", tl("move.other", look), 'type="button" id="g-move" aria-expanded="false" aria-controls="g-to"')}<button class="btn" id="g-save">${esc(t("save"))}</button></div>
    ${isNew ? "" : `<div id="g-to" class="pickm ${isAdvent(c) ? "many" : ""}" hidden>${monthsOf(c).filter(m => m !== ym).map(m => `<button type="button" class="chip" data-m="${m}" aria-label="${esc(monthName(m))}">${esc(isDoor(m) ? shortName(m) : monthName(m))}</button>`).join("")}</div>`}</form>`, s => {
    const btn = $("#g-save", s), status = $("#g-status", s);
    const read = () => { $$("[data-k]", s).forEach(i => { const x = i.value.trim(); if (x) b[i.dataset.k] = x; else delete b[i.dataset.k]; }); if (file) b.file = file; if (map) b.map = map; else delete b.map; return b; };
    const whens = $$(".when", s), when = () => whens.forEach(l => { const i = $("input", l), v = i.value; l.classList.toggle("none", !v); $("span", l).textContent = !v ? label(i.dataset.k) : i.type === "date" ? fmt(day(v), { weekday: "short", day: "numeric", month: "long" }) : v; });
    whens.forEach(l => { const i = $("input", l); i.onclick = () => { try { i.showPicker(); } catch { /* then it is typed */ } }; });
    const check = () => { read(); when(); btn.disabled = busy || badMap || !Object.keys(b).some(k => !["id", "type", "win"].includes(k)) || (b.type === "link" && !safeUrl(b.url)) || (b.type === "photo" && !file); };
    const showFile = () => { if (status) status.innerHTML = file ? `${/^data:image\/jpeg;base64,/.test(file.thumb) ? `<img src="${esc(file.thumb)}" alt="">` : ""}<b>${esc(file.name)}</b>` : `${ico(b.type)}${esc(t(b.type === "photo" ? "f.pickPhoto" : "f.pickTicket"))}<small>${esc(t("f.size"))}</small>`; };
    showFile(); check();
    s.addEventListener("input", check);
    const place = $("#g-place", s);
    if (place) { // a pasted map link turns into the name of the place, linked
      const link = $("#g-link", s), show = () => { $("#g-map", s).hidden = !map; link.value = map; badMap = false; place.placeholder = t(map ? "f.placeName" : "f.place"); };
      const resolve = async () => { if (place.value || !map) return; const url = map; place.placeholder = t("f.placeLook"); const name = await lookUp(url); if (!place.isConnected || map !== url) return; if (name && !place.value) place.value = name; show(); check(); };
      const take = () => { if (!/https?:\/\//.test(place.value)) return; const w = placeOf({ place: place.value }); if (!w.url) return; map = w.url; place.value = w.name; show(); check(); resolve(); };
      place.addEventListener("input", take); show(); resolve();
      link.addEventListener("input", () => { map = /^\S+\.\S+$/.test(link.value.trim()) ? safeUrl(link.value) : ""; badMap = !map && !!link.value.trim(); });
      link.addEventListener("change", () => { if (!badMap) { show(); check(); resolve(); } });
      $("#g-unmap", s).onclick = () => { map = ""; show(); check(); };
    }
    if (isNew && !status) $("input,textarea", s).focus();
    const pick = $("#g-file", s);
    const take = async raw => {
      busy = true; check();
      const progress = n => { status.textContent = t("f.uploading", { n: Math.round(n * 100) }); };
      progress(0);
      try { file = await bring(c, ym, raw, b.type, progress); }
      catch (e) { e.known ? toast(e.message) : sorry(e); }
      busy = false; pick.value = ""; showFile(); check();
    };
    if (pick) pick.onchange = () => pick.files[0] && take(pick.files[0]);
    if (given) take(given);
    // Changes go into the latest version of the month, which may have moved on while the sheet was open.
    const change = (fn, added) => {
      const m = view.key === key && view.month; if (!m) return closeSheet();
      const at = m.blocks.findIndex(x => x.id === b.id);
      fn(m.blocks, at); if (added?.win) chooseWindow(m.blocks, added.id); closeSheet(); render();
      const save = () => (added && !added.win ? store.addGift(c.id, ym, m, added) : store.saveMonth(c.id, ym, m)).catch(() => toast(t("err.save"), t("retry"), save));
      save();
    };
    const move = d => change((l, i) => { const j = i + d; if (i >= 0 && l[j]) { [l[i], l[j]] = [l[j], l[i]]; } });
    $("#gift", s).onsubmit = e => { e.preventDefault(); check(); if (!btn.disabled) isNew ? change(l => l.push(b), b) : change((l, i) => i < 0 ? l.push(b) : l.splice(i, 1, b)); };
    $("#g-up", s)?.addEventListener("click", () => move(-1));
    $("#g-down", s)?.addEventListener("click", () => move(1));
    $("#g-move", s)?.addEventListener("click", e => { const to = $("#g-to", s); to.hidden = !to.hidden; e.currentTarget.setAttribute("aria-expanded", !to.hidden); if (!to.hidden) to.scrollIntoView({ block: "nearest" }); });
    $$("#g-to [data-m]", s).forEach(x => x.onclick = () => { // what was changed in the sheet goes along
      const m = view.key === key && view.month; if (busy || !m) return; check();
      const at = m.blocks.findIndex(y => y.id === b.id); if (at < 0) return closeSheet();
      if (!btn.disabled) m.blocks[at] = b;
      closeSheet(); render(); moveTo(c, ym, x.dataset.m, m, b.id);
    });
    $("#g-del", s)?.addEventListener("click", () => {
      let was = 0;
      change((l, i) => { was = i; if (i >= 0) l.splice(i, 1); });
      toast(t("b.removed"), t("undo"), () => change(l => l.splice(was, 0, block)));
    });
  });
}

/** A little copy for the window, kept with the month itself so that it stays as locked as the month. */
async function small(file) {
  const bmp = file.type.startsWith("image/") && await createImageBitmap(file).catch(() => null);
  if (!bmp) return "";
  const c = document.createElement("canvas"), s = Math.max(300 / bmp.width, 410 / bmp.height); c.width = 300; c.height = 410;
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 300, 410); x.drawImage(bmp, (300 - bmp.width * s) / 2, (410 - bmp.height * s) / 2, bmp.width * s, bmp.height * s);
  return c.toDataURL("image/jpeg", .72);
}
const oops = k => Object.assign(new Error(t(k)), { known: true });
/** Phone photos are scaled down before upload; tickets, sound and video stay as they are. */
async function prepare(file) {
  const type = file.type || { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", heic: "image/heic" }[file.name.split(".").pop().toLowerCase()] || "";
  let out = new File([file], file.name, { type });
  if (type.startsWith("image/") && type !== "image/gif") {
    const bmp = await createImageBitmap(file).catch(() => null);
    if (!bmp) throw oops(/hei[cf]/.test(type) ? "f.heic" : "f.badType");
    const s = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    if (s < 1 || file.size > 600e3 || !store.SAFE.test(type)) {
      const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise(r => c.toBlob(r, "image/jpeg", .84));
      if (blob && (blob.size < file.size || !store.SAFE.test(type))) out = new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
    }
  }
  if (!store.SAFE.test(out.type)) throw oops("f.badType");
  if (out.size > store.MAX_FILE) throw oops("f.tooBig");
  return out;
}

/* ---------- sheets: swipe down, tap outside or Esc closes ---------- */
let sheetEl = null, sheetBack = null;
function sheet(html, wire) {
  const from = sheetEl ? sheetBack : document.activeElement;
  closeSheet(); sheetBack = from;
  sheetEl = document.createElement("div"); sheetEl.className = "sheet-wrap"; if (look !== "wagner" && !/id="new"|class="looks"/.test(html)) sheetEl.dataset.look = look; // the small houses bring their own colours
  sheetEl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="sr" data-close>${esc(t("close"))}</button><span class="grip"></span>${html}</div>`;
  document.body.append(sheetEl); document.documentElement.classList.add("sheet-open");
  const s = $(".sheet", sheetEl);
  sheetEl.addEventListener("click", e => { if (e.target === sheetEl || e.target.closest("[data-close]")) closeSheet(); });
  let y0 = null, dy = 0;
  s.addEventListener("touchstart", e => { y0 = s.scrollTop <= 0 && !e.target.closest("textarea,.chips") ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  s.addEventListener("touchmove", e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); s.style.transform = dy > 6 ? `translateY(${dy}px)` : ""; }, { passive: true });
  s.addEventListener("touchend", () => { if (y0 !== null && dy > 90) closeSheet(); else s.style.transform = ""; });
  wire?.(s);
  if (!s.contains(document.activeElement)) $("[data-close]", s).focus({ preventScroll: true });
}
function closeSheet() { if (!sheetEl) return; sheetEl.remove(); sheetEl = null; document.documentElement.classList.remove("sheet-open"); if (sheetBack?.isConnected && sheetBack.tagName === "BUTTON") sheetBack.focus({ preventScroll: true }); }
addEventListener("keydown", e => {
  if (!sheetEl) return;
  if (e.key === "Escape") return closeSheet();
  if (e.key !== "Tab") return;
  const f = $$("button,input,select,textarea,a[href]", sheetEl).filter(x => !x.disabled), a = document.activeElement;
  if (e.shiftKey && a === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); }
});
function ask(text, yes, run) {
  sheet(`<p class="ask">${esc(text)}</p><div class="acts"><button class="btn alt" data-close>${esc(t("cancel"))}</button><button class="btn" id="yes">${esc(yes)}</button></div>`, s => { $("#yes", s).onclick = () => { closeSheet(); run(); }; });
}

/* ---------- menu, theme, install ---------- */
const media = matchMedia("(prefers-color-scheme: dark)");
const dark = () => (document.documentElement.dataset.theme || (media.matches ? "dark" : "light")) === "dark";
let installEvt = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const isAndroid = /Android/.test(navigator.userAgent);
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; offerInstall(); });
addEventListener("appinstalled", () => { installEvt = null; ls.set("fl-install", "1"); if (sheetEl && $("#inst", sheetEl)) closeSheet(); });
const installHow = () => t(isIOS ? "install.ios" : "install.android");
/** Offered once, a moment after someone is in. Not to guests on an iPhone: there the installed app starts
    with empty storage, so they would lose their calendar. */
function offerInstall() {
  if (store.demo || standalone() || ls.get("fl-install") || !cals?.length || sheetEl || document.hidden) return;
  if (!installEvt && !(isIOS && !store.me?.guest) && !(isAndroid && waited)) return;
  if (/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
  ls.set("fl-install", "1");
  sheet(`<div class="inst"><img src="icon-192.png?v=4" alt="" width="72" height="72"><p><b>${esc(t("install.offer"))}</b><br>${esc(installEvt ? t("install.why") : installHow())}</p></div>
    <div class="acts"><button class="btn alt" data-close>${esc(t(installEvt ? "install.later" : "install.ok"))}</button>${installEvt ? `<button class="btn" id="inst">${esc(t("install.do"))}</button>` : ""}</div>`, s => $("#inst", s)?.addEventListener("click", () => { const e = installEvt; closeSheet(); e.prompt(); }));
}
/** In the installed app: whether it may send notifications. Asked once, and only here does the phone itself ask. */
function offerNotify() {
  if (!standalone() || !push.undecided() || !cals?.length || sheetEl || document.hidden || pre) return;
  if (/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
  const makes = cals.some(edits), gets = cals.some(c => !edits(c));
  sheet(`<div class="inst"><img src="icon-192.png?v=4" alt="" width="72" height="72"><p><b>${esc(t("notify.offer"))}</b><br>${esc([gets && t("notify.gets"), makes && t("notify.makes")].filter(Boolean).join(" "))}</p></div>
    <div class="acts"><button class="btn alt" data-close>${esc(t("install.later"))}</button><button class="btn" id="bell">${esc(t("notify.do"))}</button></div>`, s => { $("#bell", s).onclick = () => { closeSheet(); notifyOn(); }; });
  push.later(); // it stays in the menu
}
const notifyOn = () => push.turnOn(cals || []).then(ok => toast(t(ok ? "notify.isOn" : "notify.denied"), "OK", () => {}), sorry);
let waited = false; // some Android browsers never offer it themselves, so after a while explain it instead
setInterval(() => { offerInstall(); offerNotify(); }, 2500); setTimeout(() => { waited = true; }, 9000);
function openMenu() {
  const me = store.me;
  sheet(`<div class="who">${avatar(me, "big")}<span class="grow"><b>${esc(me.name)}</b><i>${esc(me.guest ? t("menu.guest") : me.email)}</i></span></div>
    <div class="menu">${me.guest ? `<button data-m="keep">${esc(t("menu.keep"))}</button>` : ""}
    ${push.available() ? `<button data-m="notify">${esc(t(push.isOn() ? "notify.off" : "notify.on"))}</button>` : ""}
    ${!standalone() && (installEvt || isIOS || isAndroid) ? `<button data-m="install">${esc(t("install.menu"))}</button>` : ""}
    <button data-m="theme">${esc(t(dark() ? "theme.light" : "theme.dark"))}</button><button data-m="lang">${esc(t("lang.switch"))}</button>
    <button data-m="imprint">${esc(t("legal.imprint"))}</button><button data-m="privacy">${esc(t("legal.privacy"))}</button><button data-m="out">${esc(t("menu.out"))}</button></div>`, s => {
    const act = {
      theme() { const v = dark() ? "light" : "dark"; document.documentElement.dataset.theme = v; ls.set("fl-theme", v); },
      lang() { setLang(lang === "de" ? "en" : "de"); render(); },
      notify: () => push.isOn() ? push.turnOff().then(() => toast(t("notify.isOff")), sorry) : notifyOn(),
      imprint: () => go("imprint"), privacy: () => go("privacy"),
      install: () => installEvt ? installEvt.prompt() : toast(installHow(), "OK", () => {}),
      out: () => me.guest ? ask(t("menu.outGuest"), t("menu.out"), leaveApp) : leaveApp(),
      keep: () => store.keepWithGoogle().then(() => { toast(t("menu.kept")); cals?.forEach(store.syncMe); render(); }, e => /credential-already|email-already/.test(e.code) ? toast(t("menu.inUse")) : /popup-closed|cancelled/.test(e.code) || sorry(e)),
    };
    $$("[data-m]", s).forEach(b => b.onclick = () => { closeSheet(); act[b.dataset.m](); });
  });
}
const leaveApp = async () => { ls.set("fl-last", null); if (push.isOn()) await push.turnOff().catch(() => {}); store.signOut().then(() => go("", true)).catch(sorry); };

/* ---------- start ---------- */
let uid;
function onUser() {
  known = true;
  const me = store.me;
  if (me?.uid !== uid) {
    uid = me?.uid; stopCals?.(); stopCals = null; cals = null; view.stop?.(); view = {}; loadFailed = false;
    if (me) {
      const boot = !hash() && ls.get("fl-last"); let first = true;
      stopCals = store.watchCalendars(l => {
        cals = l;
        if (first) { first = false; if (boot && !hash() && calById(boot)) history.pushState(null, "", `#c-${boot}`); l.filter(mine).forEach(store.syncMe); }
        push.refresh(l);
        render();
      }, e => { console.warn(e); loadFailed = true; render(); });
    }
  }
  render();
}
// A window that comes due while the page is open unlocks by itself; coming back to the app refreshes the day count.
let minute = "";
function tick() { const n = new Date(store.now()), k = n.toDateString() + n.getHours(); if (minute && k !== minute && !sheetEl) render(); minute = k; }
setInterval(tick, 20000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });

if (hash() !== "shared" && !store.demo) globalThis.caches?.delete("fl-shared").catch(() => {}); // something shared but never placed
push.find().then(() => push.refresh(cals));
store.demo?.init({ render, go, onUser, toast });
render();
if (store.ready) store.start(onUser).catch(e => { console.warn(e); pageNote(t("err.generic"), t("err.offline")); });

if ("serviceWorker" in navigator && !store.demo) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  navigator.serviceWorker.addEventListener("message", e => {
    if (e.data?.type === "open") return go(e.data.hash); // a notification was tapped
    if (e.data?.type === "fensterl-updated") toast(t("app.updated"), t("app.reload"), () => location.reload()); });
  navigator.serviceWorker.startMessages?.();
}
