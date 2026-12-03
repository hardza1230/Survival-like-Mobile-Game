<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.75 — Full Codebase Audit Polish Pack (7 Fixes)
- **Support Hero Counts Toward Hero Daily Quests & Awards:** `Stats.end()` now also ticks `DailyQ.tick('win_' + g._supId)` and increments `Save.data.heroWins[g._supId].wins` when winning with a Support Hero, so hero-specific quests and awards stay completable with Main Hero Lock.
- **Delve (`recipeMode`) Enabled in Endgame Drops:** Added `!!this.recipeMode` to `endgameDropActive()` and Delve depth (`_amapNode.d * 2`) to `endgameDepth()`, ensuring Delve runs drop proper Endgame tier and item-level gear.
- **Pre-Stage Cards Synced With Rolled Situations + `cs105_rarity_frames`:** `c1PreviewDeal()` now pre-rolls all 4 wave situations into `d.waveSits` so pre-stage mission cards match the actual wave situations 100%, and renders `cs105_rarity_frames` (Weird purple / Rare cyan / Mythic gold) on rarity cards.
- **Stale Graphics Guards After `scene.restart()`:** Reset and active-guarded `_menuScrollbar` and `_shellG` so menu scrollbars and shield bubbles never vanish on a 2nd run.
- **Lobby ENDGAME Real Delve Floor:** Lobby ENDGAME card now reads `delveBestDepth()` so it displays the player’s true deepest Delve floor.
- **Generic Talent Capstones Completed:** Replaced the 3 `Coming soon` fallback capstones (`capA`, `capB`, `capC`) in `_ptGeneric` with real Power, Tempo, and Fortress capstones.
- **Tests:** Added `tests/audit-fixes-8375.test.cjs` and registered it in `package.json`.

# Previous delivery: v8.3.74 — Owner Feedback Pack: All-Hero Support Builds, Cut-in/Cast Timing, Sugar Guard, Lobby Endgame, and Boss HP Bar Fix
- **All 6 Support Heroes Selectable Builds (`SUPPORT_UQ`):** Added 3 distinct selectable builds for Strawberry (Rebound / Heart Sniper / Berry Burst), Mint (Mint Gale / Icicle Rain / Frost Lance), and Sesame (Prism Barrage / Eclipse Ring / Rune Rain) so every hero shows the build picker on the Heroes tab.
- **Support Cut-in, Cast Rhythm & Visible Skills:** Lengthened cut-in slow-mo (`500ms -> 950ms`) and cast wind-up (`1000ms -> 1500ms`) with a pulsing charge-up ring before release, launch ring + camera punch, and bolder rain streaks / dual-layer beams / double shockwave rings so Strawberry and all Support skills read clearly in combat.
- **Sugar Inflation Bug Fix:** Added `_sugarDeposited` single-deposit guard across `quitStage`, `die`, `onStageClear`, `enterPortal`, and `exitStage` so stage Sugar can never be double-deposited, and capped legacy Expedition `crumbs -> sugar` migration in `gardenMigrate` at 5,000.
- **Lobby Shows Endgame After C3-5:** `lobbyStage()` now defaults to `STAGES.length` (Endgame) once `Save.endgameUnlocked()` is true; Lobby renders the purple-gold ENDGAME card and the main button opens Recipe Maps / Delve directly (while still allowing swiping left to replay C1–C3).
- **Boss HP Bar Fix:** Reset `hudLiqG` / `hudBossLiqG` in `create()` and guarded `!g || g.active === false` in `liquidTube()` so the Boss HP bar never draws into a destroyed Graphics object after `scene.restart()`.
- **Tests:** Added `tests/owner-fixes-8374.test.cjs` and updated `tests/support-v2-8363.test.cjs` and `tests/garden-8334.test.cjs`.
