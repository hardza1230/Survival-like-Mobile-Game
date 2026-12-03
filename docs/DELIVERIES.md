<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.70 — Phase 1: Mission Progress 5 upgrades, 7 Side Mission completions, and Art Order 105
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

# Previous delivery: v8.3.69 — Owner feedback: Main Hero lock, per-hero scalable attack range, Patrol cleanup & Bazaar fixes

- **Main Hero Lock:** Locked the player’s chosen Main Hero after initial selection (`heroMainLocked()`, `d.mainHeroLocked = 1`) across Heroes, Stage Select hero bar, and coach flows so the first choice stays meaningful while other heroes serve as Support.
- **Per-Hero Attack Range & Scaling:** Defined distinct starting attack ranges per hero (`HERO_BASE_RANGE`: Cocoa 150, Mint 270, Yuzu 300, Taro 310, Strawberry 340, Sesame 360) enforced on both targeting and projectile lifetime/length, and added progression scaling via the new `Long Reach` passive card, `Attack Range` (`atkrange`) gear affix, existing `Attack Area` (`reach`) affix, Weave Rank, Hero Level, and Strawberry Support.
- **Removed C1-3 Mochi Patrol unlock:** Removed `patrol: 3` from `FEATURE_OPEN` and `FEATURE_NAME` so only Mochi Garden (`dig: 5`, after Chapter 1) unlocks as intended.
- **Fixed Bazaar Chest multi-open bug:** Set `_chestOpen = true` in `openGachaReveal()`, guarded `openChest()` / `openGachaReveal()` with reset on early return / error / claim, cleared `_gachaBusy` on `buildBazaar()`, and made Back key cleanly close `_chestOpen`.
- **Removed Shop tab in Bazaar:** Removed `['shop','Shop']` from Bazaar tabs (now Chests · Trade · Wardrobe) and redirected legacy shop/buy tab IDs to Chests.
- **Tests:** Added `tests/owner-feedback-8369.test.cjs` and updated affected contracts in `validate-game-content.mjs`, `bazaar-tabs.test.cjs`, `stage-hero-bar-8341.test.cjs`, `progression-polish.test.cjs`, `taro-chain.test.cjs`, and `taro-needle-arc.test.cjs`.
