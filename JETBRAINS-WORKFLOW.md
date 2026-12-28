# JetBrains workflow — honest status

## Status (2026-12-28)
WebStorm **2026.3.2** (build WS-263.9005.87) was installed on the build
machine and the Nimbus Nine project was opened and indexed in the IDE
(project tree, README tab, Git integration visible —
`screenshots/webstorm-project-open.png`).

**Activation is not yet complete.** A JetBrains account was created, but
the IDE's "Log In for Non-Commercial Use" flow fails on this machine:
the sandbox blocks the IDE process's direct TCP connections
(`java.util.NoSuchElementException` in the activation dialog;
`screenshots/webstorm-activation-blocked.png`). Until the network
permission for the IDE process is granted (Muse settings →
Permissions → Direct network protocols → other_tcp: Deny → Ask) or the
project is opened on a regular desktop, we do **not** claim in-IDE
edit/debug sessions, and no `.idea/` folder has been generated yet.

## Verified outside the IDE (same machine, 2026-12-28)
1. `node --check game.js` — clean.
2. `node test_game.js` — all suites pass (84 + v11–v14 assertions).
3. Full gameplay capture recorded (menu → drone waves → boss → result
   grade S) for the demo video.

## To finish before final Devpost submission
1. Grant the IDE network access (above) or open the project in WebStorm
   on a desktop; complete Free Non-commercial activation with the
   JetBrains account.
2. In the IDE: run `test_game.js` via a Node.js run configuration,
   use HTML preview for `index.html`, check Problems view.
3. Commit the generated `.idea/` folder and an IDE screenshot with
   tests green; update this file with the real session evidence.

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
