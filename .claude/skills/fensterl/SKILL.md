---
name: fensterl
description: How Fensterl (this repo, the surprise calendar) is built, tested and changed safely. Read before changing anything in diemmarkus/calendar-.
---

# Fensterl

Sibling of Cartly (diemmarkus/cartly) with the same stack and taste: read its skill too. README.md has the files, setup and commands.

- The lock lives in `firestore.rules`, not in the app. Never put anything about a month's content (not even a count) on the `calendars/{id}` document: recipients can read that at any time.
- `store.js` is the only file that knows Firebase. `tools/demo/store.js` has the same exports; change both together.
- After a refused read `watchMonth` reconnects once: Firestore can judge `request.time` by when the connection opened, so an app left open over midnight would stay locked out.
- Makers edit a month as the recipient sees it: tap a surprise to change it, + to add one. Every sheet closes by swiping down, tapping outside or Esc; no titles, no ✕; buttons stay gray until something is typed.
- Files: bytes in Firestore (`months/{ym}/parts`), listed in the month's `files` map so they can be deleted. Unused files go when the month is next opened for editing, at the earliest after a day.
- Strings in both languages. Markus edits the German himself: keep his wording.

Before every commit: `python3 tools/bump-version.py`, `sh tools/test/run.sh`. If `firestore.rules` changed, give Markus the full block to paste.

## Look

Vienna Secession, at Markus's request ("more grown up", Jugendstil): ivory plaster, gilded laurel dome, patina-green shutters, checkerboard bands, one stylised plant per month (`scenes.js`), Federo for headings. Keep it restrained: dark green, ivory and gold, deep red only for tickets.
