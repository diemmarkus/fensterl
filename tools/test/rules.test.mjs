// The lock, tested against the Firestore emulator (see tools/test/run.sh).
import test, { after } from "node:test";
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(process.env.NODE_PATH + "/x.js");
const { initializeTestEnvironment, assertFails, assertSucceeds } = require("@firebase/rules-unit-testing");
const F = require("firebase/firestore");

const env = await initializeTestEnvironment({ projectId: "rules-test", firestore: { rules: fs.readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 } });
await env.clearFirestore();
after(() => env.cleanup());
const as = (uid, provider = "google.com") => env.authenticatedContext(uid, { firebase: { sign_in_provider: provider } }).firestore();
const maker = as("maker"), loved = as("loved", "anonymous"), stranger = as("stranger");
const at = ms => F.Timestamp.fromMillis(Date.now() + ms);
const M = ["calendars", "c1", "months"], CODE = "ABCDEFGHJK";
const cal = { to: "Lena", message: "", code: CODE, createdBy: "maker", createdAt: 1, seen: {}, opens: { "2027-01": at(-60e3), "2027-02": at(3e3), "2027-03": at(864e5) }, memberUids: ["maker"], members: { maker: { name: "Jo" } } };
const join = (db, uid, code) => F.updateDoc(F.doc(db, "calendars", "c1"), { memberUids: F.arrayUnion(uid), [`members.${uid}`]: { name: uid }, joinedWith: code });

test("only someone signed in with Google creates calendars, and only their own", async () => {
  await assertFails(F.setDoc(F.doc(loved, "calendars", "x"), { ...cal, createdBy: "loved", memberUids: ["loved"] }));
  await assertFails(F.setDoc(F.doc(stranger, "calendars", "c1"), cal));
  await assertSucceeds(F.setDoc(F.doc(maker, "calendars", "c1"), cal));
  await assertSucceeds(F.setDoc(F.doc(maker, "codes", CODE), { calId: "c1" }));
  for (const m of ["2027-01", "2027-02", "2027-03"]) {
    await assertSucceeds(F.setDoc(F.doc(maker, ...M, m), { headline: "secret", blocks: [], files: {} }));
    await assertSucceeds(F.setDoc(F.doc(maker, ...M, m, "parts", "f_0"), { d: F.Bytes.fromUint8Array(new Uint8Array([1])) }));
  }
});
test("strangers see nothing and need the current code to join", async () => {
  await assertFails(F.getDoc(F.doc(stranger, "calendars", "c1")));
  await assertFails(F.getDoc(F.doc(stranger, ...M, "2027-01")));
  await assertFails(F.getDocs(F.collection(stranger, "codes")));
  await assertFails(join(stranger, "stranger", "WRONGCODE1"));
  await assertFails(F.setDoc(F.doc(stranger, "codes", "MINE"), { calId: "c1" }));
  await assertSucceeds(join(loved, "loved", CODE));
});
test("a member reads months that have begun and nothing of the others", async () => {
  await assertSucceeds(F.getDoc(F.doc(loved, ...M, "2027-01")));
  await assertSucceeds(F.getDoc(F.doc(loved, ...M, "2027-01", "parts", "f_0")));
  await assertFails(F.getDoc(F.doc(loved, ...M, "2027-03")));
  await assertFails(F.getDoc(F.doc(loved, ...M, "2027-03", "parts", "f_0")));
  await assertFails(F.getDocs(F.collection(loved, ...M, "2027-03", "parts")));
  await assertFails(F.getDocs(F.collection(loved, ...M)));
  await assertFails(F.getDocs(F.collectionGroup(loved, "months")));
});
test("a member cannot move the dates, write into months or add others", async () => {
  const c = F.doc(loved, "calendars", "c1");
  await assertFails(F.updateDoc(c, { "opens.2027-03": at(-1) }));
  await assertFails(F.updateDoc(c, { memberUids: F.arrayUnion("friend") }));
  await assertFails(F.updateDoc(c, { createdBy: "loved" }));
  await assertFails(F.updateDoc(F.doc(loved, ...M, "2027-01"), { headline: "x" }));
  await assertFails(F.deleteDoc(c));
  await assertSucceeds(F.updateDoc(c, { "seen.2027-01": F.serverTimestamp() }));
  await assertSucceeds(F.updateDoc(c, { "members.loved": { name: "Lena" } }));
  await assertFails(F.updateDoc(c, { "members.maker": { name: "Fake" } }));
});
test("dates of shut months are readable, nothing else about them", async () => {
  const D = ["calendars", "c1", "dates", "2027-03"], events = [{ id: "a", date: "2027-03-20", time: "19:00" }];
  await assertSucceeds(F.setDoc(F.doc(maker, ...D), { events }));
  await assertSucceeds(F.getDocs(F.collection(loved, "calendars", "c1", "dates")));
  await assertFails(F.setDoc(F.doc(loved, ...D), { events: [] }));
  await assertFails(F.setDoc(F.doc(maker, ...D), { events, title: "x" }));
  await assertFails(F.getDoc(F.doc(stranger, ...D)));
});
const ADM = "ADMINCODE2", K = ["calendars", "c1", "keys"], helper = as("helper", "anonymous");
const joinAdmin = (db, uid, code) => { const b = F.writeBatch(db); b.set(F.doc(db, ...K, uid), { code }); b.update(F.doc(db, "calendars", "c1"), { memberUids: F.arrayUnion(uid), adminUids: F.arrayUnion(uid), [`members.${uid}`]: { name: uid } }); return b.commit(); };
test("only the admin code makes an admin, and the recipient cannot find it", async () => {
  await assertFails(joinAdmin(loved, "loved", CODE)); // before any admin link exists
  await assertSucceeds(F.setDoc(F.doc(maker, "codes", ADM), { calId: "c1", admin: true }));
  await assertSucceeds(F.setDoc(F.doc(maker, ...K, "admin"), { code: ADM }));
  await assertFails(F.getDoc(F.doc(loved, ...K, "admin")));
  await assertFails(F.getDocs(F.collection(loved, ...K)));
  await assertFails(F.setDoc(F.doc(loved, ...K, "admin"), { code: CODE }));
  await assertFails(F.setDoc(F.doc(loved, "codes", "OTHERCODE2"), { calId: "c1", admin: true }));
  await assertFails(joinAdmin(loved, "loved", CODE));
  await assertFails(F.updateDoc(F.doc(loved, "calendars", "c1"), { adminUids: F.arrayUnion("loved") }));
  await assertFails(F.updateDoc(F.doc(loved, "calendars", "c1"), { "members.loved": { name: "L" }, adminUids: ["loved"] }));
  await assertSucceeds(joinAdmin(helper, "helper", ADM));
  await assertFails(F.updateDoc(F.doc(loved, "calendars", "c1"), { adminUids: F.arrayRemove("helper") }));
  const c = (await F.getDoc(F.doc(loved, "calendars", "c1"))).data();
  if (JSON.stringify(c).includes(ADM)) throw new Error("the admin code is on the calendar");
});
test("an admin sees and fills every month but does not own the calendar", async () => {
  await assertSucceeds(F.getDocs(F.collection(helper, ...M)));
  await assertSucceeds(F.updateDoc(F.doc(helper, ...M, "2027-03"), { headline: "ours" }));
  await assertSucceeds(F.setDoc(F.doc(helper, ...M, "2027-03", "parts", "g_0"), { d: F.Bytes.fromUint8Array(new Uint8Array([1])) }));
  await assertFails(F.updateDoc(F.doc(helper, "calendars", "c1"), { "opens.2027-03": at(-1) }));
  await assertFails(F.updateDoc(F.doc(helper, "calendars", "c1"), { adminUids: F.arrayUnion("friend") }));
  await assertFails(F.deleteDoc(F.doc(helper, "calendars", "c1")));
  await assertFails(F.getDoc(F.doc(helper, ...K, "admin")));
  const off = { memberUids: F.arrayRemove("helper"), "members.helper": F.deleteField() };
  await assertFails(F.updateDoc(F.doc(helper, "calendars", "c1"), off)); // must give up the role as well
  await assertSucceeds(F.updateDoc(F.doc(helper, "calendars", "c1"), { ...off, adminUids: F.arrayRemove("helper") }));
  await assertFails(F.getDoc(F.doc(helper, ...M, "2027-01")));
  await assertSucceeds(F.setDoc(F.doc(maker, ...K, "admin"), { code: "NEWADMIN23" }));
  await assertFails(joinAdmin(helper, "helper", ADM));
  await assertFails(F.getDoc(F.doc(loved, ...M, "2027-03")));
});
test("a month unlocks by itself when its time comes", async () => {
  const wait = cal.opens["2027-02"].toMillis() - Date.now() + 300;
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  await F.disableNetwork(loved); await F.enableNetwork(loved); // as store.js does: see watchMonth
  await assertSucceeds(F.getDoc(F.doc(loved, ...M, "2027-02")));
  await assertSucceeds(F.getDoc(F.doc(loved, ...M, "2027-02", "parts", "f_0")));
});
test("someone removed is out and the old code no longer works", async () => {
  await assertSucceeds(F.updateDoc(F.doc(maker, "calendars", "c1"), { memberUids: F.arrayRemove("loved"), "members.loved": F.deleteField(), code: "NEWCODE234" }));
  await assertFails(F.getDoc(F.doc(loved, ...M, "2027-01")));
  await assertFails(join(loved, "loved", CODE));
  await assertSucceeds(join(loved, "loved", "NEWCODE234"));
  await assertSucceeds(F.updateDoc(F.doc(loved, "calendars", "c1"), { memberUids: F.arrayRemove("loved"), "members.loved": F.deleteField() }));
});

test("the doors of an Advent calendar open by the day", async () => {
  const year = Object.fromEntries(Array.from({ length: 24 }, (_, i) => [`2027-12-${String(i + 1).padStart(2, "0")}`, at((i - 4) * 864e5 - 1000)])), D = ["calendars", "adv"];
  await assertSucceeds(F.setDoc(F.doc(maker, ...D), { ...cal, style: "advent", code: "ADVENT2345", opens: year }));
  const b = F.writeBatch(maker); Object.keys(year).slice(0, 12).forEach(k => b.set(F.doc(maker, ...D, "months", k), { headline: "", blocks: [], files: {} })); await assertSucceeds(b.commit());
  await assertSucceeds(F.updateDoc(F.doc(loved, ...D), { memberUids: F.arrayUnion("loved"), "members.loved": { name: "Lena" }, joinedWith: "ADVENT2345" }));
  await assertSucceeds(F.getDoc(F.doc(loved, ...D, "months", "2027-12-05")));
  await assertFails(F.getDoc(F.doc(loved, ...D, "months", "2027-12-06")));
  await assertFails(F.getDocs(F.collection(loved, ...D, "months")));
});
