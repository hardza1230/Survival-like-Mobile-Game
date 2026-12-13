<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.154 — Special Combat Situations + level curve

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

# Previous delivery: v8.3.153 — Horde Rush card

Owner (13 Dec): a screen-filling swarm like other games, low EXP, as a random card in the mission deck, from C1-3, ~100 monsters, ¼ EXP.

- **New deck card `horde` — "Horde Rush" 🌊:** in the mission deck pool from stage index 2 (C1-3). Plays as a survive wave (`o.horde=true`). 10 s in: banner "Horde incoming!" and boss-warn sound, 2 s later 100 weak monsters flood in, 25 per second from all sides.
- **Horde monsters:** basic/fast only, HP 1 (one hit), contact damage ×0.5, never shoot, scale ×0.85, EXP ×¼ (`_xpMul`).
- **Cap:** the on-screen cap is lifted to `maxLive+100` only while horde batches spawn; FPS-lag level lowers the count 25% per level (min 20).
- **Bug fix:** pooled enemy sprites kept `_xpMul` (Herald ¼ / beehive ½) into later spawns — `resetEnemyRuntime` now clears it.
- Constants `HORDE_*` in src/11. Test `tests/horde-rush-83153.test.cjs`.
