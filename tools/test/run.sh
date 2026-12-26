#!/bin/sh
# Runs the rules test and the app test against the Firebase emulators. Needs Java 11+ and, once, in a folder of your choice:
#   npm i firebase@10.12.2 firebase-tools@13 playwright @firebase/rules-unit-testing@3
# Then: NODE_PATH=<that folder>/node_modules sh tools/test/run.sh
cd "$(dirname "$0")/../.." || exit 1
node tools/test/share.js || exit 1
"$NODE_PATH/.bin/firebase" emulators:exec --project demo-fensterl \
  "node --test tools/test/rules.test.mjs && node tools/test/smoke.js"
