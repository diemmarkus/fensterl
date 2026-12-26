// Notifications. The sender (tools/sender) needs to know when windows open and which are still empty, never what is in them.
import * as store from "./store.js?v=25";
import { SERVICE } from "./firebase-config.js?v=25";
import { lang } from "./i18n.js?v=25";

const ls = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
const possible = !!SERVICE && !store.demo && "PushManager" in window && "Notification" in window && "serviceWorker" in navigator; // an iPhone only has it once the app is installed
let key = null; // what the sender signs with, or null while it can't be reached

const post = (body, keepalive) => fetch(SERVICE, { method: "POST", body: JSON.stringify(body), keepalive }).then(r => { if (!r.ok) throw new Error(`sender ${r.status}`); });
/** Is the sender there? Everything below stays quiet until it is. */
export async function find() {
  if (SERVICE && !store.demo) try { key = (await (await fetch(`${SERVICE}?key`)).json()).key || null; } catch {}
}
export const available = () => possible && !!key;
export const isOn = () => available() && Notification.permission === "granted" && ls.get("fl-notify") === "on";
export const undecided = () => available() && Notification.permission === "default" && !ls.get("fl-notify");
export const later = () => ls.set("fl-notify", "off");

const bytes = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function subscription() {
  const { pushManager } = await navigator.serviceWorker.ready, options = { userVisibleOnly: true, applicationServerKey: bytes(key) };
  const have = await pushManager.getSubscription(), used = have?.options?.applicationServerKey;
  if (have && used && b64(used) !== key) await have.unsubscribe(); // from before the sender was set up anew
  const s = await pushManager.subscribe(options);
  return { endpoint: s.endpoint, p256dh: b64(s.getKey("p256dh")), auth: b64(s.getKey("auth")) };
}

/** Asks the phone for permission. False when it says no. */
export async function turnOn(cals) {
  if (await Notification.requestPermission() !== "granted") return false;
  ls.set("fl-notify", "on");
  try { await tell(cals); } catch (e) { ls.set("fl-notify", null); throw e; }
  return true;
}
export async function turnOff() {
  ls.set("fl-notify", "off"); told = "";
  const s = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
  if (s) { await post({ off: s.endpoint }).catch(() => {}); await s.unsubscribe(); }
}

let told = "";
async function tell(cals) {
  const ids = cals.slice(0, 20).map(c => c.id);
  told = `${store.me.uid} ${lang} ${ids}`;
  await post({ token: await store.token(), cals: ids.map(id => ({ id })), sub: await subscription(), lang });
}
/** Once per start, and again when there is another calendar, language or person. */
export function refresh(cals) {
  if (isOn() && cals?.length && store.me && told !== `${store.me.uid} ${lang} ${cals.slice(0, 20).map(c => c.id)}`) tell(cals).catch(e => console.warn(e));
}

/* Makers' apps report which windows are filled, whether or not they want notifications themselves. */
const reported = new Map(), waiting = new Map(); let timer = 0;
export function filled(c, windows) {
  if (!key) return;
  const who = `${c.memberUids} ${c.adminUids || ""} ${c.to}`, last = reported.get(c.id) || { who: "", windows: {} };
  const news = Object.entries(windows).filter(([k, v]) => last.windows[k] !== v);
  if (!news.length && last.who === who) return;
  reported.set(c.id, { who, windows: { ...last.windows, ...windows } });
  waiting.set(c.id, { id: c.id, filled: { ...waiting.get(c.id)?.filled, ...Object.fromEntries(news) } });
  clearTimeout(timer); timer = setTimeout(flush, 1500);
}
async function flush() {
  clearTimeout(timer); const cals = [...waiting.values()]; if (!cals.length) return;
  waiting.clear();
  try { await post({ token: await store.token(), cals }, true); } catch (e) { console.warn(e); cals.forEach(c => reported.delete(c.id)); }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
/** Before leaving or deleting a calendar, while we still belong to it. */
export const gone = async c => { if (key) { waiting.delete(c.id); await post({ token: await store.token(), cals: [{ id: c.id, out: true }] }).catch(() => {}); } };
