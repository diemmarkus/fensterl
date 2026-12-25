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
