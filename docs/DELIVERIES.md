<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.298 — Mochi Town Orchard
Mochi town round 2 (owner 1 Jan). `src/29-game-town.js`: world is 1640 wide once C2-4 is cleared (`T.wide`, `TOWN_ORCHARD`), four new unlocks in `TOWN_UNLOCKS` (cart C2-4, peach C2-5, hive C3-1, bakery C3-2).
- **Peach / honey:** `TOWN_PEACH` 2 trees × 4 per 4 h, `TOWN_HONEY` 1 per 3 h up to 4. Helpers on the field pick while away (up to 12 each).
- **Bakery:** Berry cake 30 min w1.6, Peach pie 45 min w2.0. Guest pay is divided by the average weight of the open snacks (`townAvgW`), so income per guest stays 1/8 stage.
- **Snack Cart:** `TOWN_CART` 4 snacks, every 4 h, ×1.3/1.8/2.6, thieves 10/20/35%, robbed = half. Uses waiting guests (1.8 per guest-worth, rounded up), so best play never beats serving; locked by test. Six stops (`TOWN_STOPS`). Result of each leg is saved at once.
- **Art 142 + 146:** 11 files, 0.39 MB, menu lazy (`scripts/pack-orders142-146.py`), code shapes as fallback. Cart art reloads on open if memory relief freed it.
- Old saves get the new fields from `townFix`; a broken trip is dropped.

# Previous delivery: v8.3.297 — Real Art for Bosses, Elites and Dreams
Art orders 147–155 packed by `scripts/pack-orders147-155.py` (3.2 MB, stage/menu lazy, old look kept as fallback): boss gimmick props (`GMK_ART`, `gmkSpr`), Support and Duo moves (`SUP_ART148`, `supTrickArt`), Story touch objects and C2-2 water (`SMAP_TRICK_ART`), thorn wall pieces, 16 card icons, Sugar Chest, Golden Mochi, The Ravenous One, Root Hollow special rooms, Dream Gate planks and edges (`dreamPlankArt`, `dreamEdgeDraw`), 9 stage Elites (`ELITE154`, `eliteArtSize`; picture 130 world px, hit circle unchanged), stage/chapter/difficulty emblems, melted hero on the defeat page (`defeatHero`). Also 9 bot-finding fixes: card slots after Merge, Boss Rush flag leaking into Story, game day never steps back (`gameDate`), Mochi town offline sales count + save repair (`townFix`) + seed tray above plots, Hunger Rift returns to its own page, 5 texts, Hunt the Threat pays 3/6/10/14 currency by tier. Tests: `tests/orders147-155-art.test.cjs`, icons ignored in the `cocoa-builds` baseline.
