<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.81 — Delve as fun as Story: Situations, Streak, Risk, Shrine, special nodes, Pinnacle Guardian

- Owner's 6-point Delve plan (3 Dec). Delve used to switch off Combat Situations, Gold Waves and Boss Twists (`recipeMode`) — now on:
  - Combat Situations start at 20/45/70% of the Hunger meter (`DELVE_SIT_AT`), all rarities allowed, Mythic weight ×2 from Floor 10 (`DELVE_MYTHIC_DEPTH`); no side objects or random patterns in Delve.
  - Boss Twists run on the Delve boss (shallow floors borrow the Chapter 2 set). Gold Wave rolls once per node (5%); Delve mission Sugar ×2 while golden.
- 🔥 Delve Streak (`Save.data.delveStreak`): +1 per node cleared in a row, +15% per step up to 5 (+75%) to Sugar, Glaze/Icing drop chance and a gear tier-up chance. Dying or leaving a node resets it (`delveLive` flag also catches app kills).
- Risk Modifiers (Delve panel, toggle 0–3, saved): 💨 Frenzy (foes +25% speed → +30% Sugar & Glaze) · 👥 Twin Elites (elites spawn in pairs → +40% Epic/Legend chance) · 💔 Glass Cannon (−25% HP, +20% damage → +35% Thread & EXP).
- ⛩️ Delve Shrine: after the Starting Relic, pick 1 of 3 for the node — Support Overdrive (support CD −40%), Chain Detonation (slain foes burst for 35% of their HP), Hyper Reach (+45% range, +20% move).
- 4 special nodes (rolled from part of the old "normal" range; other room types unchanged): 🔷 Glaze Vein (foes +30% HP · 💎×2 👑×1), ⚔️ Boss Gauntlet (no swarms · 3 champions then the boss · Rare + Epic gear), 🌫️ Deep Delirium (the fog mission re-arms all node long), 🎰 Golden Vault (rare, Floor 6+ · golden foes, Piñata/Caravan situations · Sugar 150+20×floor + 3 gear).
- ✦ Pinnacle Guardian on every floor divisible by 5 (Pinnacle art, HP ×1.8); Boss Floors 10/20/… keep their own bosses. Each clear: 👑×1 + Epic (Legend from Floor 10) gear; first clear gives a 🏅 badge (count shown in the Delve panel).
- Test: `scripts/check-delve-plus-8381.mjs` · nightly bots now also play the 4 new rooms.

# Previous delivery: v8.3.75 — Full Codebase Audit Polish Pack (7 Fixes)
- **Support Hero Counts Toward Hero Daily Quests & Awards:** `Stats.end()` now also ticks `DailyQ.tick('win_' + g._supId)` and increments `Save.data.heroWins[g._supId].wins` when winning with a Support Hero, so hero-specific quests and awards stay completable with Main Hero Lock.
- **Delve (`recipeMode`) Enabled in Endgame Drops:** Added `!!this.recipeMode` to `endgameDropActive()` and Delve depth (`_amapNode.d * 2`) to `endgameDepth()`, ensuring Delve runs drop proper Endgame tier and item-level gear.
- **Pre-Stage Cards Synced With Rolled Situations + `cs105_rarity_frames`:** `c1PreviewDeal()` now pre-rolls all 4 wave situations into `d.waveSits` so pre-stage mission cards match the actual wave situations 100%, and renders `cs105_rarity_frames` (Weird purple / Rare cyan / Mythic gold) on rarity cards.
- **Stale Graphics Guards After `scene.restart()`:** Reset and active-guarded `_menuScrollbar` and `_shellG` so menu scrollbars and shield bubbles never vanish on a 2nd run.
- **Lobby ENDGAME Real Delve Floor:** Lobby ENDGAME card now reads `delveBestDepth()` so it displays the player’s true deepest Delve floor.
- **Generic Talent Capstones Completed:** Replaced the 3 `Coming soon` fallback capstones (`capA`, `capB`, `capC`) in `_ptGeneric` with real Power, Tempo, and Fortress capstones.
- **Tests:** Added `tests/audit-fixes-8375.test.cjs` and registered it in `package.json`.
