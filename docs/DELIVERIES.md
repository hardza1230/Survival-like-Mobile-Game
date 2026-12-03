<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.74 — Owner Feedback Pack: All-Hero Support Builds, Cut-in/Cast Timing, Sugar Guard, Lobby Endgame, and Boss HP Bar Fix
- **All 6 Support Heroes Selectable Builds (`SUPPORT_UQ`):** Added 3 distinct selectable builds for Strawberry (Rebound / Heart Sniper / Berry Burst), Mint (Mint Gale / Icicle Rain / Frost Lance), and Sesame (Prism Barrage / Eclipse Ring / Rune Rain) so every hero shows the build picker on the Heroes tab.
- **Support Cut-in, Cast Rhythm & Visible Skills:** Lengthened cut-in slow-mo (`500ms -> 950ms`) and cast wind-up (`1000ms -> 1500ms`) with a pulsing charge-up ring before release, launch ring + camera punch, and bolder rain streaks / dual-layer beams / double shockwave rings so Strawberry and all Support skills read clearly in combat.
- **Sugar Inflation Bug Fix:** Added `_sugarDeposited` single-deposit guard across `quitStage`, `die`, `onStageClear`, `enterPortal`, and `exitStage` so stage Sugar can never be double-deposited, and capped legacy Expedition `crumbs -> sugar` migration in `gardenMigrate` at 5,000.
- **Lobby Shows Endgame After C3-5:** `lobbyStage()` now defaults to `STAGES.length` (Endgame) once `Save.endgameUnlocked()` is true; Lobby renders the purple-gold ENDGAME card and the main button opens Recipe Maps / Delve directly (while still allowing swiping left to replay C1–C3).
- **Boss HP Bar Fix:** Reset `hudLiqG` / `hudBossLiqG` in `create()` and guarded `!g || g.active === false` in `liquidTube()` so the Boss HP bar never draws into a destroyed Graphics object after `scene.restart()`.
- **Tests:** Added `tests/owner-fixes-8374.test.cjs` and updated `tests/support-v2-8363.test.cjs` and `tests/garden-8334.test.cjs`.

# Previous delivery: v8.3.73 — Wire Art Order 105 (cs105) painted art & VFX for 30 Combat Situations and Side Missions
- **Art Order 105 Packed & Wired (`scripts/pack-cs105.py` → `assets/art/cs105/*.webp`, 280 KB total · 5.58 MiB decoded · `stage-lazy`):**
  - Converted all 9 delivered PNGs (verified against `MANIFEST.json` SHA256) to WebP with luminance-alpha conversion on black-background Additive VFX (`cs105_blessing_ring`, `cs105_rift_tear`, `cs105_golem_ready`).
  - Registered single-frame images (`cs105_syrup_puddle`, `cs105_mirror_obj`, `cs105_lantern_obj`) in `ASSET_IMAGES` and sprite sheets (`cs105_hot_potato`, `cs105_blessing_ring`, `cs105_secret_ing`, `cs105_rift_tear`, `cs105_rarity_frames`, `cs105_golem_ready`) in `ASSET_FX`, loaded via `stageAssetKeys` (`stage-lazy`).
  - Wired looping animations on Hot Potato, Blessing Circle / Secret Feast, Rift Tear / Overdrive, and Grandma’s Golem oven-ready steam/sparks (`>= 3` parts), and switched Chapter 3 Mirror Path & Last Light map objects to `cs105_mirror_obj` and `cs105_lantern_obj`.
- **Tests:** Added `tests/cs105-art-8373.test.cjs` and registered it in `package.json`.
