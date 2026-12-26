#!/bin/sh
# Runs the rules test and the app test against the Firebase emulators. Needs Java 11+ and, once, in a folder of your choice:
#   npm i firebase@10.12.2 firebase-tools@13 playwright @firebase/rules-unit-testing@3
# Then: NODE_PATH=<that folder>/node_modules sh tools/test/run.sh
# Only one of them: ONLY='node tools/test/advent.js' in front of it.
cd "$(dirname "$0")/../.." || exit 1
node tools/test/share.js && TZ=Europe/Vienna node --test tools/test/sender.test.mjs || exit 1
"$NODE_PATH/.bin/firebase" emulators:exec --project demo-fensterl \
  "${ONLY:-node --test tools/test/rules.test.mjs && node tools/test/smoke.js && node tools/test/notify.js && node tools/test/advent.js}"
