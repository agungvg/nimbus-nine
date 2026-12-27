# Nimbus Nine — Neon Sky Arena

Cloud9 x JetBrains Category 3 Event Mini Game. Booth-ready 60-second futuristic neon sky arena: pilot a premium white/carbon sky racer above a bright dawn cloud-city arena v12, catch charge orbs, chain combos to ×5, dodge storm mines, survive mine gates, and finish in OVERDRIVE ×2. Modern glass HUD, hero menu, item legend, 5-step Flight Coach — no classic/brass/fantasy styling.

## Play
- **Demo:** https://agungvg.github.io/nimbus-nine/
- **Repo:** https://github.com/agungvg/nimbus-nine
- Local: `python3 -m http.server 8921` then open localhost:8921. Demo modes: `?demo=menu|game|guide|coach|over`.

![Menu](screenshots/phone-menu-v14.png)

Submission package: `SUBMISSION.md` · Video script: `VIDEO-SCRIPT.md` · JetBrains workflow (honest status): `JETBRAINS-WORKFLOW.md`

- Drag anywhere (2D ship follow + tilt + engine trail), double-tap / DASH to surge with brief invincibility, arrow keys + Space on desktop, pause overlay
- Charge orbs +10 with combo multiplier to ×5 (meter drains), portal rings +25 slow-mo, shield crystal blocks one mine, magnet core pulls charge for 8s, repair cell restores hull, near-miss +15, dash-through mine +20
- Spawn waves: Charge Arc, Portal Line, Mine Gate (find the gap); missions, synth sound toggle, haptics, hit flash, speed streaks, foreground cloud parallax
- Unlockable ship skins (Neon White / Magenta Pulse / Ultraviolet) at best 400 / 800
- Tutorial: Play / Tutorial / Ranks sheets with premium item legend + 5-step Flight Coach with item artwork and progress dots
- Async PvP: challenge links (`?challenge=<score>&name=<name>&seed=<seed>`) replay the same seeded sky with a ghost-pace bar; daily seeded sky by default; local top-5 leaderboard
- Result grade S/A/B/C/D with Charge/Combo/Style/Hull breakdown, share score, native share / copy challenge link, downloadable score-card PNG with ship artwork

## Assets
Generated photoreal cloud-city arena (`assets/arena-v5.jpg`), top-down sky racer sprite with alpha cutout (`assets/ship-v5.png`), and six premium item sprites (`assets/item-*.png`: orb, ring, shield, mine, magnet, repair). Vector fallbacks remain in code if sprites fail to load.

## Tests
`node test_game.js` → 84 + v11/v12/v13/v14 suites PASS.

Honest gates before submit: register Devpost, build/verify in a JetBrains tool and document that workflow truthfully (do not claim JetBrains use until done), public repo, demo link, YouTube <3 min. Deadline 13 Jan 2027 02:00 WIB. Category prizes $6,000 / $2,000. Not registered/submitted yet. Real-phone GPU performance unmeasured.

## v8 maximal revision
- Smaller ship/items, darker desaturated arena, tech-bracket item frames, lighter HUD/DASH.
- Phases: Storm Rising (45s), Mine Front (30s, denser mines), Overdrive (10s).
- Perfect-catch bonus, mission-complete +100, dash cooldown ring, time-danger tint.
- Menu stat strip, no emoji chips/locks, result tool grid, coach tip.


## Reference-driven v9
See `REFERENCE.md` for Cloud9 judging, winner mini-game, HUD, tutorial, PvP/share patterns and how each was applied (booth attract/auto-reset, just-in-time hints, power tray, phase track, ghost delta, next-unlock result, accessibility settings).


## Reference-games v10
See `REFERENCE-GAMES.md` (Sky Force Reloaded, Phoenix 2, Geometry Wars, Archero/Survivor.io, Alto/Downwell, 1942 patterns). Applied: auto-fire twin cannons, drone formations with readable bullets, Gatekeeper mini-boss finale (HP bar, weak cores, radial bursts, Boss Break +300), 3-card upgrade choice at 42s/22s, reactive warp grid, gravity-well event, objective stars + persisted gems, phase color grades, smaller items/ship. Tests 84 PASS.

## v11 auto-evolution
- Photoreal dreadnought Gatekeeper + enemy drone sprites (replacing flat vector boss/cartoon drones)
- Boss telegraphed laser (warning line, then beam — move or dash)
- Elite drone (gold ring, HP 7, +90 / ◆10), kill-streak banner +50 every 5
- Foreground tower-silhouette parallax, bullet tracers
- Tests: 84 + 7 v11 assertions PASS

## v13 auto-evolve
- Daily seeded modifier (Gem Rush / Charge Bloom / Storm Front / Ace Sky) shown in menu, same for challenge duels.
- NOVA pulse: catches + kills charge it; tap NOVA (or N key) clears mines/bullets, wounds drones/boss, shockwave + achievement.
- Sniper drone archetype with gold telegraph line + fast shot; boss CORE CRACKED milestones at 60/30 HP (+100, slow-mo).
- Chain-lightning arcs at 10× combo, perfect-catch streak bonus, support-wing mini ships visible, engine flame, rain in storm phase.
- Arena grade darkened/desaturated with lane vignette for readability; items scaled down; accuracy + modifier in result stats; achievements listed in Ranks.
- Tests: 84 + 7 v11 + 9 v12 + 10 v13 PASS.

## v14 auto-upgrade
- Hangar meta-progression: spend banked ◆ gems on permanent Magnet Coil / Nova Capacitor / Dash Thruster (3 levels each, persisted), applied at run start.
- Pilot rank + XP (Rookie → Sky Legend) in menu stats and Hangar; gems bank shown.
- Boss intro cinematic: WARNING letterbox + hazard stripes, Gatekeeper descends into arena; damage smoke/fire below 65% HP.
- Enemy HP pips + archetype labels + spawn warning chevrons; edge tower parallax + lane rails.
- Pickup fly-to-HUD streaks, dash afterimages, fever/low-hull edge glow.
- Result score-timeline sparkline; adaptive particle quality from FPS.
- Tests: 84 + 7 v11 + 9 v12 + 10 v13 + 10 v14 PASS.
