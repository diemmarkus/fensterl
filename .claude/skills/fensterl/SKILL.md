---
name: fensterl
description: How Fensterl (this repo, the surprise calendar) is built, tested and changed safely. Read before changing anything in diemmarkus/fensterl.
---

# Fensterl

Sibling of Cartly (diemmarkus/cartly) with the same stack and taste: read its skill too. README.md has the files, setup and commands.

- The lock lives in `firestore.rules`, not in the app. Never put anything about a month's content (not even a count) on the `calendars/{id}` document: recipients can read that at any time. Only `dates/{ym}` is open early: id, date and time of tickets and plans, for the calendar import.
- Two links: `#join-` for the recipient, `#admin-` for people who help fill it. The admin code must stay out of the calendar document (the recipient reads that), so it sits in `keys/admin` and a newcomer proves it by writing `keys/{uid}` in the same batch.
- `store.js` is the only file that knows Firebase. `tools/demo/store.js` has the same exports; change both together.
- After a refused read `watchMonth` reconnects once: Firestore can judge `request.time` by when the connection opened, so an app left open over midnight would stay locked out.
- Makers edit a month as the recipient sees it: tap a surprise to change it, + to add one. Every sheet closes by swiping down, tapping outside or Esc; no titles, no ✕; buttons stay gray until something is typed.
- Files: bytes in Firestore (`months/{ym}/parts`), listed in the month's `files` map so they can be deleted. Unused files go when the month is next opened for editing, at the earliest after a day.
- Share target (Android, installed app): the manifest posts to `./share`, `sw.js` keeps it in the cache `fl-shared` and opens `#shared`, `pageShared` asks for the month. iPhones have no share target for web apps.
- `#view-ID` is the maker's preview: the recipient's own pages with a pretended date (`pre` in app.js). It must never write (`seen`, `syncMe`).
- Holding a card moves it (`startMove`): while held, `render` waits and the card itself never leaves the DOM. Every way a finger can get lost must end the move; keep that when changing it. Files move with a card, because a month's files are locked with that month. Its `touchmove` listener is non-passive and set before the touch, and the phone's own long-press menu, text marking and picture dragging are muted during a hold; both matter on Android. The edit sheet offers the same move with `#g-move`. Letting go without moving, or a `touchcancel`, leaves the months on screen (`rest`), and a tap picks one.
- A place is `place` (name) and `map` (link). Never show a bare map address: `placeOf` finds the name, `SERVICE` in `firebase-config.js` can look up short links.
- Strings in both languages. Markus edits the German himself: keep his wording.

Before every commit: `python3 tools/bump-version.py`, `sh tools/test/run.sh`. If `firestore.rules` changed, give Markus the full block to paste.

## Look

Logo, picked by Markus from four: Otto Wagner's gilded sunflower with twelve petals, one per month, one of them open (`icon.svg`, `icon-maskable.svg`; the PNGs, the notification badge and the link preview come from `tools/make-images.js`).

After Otto Wagner, at Markus's request (a first Secession version with the gold dome was not what Markus meant): the rose tiles, straight windows and lion cornice of the Majolikahaus, the green ironwork and gilded sunflowers of the Stadtbahn, the bolted slabs of the Postsparkasse. All drawn in `scenes.js`, one stylised plant per month behind the windows. Federo for headings. Green, ivory, gold; rose only in the ornament and on tickets.

Seven looks to choose from per calendar (`style` field, `LOOKS` in `scenes.js`, daytime colours under `[data-look]` in `style.css`; night is mixed from them). Only the places (Vienna, Paris, New York, Amsterdam) and the Advent calendar are houses, at Markus's request. The others are `board: true`: no house parts, just a `cover` on each picture, and `style.css` lays them out (lovers: envelopes; family: wrapped photos on a line). `pure` ("Plain"/"Schlicht") follows modernist posters: a strict grid, Figtree only, one red, and a disc that fills by a twelfth each month (`pie`, and `.dial` on closed ones); photos sit in the disc. Keep it that bare. `sample(look, keys)` draws the small pieces to choose by. Paris has a black cat on the roof (`cat`) and two street lamps (`lamp`) in front of the wall. In the four places the last three months are the ground floor (`yard`, `fan`, `storey`, `road` in `scenes.js`; `.gw`, `.gd` in `style.css`): a front door between two street windows, always three to a row. Advent and retired looks have none. Photos in windows take on the style's tones by CSS alone (`--pf` filter, `--po` tint, `--pb`, `--pa`); in the month they stay as they are. Give a new look its own set. New York has sash windows with blinds instead of shutters: its `.shut.l` is the blind and glass, `.shut.r` the sash, both clipped upwards to open; only its door swings.

The loved one's page has the calendar's title on top (`message`, default `house.motto`) and "From Jonas" on the house (`line`, default `home.from`); the maker changes both in settings, or taps the line. Creating a calendar is one sentence with pills (`newCalendar`, after Monetrip's add sheet); the wording with its `{pills}` is in `i18n.js`. The start is a date: the first window opens on it, the later ones on the 1st (`opensOn`); everything else reads `opens`.

Every look but Vienna has its own twelve pictures behind the windows (`MOTIFS_*`, January to December; Vienna and the old looks show plants). The ones for people also have their own words (`key.look` in `i18n.js`, read with `tl`). Alps, Aegean, Bauhaus and Rock 'n' roll are marked `old`: not offered any more, but calendars that have them keep them. A look colours only its calendar's pages.

The photo in a month's window is the block marked `win`, else the first photo (`inWindow`). The maker taps the window icon on a photo, or the window on the month's page to add one for it.

Opening a month: `.is-open` starts the look's own CSS transitions, `pageLoved` waits until they end, then `enter` carries the picture over to the month's page with a view transition (plain page change where the browser has none, or with reduced motion).

## Shared domain

Every app on `diemmarkus.github.io` shares one host. Chrome's Android share sheet shows its stored icon for the exact shared address, else that of any page on the host, so `learnIcon` in `app.js` holds the invite address for a moment before sharing. Don't remove it as dead code.

## The share menu

A `share_target` that takes files is offered by Android only for the types it accepts, so `text/plain` has to be in the list or links and text never show Fensterl (Chromium's WebAPK `AndroidManifest.xml`). An installed app learns of manifest changes late; reinstalling is the quick way.

## The Advent calendar
A second kind, chosen in the "new calendar" sheet: `style: "advent"` and 24 keys like `2027-12-05` in `opens` and `months/` instead of month keys. The rules treat both alike, so there are no rules of its own. In `app.js`, `isDoor(key)` and `isAdvent(c)` tell them apart; wording goes through `tl("key", look)` with `key.advent`. The look `advent` is never offered as a style for a year. Invite links end in `-advent` only so that the sign-in page looks the part. Test: `tools/test/advent.js`.

## Notifications
`push.js` (app) talks to `tools/sender` (Cloudflare Worker `fensterl`, deployed by Cloudflare from `wrangler.toml` on every push to `main`; one Durable Object keeps everything, a cron looks every 15 minutes). `when.js` decides what is due: loved ones at 8:00 on the day; makers two days before at 9:00 for a month, the evening before at 18:00 for a door. The sender has no key to the database: the app sends its sign-in token along and the sender reads the calendar with it. It never learns what is in a window, only whether it is filled. It also finds the place names behind short Google Maps links (`?place=`). Tests: `tools/test/sender.test.mjs` (no emulators) and `tools/test/notify.js`.

## Starting up
On 2026-12-27 Markus's phone stayed on the word "Fensterl", the placeholder in `index.html`. It stays until Firebase has said who is signed in, and Firebase waits for its server up to a minute. So `impatient` in `store.js` cuts that short, and a script in `index.html` offers a clean reload after 9 seconds. Keep that script free of modules: it has to work when `app.js` does not.
