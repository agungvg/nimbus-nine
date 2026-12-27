# JetBrains workflow — honest status

## Status (2026-12-28)
Nimbus Nine was built and tested as a dependency-free HTML/CSS/JS project
(`index.html` + `game.js` + `test_game.js`). **No JetBrains IDE was installed
or used on the build machine during development, and this document does not
claim otherwise.** Before final Devpost submission, the project must be opened,
run, and verified in a JetBrains tool (WebStorm is the natural fit for this
stack), and the steps below completed with real evidence.

## Planned verification in WebStorm (to complete before submit)
1. Open the project folder in WebStorm; confirm `index.html`, `game.js`,
   `test_game.js`, `assets/` are indexed with no errors in the Problems view.
2. Use the built-in HTML preview / run configuration to serve `index.html`
   and play one full 60-second run (menu → countdown → boss → result).
3. Create a Node.js run configuration for `test_game.js`; run it in the IDE
   and confirm all assertions pass (84 + v11–v14 suites).
4. Use code inspections / intentions on `game.js` (unused symbols, implicit
   globals) and fix or consciously accept each warning.
5. Use the integrated terminal for `node --check game.js` and a local
   `python3 -m http.server` demo check.
6. Record the WebStorm version, date, and a screenshot of the IDE with the
   project open + tests green; attach that evidence to the Devpost entry.

## Why WebStorm fits
- First-class HTML/CSS/JS editing, live preview, and debugging for a
  canvas game with no build step.
- Integrated Node test running and terminal for the assertion suite.
- Git integration for the public repo and GitHub Pages demo.

## Honest limits
- Gameplay code is plain JS/canvas; no JetBrains-specific APIs are used.
- Hangar/pilot/leaderboard persist in `localStorage` per device (no backend).
- Real-phone GPU performance is unmeasured; adaptive particle quality is
  included to protect weaker devices.
