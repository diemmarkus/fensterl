// Everything that touches Firebase. app.js only knows the functions below; the click-through demo
// (tools/demo) replaces this file with one that keeps its data in the browser.
//
// calendars/{id}                    names, greeting, opens: {"2027-01": Timestamp}, members, adminUids, seen, style
// calendars/{id}/keys/admin          the admin code. Only the creator can read it: it must never go on the calendar itself
// {ym} is a month, "2027-01", or in an Advent calendar a day, "2027-12-05". The rules treat both alike.
// calendars/{id}/months/{ym}        headline, blocks[], files: {fileId: {n, at}}  (locked by firestore.rules)
// calendars/{id}/dates/{ym}          events[] with only id, date and time. Members can read these at any time
// calendars/{id}/months/{ym}/parts  the bytes of photos and tickets: Firebase's file storage needs the paid plan
import { firebaseConfig, EMULATOR } from "./firebase-config.js?v=41";

const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
const PART = 900 * 1024;               // a Firestore document holds up to 1 MB
export const MAX_FILE = 10 * 1024 * 1024;
export const ready = !!firebaseConfig.apiKey;
export const demo = null;
export const now = () => Date.now();

let A, F, auth, db;
export let me = null;

const col = (...p) => F.collection(db, ...p);
const doc = (...p) => F.doc(db, ...p);
const ms = v => v?.toMillis?.() ?? v;
const msMap = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, ms(v)]));

function setMe(u) {
  me = u && {
    uid: u.uid, guest: u.isAnonymous, email: u.email || "",
    name: (u.displayName || "").trim(),
    photo: u.isAnonymous ? "" : u.photoURL || u.providerData?.find(p => p?.photoURL)?.photoURL || "",
  };
}

/** Before it says who is signed in, Firebase asks its server about them and waits up to a minute for the answer. On a stalled
    connection the app would not start that long, so while starting we give up after a few seconds; Firebase then goes on with what the phone knows. */
function impatient() {
  const real = globalThis.fetch;
  const quick = (url, o = {}) => /accounts:lookup|securetoken\./.test(url?.url || url) ? real(url, { ...o, signal: AbortSignal.timeout(4000) }) : real(url, o);
  globalThis.fetch = quick;
  return () => { if (globalThis.fetch === quick) globalThis.fetch = real; };
}

export async function start(onUser) {
  let App;
  [App, A, F] = await Promise.all(["app", "auth", "firestore"].map(n => import(`${SDK}firebase-${n}.js`)));
  const fb = App.initializeApp(firebaseConfig);
  const patient = impatient();
  auth = A.initializeAuth(fb, {
    persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence, A.browserSessionPersistence],
  });
  try { db = F.initializeFirestore(fb, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
  catch { db = F.getFirestore(fb); }
  if (EMULATOR) {
    A.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    F.connectFirestoreEmulator(db, "127.0.0.1", 8080);
    window.__google = name => A.signInWithCredential(auth, A.GoogleAuthProvider.credential(JSON.stringify({ sub: name, email: `${name}@example.com`, email_verified: true, name })));
  }
  A.onAuthStateChanged(auth, u => { patient(); setMe(u); onUser(); });
}

export async function signInGoogle() {
  const provider = new A.GoogleAuthProvider(), helper = A.browserPopupRedirectResolver;
  try { await A.signInWithPopup(auth, provider, helper); }
  catch (e) {
    if (/popup-blocked|operation-not-supported/.test(e.code)) return A.signInWithRedirect(auth, provider, helper);
    if (!/popup-closed|cancelled-popup/.test(e.code)) throw e;
  }
}
export async function signInGuest(name) {
  const { user } = await A.signInAnonymously(auth);
  await A.updateProfile(user, { displayName: name });
  setMe(user);
}
/** A guest becomes a Google user and keeps their calendars. */
export async function keepWithGoogle() {
  const { user } = await A.linkWithPopup(auth.currentUser, new A.GoogleAuthProvider(), A.browserPopupRedirectResolver);
  const g = user.providerData.find(p => p.providerId === "google.com");
  if (g) await A.updateProfile(user, { displayName: user.displayName || g.displayName, photoURL: g.photoURL });
  await user.getIdToken(true);
  setMe(user);
}
/** Proves to the sender who is asking. Valid for an hour at most. */
export const token = () => auth.currentUser.getIdToken();
export const signOut = () => A.signOut(auth);

const calOf = d => { const c = d.data(); return { id: d.id, ...c, opens: msMap(c.opens), seen: msMap(c.seen) }; };
const myEntry = () => ({ name: me.name.split(/\s+/)[0] || "?", ...(me.photo ? { photo: me.photo } : {}) });

export function watchCalendars(cb, fail) {
  return F.onSnapshot(F.query(col("calendars"), F.where("memberUids", "array-contains", me.uid)), { includeMetadataChanges: true }, s => {
    if (s.empty && s.metadata.fromCache) return; // not known yet
    cb(s.docs.map(calOf).sort((a, b) => b.createdAt - a.createdAt));
  }, fail);
}
/** One month. `fail` is also what a recipient gets while the month is still shut.
    The server can judge the time by when this connection was opened, so an app left open over midnight
    would stay locked out: after a refusal we reconnect and ask once more. */
export function watchMonth(id, ym, cb, fail) {
  let off = false, stop = null, again = true;
  const begin = () => {
    stop = F.onSnapshot(doc("calendars", id, "months", ym), d => d.exists() && cb(d.data()), async e => {
      if (off) return;
      if (!again || e.code !== "permission-denied") return fail(e);
      again = false;
      await F.disableNetwork(db); await F.enableNetwork(db);
      if (!off) begin();
    });
  };
  begin();
  return () => { off = true; stop?.(); };
}
export const watchMonths = (id, cb, fail) => F.onSnapshot(col("calendars", id, "months"), s => cb(Object.fromEntries(s.docs.map(d => [d.id, d.data()]))), fail);

function rid(n, a = "abcdefghijkmnpqrstuvwxyz23456789") { let s = ""; for (const x of crypto.getRandomValues(new Uint8Array(n))) s += a[x % a.length]; return s; }
const newCode = () => rid(10, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");

export async function createCalendar({ to, style, months, opens }) {
  const id = rid(20), code = newCode(), t = d => F.Timestamp.fromMillis(d);
  await F.setDoc(doc("calendars", id), {
    to, style, message: "", code, createdBy: me.uid, createdAt: Date.now(), seen: {},
    opens: Object.fromEntries(months.map(m => [m, t(opens[m])])),
    memberUids: [me.uid], members: { [me.uid]: myEntry() },
  });
  await F.setDoc(doc("codes", code), { calId: id });
  for (let i = 0; i < months.length; i += 12) { // 24 doors in one go could be more than the rules may check at once
    const b = F.writeBatch(db);
    for (const m of months.slice(i, i + 12)) b.set(doc("calendars", id, "months", m), { headline: "", blocks: [], files: {} });
    await b.commit();
  }
  return id;
}
export const updateCalendar = (id, patch) => F.updateDoc(doc("calendars", id), patch);
export const saveMonth = (id, ym, { headline, blocks }) => {
  saveDates(id, ym, blocks);
  return F.updateDoc(doc("calendars", id, "months", ym), { headline, blocks });
};
/** Appends one surprise. Safe even if this phone has not yet heard of others added elsewhere. */
export const addGift = (id, ym, month, gift) => {
  saveDates(id, ym, month.blocks);
  return F.updateDoc(doc("calendars", id, "months", ym), { blocks: F.arrayUnion(gift) });
};
/** Puts a surprise into another month. Its file moves along, since each month's files are locked with it. */
export async function moveGift(id, from, to, target, { win, ...gift }) { // chosen for the old window, not for the new one
  const f = gift.file;
  if (f) {
    await F.updateDoc(doc("calendars", id, "months", to), { [`files.${f.id}`]: { n: f.n, at: Date.now() } });
    for (let i = 0; i < f.n; i++) await F.setDoc(doc("calendars", id, "months", to, "parts", `${f.id}_${i}`), (await F.getDoc(doc("calendars", id, "months", from, "parts", `${f.id}_${i}`))).data());
  }
  target.blocks.push(gift); await addGift(id, to, target, gift);
  const src = await readMonth(id, from); src.blocks = src.blocks.filter(b => b.id !== gift.id); // the old copy of a file is tidied up later
  await saveMonth(id, from, src);
}
export const readMonth = (id, ym) => F.getDoc(doc("calendars", id, "months", ym)).then(d => d.data());

const eventsOf = blocks => blocks.filter(b => b.date).map(b => ({ id: b.id, date: b.date, time: b.time || "" }));
const saveDates = (id, ym, blocks) => F.setDoc(doc("calendars", id, "dates", ym), { events: eventsOf(blocks) }).catch(e => console.warn(e));
export const watchDates = (id, cb) => F.onSnapshot(col("calendars", id, "dates"), s => cb(Object.fromEntries(s.docs.map(d => [d.id, d.data().events]))), e => console.warn(e));
/** Brings the open list of dates in line with the months, for calendars from before it existed. */
export async function syncDates(id, months) {
  const have = Object.fromEntries((await F.getDocs(col("calendars", id, "dates"))).docs.map(d => [d.id, d.data().events]));
  const key = l => (l || []).map(e => [e.id, e.date, e.time].join()).join("|");
  for (const [ym, m] of Object.entries(months)) if (key(have[ym]) !== key(eventsOf(m.blocks))) saveDates(id, ym, m.blocks);
}
export const markSeen = (id, ym) => F.updateDoc(doc("calendars", id), { [`seen.${ym}`]: F.serverTimestamp() });

export function syncMe(c) {
  const have = c.members?.[me.uid] || {}, want = myEntry();
  if (have.name !== want.name || (have.photo || "") !== (want.photo || "")) F.updateDoc(doc("calendars", c.id), { [`members.${me.uid}`]: want }).catch(() => {});
}

/** Joins with an invite code and returns the calendar's id, or null when the code leads nowhere. */
export async function join(code, known = []) {
  const c = await F.getDoc(doc("codes", code));
  if (!c.exists()) return null;
  const id = c.data().calId;
  const have = known.find(k => k.id === id), admin = !!c.data().admin;
  if (have && (!admin || have.createdBy === me.uid || have.adminUids?.includes(me.uid))) return id;
  try {
    if (admin) {
      const b = F.writeBatch(db);
      b.set(doc("calendars", id, "keys", me.uid), { code });
      b.update(doc("calendars", id), { memberUids: F.arrayUnion(me.uid), adminUids: F.arrayUnion(me.uid), [`members.${me.uid}`]: myEntry() });
      await b.commit();
      return id;
    }
    await F.updateDoc(doc("calendars", id), { memberUids: F.arrayUnion(me.uid), [`members.${me.uid}`]: myEntry(), joinedWith: code });
  } catch (e) {
    if (e.code !== "permission-denied") throw e;
    const d = await F.getDoc(doc("calendars", id)).catch(() => null); // already in, or no longer valid
    if (!d?.exists()) return null;
  }
  return id;
}
export const leave = c => F.updateDoc(doc("calendars", c.id), { memberUids: F.arrayRemove(me.uid), ...(c.adminUids ? { adminUids: F.arrayRemove(me.uid) } : {}), [`members.${me.uid}`]: F.deleteField() });

/** The code of the admin link, made the first time it is asked for. */
const adminCodes = new Map();
export function adminCode(c) {
  if (!adminCodes.has(c.id)) {
    const p = F.getDoc(doc("calendars", c.id, "keys", "admin")).then(d => d.exists() ? d.data().code : newAdminCode(c.id));
    adminCodes.set(c.id, p);
    p.catch(() => adminCodes.delete(c.id));
  }
  return adminCodes.get(c.id);
}
async function newAdminCode(id, old) {
  const code = newCode();
  await F.setDoc(doc("codes", code), { calId: id, admin: true });
  await F.setDoc(doc("calendars", id, "keys", "admin"), { code });
  if (old) F.deleteDoc(doc("codes", old)).catch(() => {});
  return code;
}

/** Takes someone off the calendar and replaces the links they knew, so the old ones can't bring them back. */
export async function removeMember(c, uid) {
  if (c.adminUids?.includes(uid)) {
    const fresh = await newAdminCode(c.id, await adminCode(c));
    adminCodes.set(c.id, Promise.resolve(fresh));
  }
  const code = newCode();
  await F.setDoc(doc("codes", code), { calId: c.id });
  await F.updateDoc(doc("calendars", c.id), { memberUids: F.arrayRemove(uid), ...(c.adminUids ? { adminUids: F.arrayRemove(uid) } : {}), [`members.${uid}`]: F.deleteField(), code });
  await F.deleteDoc(doc("codes", c.code)).catch(() => {});
}

export async function deleteCalendar(c, months) {
  try {
    const [keys, dates] = await Promise.all(["keys", "dates"].map(k => F.getDocs(col("calendars", c.id, k)))), b = F.writeBatch(db);
    [...keys.docs, ...dates.docs].forEach(d => b.delete(d.ref));
    const admin = keys.docs.find(d => d.id === "admin"); if (admin) b.delete(doc("codes", admin.data().code));
    await b.commit();
  } catch (e) { console.warn(e); }
  const refs = [];
  for (const [ym, m] of Object.entries(months))
    for (const [f, { n }] of Object.entries(m.files || {})) for (let i = 0; i < n; i++) refs.push(doc("calendars", c.id, "months", ym, "parts", `${f}_${i}`));
  for (const ym of Object.keys(c.opens)) refs.push(doc("calendars", c.id, "months", ym));
  refs.push(doc("codes", c.code));
  for (let i = 0; i < refs.length; i += 200) { const b = F.writeBatch(db); refs.slice(i, i + 200).forEach(r => b.delete(r)); await b.commit(); }
  await F.deleteDoc(doc("calendars", c.id));
}

/* ---------- photos and tickets ---------- */

const urls = new Map(); // file id → promise of a blob: address
// Only these are ever shown or opened, whatever a file claims to be.
export const SAFE = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|x-m4a|wav|ogg|webm)|application\/pdf)$/;
const blobUrl = (parts, type) => URL.createObjectURL(new Blob(parts, { type: SAFE.test(type) ? type : "application/octet-stream" }));

export async function upload(id, ym, file, progress = () => {}) {
  const bytes = new Uint8Array(await file.arrayBuffer()), f = rid(12), n = Math.ceil(bytes.length / PART);
  // Written down first, so that an upload that breaks off can be cleared away later.
  await F.updateDoc(doc("calendars", id, "months", ym), { [`files.${f}`]: { n, at: Date.now() } });
  for (let i = 0; i < n; i++) {
    progress(i / n);
    await F.setDoc(doc("calendars", id, "months", ym, "parts", `${f}_${i}`), { d: F.Bytes.fromUint8Array(bytes.subarray(i * PART, (i + 1) * PART)) });
  }
  urls.set(f, Promise.resolve(blobUrl([bytes], file.type)));
  return { id: f, n, name: file.name.slice(0, 120), type: file.type, size: bytes.length };
}
export function fileUrl(id, ym, f) {
  if (!urls.has(f.id)) {
    const p = Promise.all(Array.from({ length: f.n }, (_, i) => F.getDoc(doc("calendars", id, "months", ym, "parts", `${f.id}_${i}`))))
      .then(ds => { if (ds.some(d => !d.exists())) throw new Error("missing part"); return blobUrl(ds.map(d => d.data().d.toUint8Array()), f.type); });
    p.catch(() => urls.delete(f.id));
    urls.set(f.id, p);
  }
  return urls.get(f.id);
}
/** Removes files no surprise uses any more. A day's grace covers "Undo" and uploads still running elsewhere. */
export async function tidyFiles(id, ym, month) {
  const used = new Set(month.blocks.map(b => b.file?.id));
  for (const [f, { n, at }] of Object.entries(month.files || {})) {
    if (used.has(f) || Date.now() - at < 864e5) continue;
    const b = F.writeBatch(db);
    for (let i = 0; i < n; i++) b.delete(doc("calendars", id, "months", ym, "parts", `${f}_${i}`));
    b.update(doc("calendars", id, "months", ym), { [`files.${f}`]: F.deleteField() });
    await b.commit();
  }
}
