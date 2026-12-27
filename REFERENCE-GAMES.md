# Nimbus Nine — Similar Games Reference (v10)

Date: 2026-12-28. Lyso verdict on v9: games of this model exist far better; use references to make it better. Patterns only, no copied art/assets/names.

## Honest diagnosis of v9 (why it loses to the references)
1. Items are huge glossy gem blobs (76-82px) with glow + rotating brackets: noisy, classic-fantasy, unreadable at speed.
2. Arena photo is muddy/dark, ship washed white, low contrast hierarchy.
3. No enemies, no shooting, no boss: only catching falling icons = thin verb.
4. No mid-run decision (build choice), no objectives/stars, no currency.
5. Speed feels static: no warp, no formation waves, no bullet patterns to read.

## 1. Sky Force Reloaded (Infinite Dreams)
Sources:
- https://play.google.com/store/apps/details?id=pl.idreams.SkyForceReloaded2016&hl=en_GB
- https://en.androidayuda.com/games/recomendados/Sky-Force-Reloaded-is-a-game-for-fans-of-classic-shoot-%27em-ups-with-modern-graphics./
Patterns: vertical drag, auto-fire; authored enemy waves/formations you learn; ground/air/naval layers; huge multi-weak-point bosses; rescue objectives; post-level report (% destroyed/rescued/damage/objectives); stars/difficulty tiers; ships with distinct playstyles; meaty explosions, lasers.
Apply: auto-fire twin cannons; drone formations (V, line, pincer); mini-boss Gatekeeper in final phase with HP bar + weak cores; objective stars on result; explosion particles + shockwave.

## 2. Phoenix 2 (Firi Games)
Sources:
- https://firi.games/phoenix2
- https://play.google.com/store/apps/details?id=com.firigames.phoenix2&hl=en_US
- https://toucharcade.com/?p=199613
Patterns: one-minute sessions; same daily mission for everyone + leaderboards; 100+ ships each weapon + 2 abilities; bullet-hell patterns with readable gaps; small hitbox fairness; 120FPS smoothness; community missions.
Apply: keep same-seed daily/challenge; readable pink bullet patterns with gaps; small ship core hitbox indicator; abilities = DASH + choice upgrades; smoothness budget (cap particles, DPR).

## 3. Geometry Wars
Sources:
- https://code.tutsplus.com/make-a-neon-vector-shooter-for-ios-the-warping-grid--gamedev-14637t
- https://www.nearbycoder.com/games/geowars
Patterns: reactive warping spring grid; neon vector shapes, each shape = behavior; geoms raise multiplier; black holes bend arena + gameplay; bloom/particles/shake/slow-mo; Deadline mode = timed score attack.
Apply: warp-grid overlay displaced by ship/explosions/boss; shape language (hex=pickup, spiked=mine, arrow=drone, diamond=bullet); charge = multiplier fuel; gravity-well event pulling items.

## 4. Archero / Survivor.io (Habby)
Sources:
- https://naavik.co/deep-dives/survivorio-archeros-footsteps/
- https://tenstargaming.com/game-reviews/habby-games-list-and-comprehensive-reviews/
Patterns: one-finger move, auto-aim/attack; in-run level-up choose 1 of 3 skills -> build/synergy; XP gems vacuum; boss every interval; light meta (gear/skins) under juicy core.
Apply: at 42s and 22s, quick 3-card upgrade choice (Twin Cannons / Wide Magnet / Rapid Dash / Hull Plating / Combo Keeper), tap to resume; gems from drones; skins meta stays.

## 5. Alto's Odyssey / Downwell
Sources:
- https://rovingames.com/blog/mobile-games-that-make-simple-controls-feel-great/
- https://apps.apple.com/au/app/altos-odyssey/id1182456409
Patterns: one-touch mastery, combo tricks with names, biome/weather/light shifts, zen clarity, squash/stretch, shake+particles+haptics juice, tight palette (Downwell 3-4 colors), gems + between-run shop.
Apply: phase color grades (Dawn Run -> Storm Rising -> Mine Front -> Overdrive); trick callouts (Perfect Catch, Near Miss, Dash Through, Boss Break); restrained palette cyan/magenta/amber on deep navy; gem total persisted.

## 6. 1942 / 1945-style vertical shooters
Source: https://apps.apple.com/gb/app/1942-classic-arcade/id1422972690
Patterns: slide-to-move, power-up formations, side/support planes, carrier bookends, boss per stage, difficulty modes.
Apply: support wing drones as upgrade choice; formation power-up drops; boss bookend finale.

## v10 checklist (applied)
- [x] Auto-fire + enemy drones in formations + readable enemy bullets
- [x] Mini-boss Gatekeeper final 12s: HP bar, weak cores, radial bursts, Boss Break bonus
- [x] 3-card upgrade choice twice per run (build decision)
- [x] Warp grid reactive overlay, shape language, smaller items (no gem blobs/brackets)
- [x] Objective stars (Untouched / 15x Combo / Boss Break), gems currency persisted
- [x] Phase color grades + trick callouts, tighter palette, smaller ship + core dot
- [x] Support wing upgrade, gravity-well event
- [ ] Judge package unchanged gate: register, JetBrains honest doc, repo, demo, video
