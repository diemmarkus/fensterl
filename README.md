# Fensterl

A year of surprises for someone you love. You fill twelve windows with poems, photos, tickets, plans, letters and links; on the 1st of each month the next one opens for them.

- Live (after setup): https://diemmarkus.github.io/calendar-/
- Sign in with Google to make calendars. The person you make one for only needs the invite link and a first name.
- On Android, share photos, links, songs, videos and PDFs from other apps straight into a month (once Fensterl is installed).
- Invite admins with a second link: they see and fill every month with you.
- Or make an Advent calendar: 24 numbered doors, one opening each day from 1 to 24 December.
- Notifications in the installed app: the recipient hears when a window opens, makers and admins when one opens soon and is still empty.
- English and German, light and dark, installable as an app
- No build step, no framework, no npm dependencies: plain ES modules on GitHub Pages, with Firebase for sign-in and data (same setup as [Cartly](https://github.com/diemmarkus/cartly))

## The lock

What is in a month can't be read before the 1st, not even by opening the page's code or changing the phone's date. `firestore.rules` compares Google's clock with the opening time, and a shut month answers the same whether it is full or empty. The one exception is on purpose: the date and time of tickets and plans (nothing else) sit in `dates/`, so the recipient can put them into their own calendar app as "Surprise". Months open at midnight in the time zone of whoever made the calendar.

## Setup

1. [Create a Firebase project](https://console.firebase.google.com). The free plan is enough.
2. **Authentication → Get started** → turn on **Google** and **Anonymous**.
3. **Authentication → Settings → Authorized domains** → add `diemmarkus.github.io`.
4. **Firestore Database → Create database** → production mode, region `europe-west3` (Frankfurt).
5. **Firestore Database → Rules** → paste [`firestore.rules`](firestore.rules) → Publish.
6. **Project settings → Your apps → Web (`</>`)** → register an app and copy its config into `firebase-config.js`. The values are public by design.
7. This repository: **Settings → Pages** → Deploy from branch `main`, folder `/`.

## Files

| File | What it is |
|---|---|
| `app.js` | Pages, sheets and everything you tap |
| `store.js` | Everything that talks to Firebase, and the data model (top of the file) |
| `scenes.js` | The picture in each window |
| `i18n.js`, `legal.js` | Texts in both languages, imprint and privacy |
| `firestore.rules` | Who may read what, and when. Not deployed by git: paste it into the console after a change |
| `sw.js` | Offline cache, as in Cartly |

Photos are scaled down to 1800 px and stored in Firestore in pieces, because Firebase's file storage needs the paid plan. Files can be up to 10 MB; the free plan holds 1 GB in all.

## Changing things

Run `python3 tools/bump-version.py` before every commit. After changing an icon also raise its `?v=` in `index.html` and `manifest.webmanifest`, and the cache name in `sw.js`.

- `sh tools/test/run.sh` tests the lock and the whole app against the Firebase emulators (what it needs is in the file)
- `python3 tools/demo/build.py` builds a click-through demo without Firebase into `demo-dist/`
- `node tools/make-images.js` redraws the icons and the link preview

## The sender (notifications, names for short map links)

`tools/sender` is a small Cloudflare Worker on the free plan. The app works without it and shows its switch for notifications only once the Worker answers at the address in `firebase-config.js` (`SERVICE`).

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create), choose to import this repository from GitHub.
2. Name the Worker `fensterl` and deploy. Everything else comes from `wrangler.toml`; there are no keys or secrets to enter.

From then on Cloudflare deploys it again on every push to `main`.
