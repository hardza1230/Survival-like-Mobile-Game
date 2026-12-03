<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.71 — Phase 2: 15 Common + 5 Weird Combat Situations and Rarity Weight Director
- **Rarity Weight System (`SIT_RARITY_WEIGHT`, `SIT_RARITY_META`, `rollCombatSituation`):**
  - Combat Director now rolls wave situations from `SIT_POOL` using rarity weights (`common: 68`, `weird: 18`, `rare: 10`, `mythic: 4`) with stage gating (`minStage`) and a 6-situation non-repeat window, while preserving C1-1 Wave 0’s signature intro and stage identity.
  - Added rarity-colored HUD bars, banner tags (`🌀 Weird`), +25% EXP and bonus Sugar rewards for Weird situations.
- **15 New Common Combat Situations:**
  - Crossfire Alley, Shield Wall, Vortex Swarm, Sniper Line, Leapfrogs, Twin Flanks, Boiling Floor, Juggernaut Charge, Mortar Rain, Box-In, Relay Runners, Healer Cult, Mirror Squad, Minefield March, and Blitz Rush — each with custom formations and mechanics (floor hazards, healer pulse, ticking mines, relay sprint, armored Juggernaut).
- **5 New Weird Combat Situations:**
  - **Hot Potato** (pass ticking bomb to marked foes for AoE blast), **Syrup Floor** (sticky caramel puddles slowing both player & foes), **Giant & Tiny** (1 giant slow mochi + 6 tiny speedsters), **Red Light, Green Light** (alternating speed-up and freeze + bonus damage), and **Sugar Piñata Parade** (fleeing festive mochis that scatter bonus Sugar).
  - Ready for drop-in Art Order 105 sprites (`cs105_hot_potato`, `cs105_syrup_puddle`) with crisp code-drawn fallbacks.
- **Tests:** Added `tests/phase2-situations-8371.test.cjs` and registered it in `package.json`.

# Previous delivery: v8.3.70 — Phase 1: Mission Progress 5 upgrades, 7 Side Mission completions, and Art Order 105
- **Mission Progress upgrades (5):**
  - Combat Situations now display a live progress bar, pulsing gold foot rings on marked foes, and an offscreen pointer arrow.
  - Active side-mission main objectives (`_v83Mission`) show a countdown timer in the HUD that shifts orange (<=10s) and red (<=5s).
  - Added 50% (Halfway!) and Almost done! milestone micro-feedback on wave objectives.
  - Upgraded Bonus HUD tag to clearer `<=N hits` / `1 hit left!` wording with pulse alert.
  - Added a co-existing Combat Situation mini-pill when a side mission is active, plus 25% partial EXP when a pack situation expires at >=60% progress.
- **Side Mission completions (7):**
  - **Grandma's Golem (g2):** Added Golem HP bar + offscreen pointer, oven ready badge (`N ready`), Auto-Fill Best button in oven UI, replaced drain pull with a slowing splash, added Master Roast (3 distinct kinds -> Rare+ Gear + Recipe Ink), and wired full side-mission completion hooks (`DailyQ`, `doubleClearMark`, `maEarn`).
  - **Shake the Hollow Trees:** Hive and mimic trees now count toward progress only after defeating their spawned foes; golden trees drop a fan of Sugar coins.
  - **Hunger Herald:** HUD shows gear-box quota (`X/8` + gift icon) and triggers an early-clear climax at 12 empowered kills.
  - **Grandma's Pot:** Removed accidental 520px walk-away auto-close on Grandma's Table and scaled dish costs in C1 half-mode so players can always afford dishes.
  - **Frozen Pantry:** Added paint-phase beacon pointers to unpainted crates and the Frost General, plus a 3s speed burst when painting a squad Captain.
  - **Mirror Path (C3-3) & Last Light (C3-5):** Added both to `C2_SIDE_MISSIONS` and buffed Mirror Path lit-beam burn damage with hit-ring feedback.
  - **Clear the Fog & Escort the Wisp:** Lighting a fog Wisp now stuns nearby fog shades (1.5s) and grants a 3s speed burst; purifying an Escort core emits a gentle pushback and 8% max-HP heal.
- **Art Order 105:** Added `docs/art_orders/105_COMBAT_SITUATIONS_AND_SIDES.md` covering 9 painted/sprite-sheet assets for Phase 1–3 with graceful code fallbacks.
- **Tests:** Added `tests/phase1-missions-8370.test.cjs` and updated `tests/objective-bonus.test.cjs`.
