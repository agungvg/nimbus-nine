# Nimbus Nine — Cloud9 x JetBrains submission package

Category 3: Event Mini Game. Deadline 13 Jan 2027 02:00 WIB.
Category prizes $6,000 / $2,000 (per scout notes; verify on Devpost).

## Links
- Demo: https://agungvg.github.io/nimbus-nine/
- Repo: https://github.com/agungvg/nimbus-nine
- Video: TODO (script in `VIDEO-SCRIPT.md`, < 3 min, product < 10 s)

## One-liner
60-second booth-ready neon sky arena: drag your racer, catch charge, chain
combos, auto-fire drone formations, pick upgrades, NOVA, and break the
Gatekeeper boss — no login, same seeded sky for async duels.

## What it does
- Instant play: menu → 3-2-1 → 60s run → result → Play Again; idle attract +
  auto-reset for booth use; just-in-time hints, 5-step Flight Coach.
- Gameplay: 2D drag + DASH (invincibility), auto-fire twin cannons, 6 enemy
  archetypes (Weaver/Gunner/Carrier/Kamikaze/Sniper/Elite), bullet graze,
  combo ×5 + OVERDRIVE ×2, 1-of-3 upgrades, NOVA pulse, daily seeded modifier.
- Boss: Gatekeeper cinematic intro, laser telegraph, weak cores, enrage.
- Meta: Hangar permanent upgrades with gems, pilot rank/XP, achievements,
  objective stars, local leaderboard + initials, challenge link with ghost
  pace, share score card PNG.
- Accessibility: Motion Calm, Contrast High, DASH side, auto-pause,
  keyboard (arrows/WASD/Space/N/Esc), safe-area, adaptive particle quality.

## Built with
Vanilla HTML/CSS/JS + Canvas, generated sprite/arena artwork, WebAudio synth
sound, localStorage persistence. No build step, no backend, no login.
JetBrains workflow: see `JETBRAINS-WORKFLOW.md` (honest status + verification
steps to complete in WebStorm before final submit).

## Tests
`node test_game.js` → 84 base + v11/v12/v13/v14 suites PASS.
`node --check game.js` clean. Secret grep clean.

## Honest limits
- Leaderboard/Hangar/pilot are per-device localStorage, not online accounts.
- Real-phone GPU performance unmeasured.
- JetBrains IDE verification pending (documented, not claimed).
