# Nimbus Nine — Reference Research

Date: 2026-12-28. Purpose: detail/completeness patterns for a Cloud9 booth mini-game, not copied art/assets.

## 1. Cloud9 x JetBrains judging (primary constraint)

Sources:
- https://cloud9.devpost.com/details/submission-specifics
- https://cloud9.devpost.com/rules
- https://info.devpost.com/blog/6-tips-for-making-a-hackathon-demo-video

Findings:
1. Category 3 is an event/booth mini-game: fast, engaging, ideally under 3 minutes; simple controls understood instantly with no tutorial; full start → play → end/score loop; clean reset between players; stable repeated sessions.
2. Submission needs working judge-accessible build, code repo, public demo video up to 3 minutes, methodology write-up, and JetBrains tooling explanation. Rider is recommended for Category 3, but any listed JetBrains tool can satisfy the tool requirement; never claim a tool that was not actually used.
3. Stage 1 is pass/fail: category fit + reasonable JetBrains use. Stage 2 equally weights Technological Implementation, Design, Potential Impact, Quality of the Idea, and Presentation.
4. Judges may judge from text/images/video without running the build and need not watch past 3 minutes. Devpost guidance: what/who within 30 seconds, working product on screen within 10 seconds, realistic content, script mapped to criteria.

Applied to Nimbus Nine:
- First screen says booth run, 60 seconds, no login; Play is the loudest action.
- In-run just-in-time hints teach drag/combo/dash without forcing the coach.
- Result screen makes Play Again loudest, then same-seed Challenge; booth auto-reset returns to attract/menu for the next player.
- README/video script must show menu → run → result → challenge in the first pass and state JetBrains use honestly.

## 2. Winner / hyper-casual loop patterns

Sources:
- https://www.9-pixels.com/blog/hyper-casual-viral
- https://gameboard.online/when-hyper-casual-grows-up-design-patterns-that-stretch-15-s
- https://gamestage.ai/docs/game-design
- https://www.gamenexa.com/how-to-add-social-features-to-hyper-casual-games/

Patterns worth stealing:
1. Three-second comprehension: one screenshot should show ship, collectibles, hazards, and the verb (drag/dodge/catch).
2. First action and feedback in seconds; one main action per screen; result screen's loudest button is Play Again/Play Next.
3. Short loop with escalating phases and a satisfying, readable fail/result state; second run starts immediately.
4. Thin meta, thick clarity: best score, one next unlock, daily seed, missions, skins — always show the next win, never a homework menu.
5. Async social beats live waiting: score challenge link, same-seed fairness, ghost pace, shareable result card; optional, no forced signup.
6. Scoring should separate players (combo/perfect/near-miss/style) so booth ranks rarely tie.

Applied:
- Phase timeline, explicit combo multiplier, power timers, live ghost delta (+/- points), new-best/rank/next-unlock on result, initials for booth leaderboard, score card + challenge/rematch.

## 3. Mobile arcade UI / HUD

Sources:
- https://skillmd.com/skills/kyh/game-ui
- https://ayzastudio.com/blog/design-professional-game-ui-with-ai/
- https://www.partii.games/docs/build/game-ui

Rules:
1. HUD is read with almost no attention: survival/timer/score at edges, center only for transient banners, play path stays clear.
2. Meters/icons/cooldowns over labeled stat cards; one color = one meaning; shape families distinguish pickup vs hazard at thumbnail size.
3. Tabular numerals so score/timer do not jitter; test longest values; animate changes briefly.
4. Touch targets at least 44–48px, safe-area insets, pointer cancel/blur/visibility release paths, pause anywhere.
5. Menus can hold words; HUD cannot. No control instructions permanently during play.
6. Accessibility: contrast, reduced motion, do not encode status by color alone (icons/text/shape too).

Applied:
- Safe-area HUD/tools/DASH, tabular numerals, 48px tools, power-tray icons with seconds, phase progress strip, hazard edge warnings, reduced-motion/high-contrast/left-handed DASH settings, auto-pause on tab hide.

## 4. Tutorial / FTUE

Sources:
- https://github.com/rondorkerin/gamestack/blob/HEAD/docs/research/round1-universal/U3-onboarding-and-teaching.md
- https://game-developers.org/game-tutorial-design-mistakes
- https://github.com/heyimnotai/chadgamedev/blob/HEAD/ios-game-skills/03-player-psychology/onboarding-architect/SKILL.md

Rules:
1. Best tutorial is structured play: introduce safely, test under stakes, combine, twist.
2. Just-in-time beats front-loaded text; working memory holds about 3 novel concepts.
3. One verb at a time, immediate payoff, skip always available; first success inside the first minute.
4. Hint escalation only when needed; do not punish during instruction.

Applied:
- Optional Flight Coach stays, but the run itself teaches: READY countdown → drag hint → first catch combo hint → first mine/dash hint → Overdrive banner. Hints are transient and disappear after first runs.

## 5. Completeness checklist for Nimbus Nine v9

- [x] Attract/menu state readable in 3 seconds, Play loudest
- [x] Countdown, phases, mission, combo multiplier, power timers
- [x] Pause/settings/accessibility, auto-pause, clean restart
- [x] Result: grade, breakdown, new best, booth rank, next unlock, missions
- [x] Async PvP: same seed, ghost pace + live delta, rematch/challenge, share card
- [x] Booth operation: initials leaderboard, idle attract items, auto-reset to menu
- [ ] Judge package: public repo, demo link, <3 min video, methodology + honest JetBrains tooling write-up (submission gate, not game code)
