// Firebase web app config for Fensterl. These values are public by design;
// access to data is protected by firestore.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyCPt-lTghtmNyMD53g2adruSiTjvx1DNZE",
  authDomain: "fensterl.firebaseapp.com",
  projectId: "fensterl",
  storageBucket: "fensterl.firebasestorage.app",
  messagingSenderId: "310449664319",
  appId: "1:310449664319:web:95729a31b299e52c2fe38a"
};

export const EMULATOR = false; // true only in tools/test (local fake Firebase)

// Address of the sender (tools/sender, a Cloudflare Worker): notifications, and names for short map links.
// While it can't be reached, the app does without both.
export const SERVICE = "https://fensterl.diemmarkus.workers.dev/";
