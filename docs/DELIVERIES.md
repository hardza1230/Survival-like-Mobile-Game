<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.155 — Gacha card piles (per-card rates)

Owner (13 Dec): the card piles should work like gacha — every card has its own chance. Answers: per-card rates for Combat; side events rated in every slot; Atlas ranks ×1.5/×2/×3; side events equal weight with the home-stage card ×2; % shown only in the Atlas.

- **Combat pile = one roll per normal wave** (`rollCombatSituation(d,w,true)`): the 4 special cards (`SITU_SPECIAL_RATE` 10% each, from C1-3) share the pile with the 46 normal cards at `CARD_RATE` common 1.5 / rare 1.25 / epic 1.2 / legend .8 / mythic .3 (sum 60 → pile 100%). Kept: stage theme ×2, C1 Epic+ ×0.5, Lucky week, no repeat of the last 6, C1-1 wave 1 Ambush. `situSpecialRoll` removed.
- **Side events = gacha** (`sideRollDeck`): both slots drawn from unlocked events (home ≤ stage; `only` missions stay in their stage) with `SIDE_RATE` 1 and home-stage card ×`SIDE_HOME_MUL` 2, no duplicates. C1-1 still has only Hunger Herald.
- **Mission Atlas:** rows for every card (4 special · 46 situations by rarity · side events) before the old mission trees; each card 3 ranks ⭐ 1/2/3 = ×1.5/×2/×3 (`CARD_RANK_MUL`) from the shared budget; row shows % per wave (side events: draw weight). v8.3.154 special ranks migrate to `matlas.card`. Reset refunds all.
- Delve still uses its own `delveSitPick`. Tests: new `tests/card-gacha-83155.test.cjs`; side-deck/phase2/phase3/sit-deck checks updated to the new rates.

# Previous delivery: v8.3.154 — Special Combat Situations + level curve

Owner (13 Dec): two piles at stage start (side missions + Combat Situations) with their own rates; rates upgradeable for focus farming; levels rose too fast — higher levels should need more EXP.

- **Fix:** v8.3.153 put Horde Rush in the old mission deck, which Story (continuous combat) no longer deals — it never appeared. Removed from the deck/objectives.
- **4 special Combat Situation cards** in the Story situation pile (`c1PreviewDeal`): every normal wave from C1-3 (not the miniboss wave), each card has `SITU_RATE` 10% (one roll, 40% total) to replace that wave’s normal situation; shown on the deal card (epic frame). Starts 10 s into the wave (`tickSitu`, ends with the wave):
  - 🌊 Horde Rush — 100 weak monsters (HP 1, contact ×0.5, no shooters, ¼ EXP), cap lifted to maxLive+100 while spawning, −25% per lag level.
  - ⚡ Frenzy — every monster this wave ×1.5 speed, ×0.8 HP.
  - 🎯 Shooter Ambush — 12 shooters in a ring (r 260).
  - 👑 Elite Squad — 4 elites in a ring (r 280).
- **Mission Atlas:** new Situation rows (after Chapter 2 like the Atlas) — 3 ranks per card costing ⭐ 1/2/3 from the shared Atlas budget, +5% chance each (max 25%); Reset refunds them.
- **Level curve:** `storyXpNext` +4% per level after Lv5 (`XP_LATE_GROW=.04`, `XP_LATE_FROM=5`): Lv10 79 · Lv20 202 · Lv30 372 (was 66 / 151 / 260).
- Frenzy flag cleared on pooled enemies. Test `tests/combat-situ-83154.test.cjs` (replaces the 83153 test).
