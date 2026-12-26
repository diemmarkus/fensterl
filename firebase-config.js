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

// Address of the helper script (tools/helper), or "" while it is not set up.
export const SERVICE = "";
