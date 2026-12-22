<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.175 — Side missions on waves 2, 4 and 6 in Chapter 2

- Owner 22 Dec: 6-wave stages (all of Chapter 2) start side missions on waves 2, 4, 6 instead of 2, 5, 6. Long missions carry over into the next wave, so the last one sometimes never started before the boss.
- `sideSpreadWaves` (src/00) rounds down instead of to nearest. 5-wave stages stay 2, 4, 5 and 7-wave stages stay 2, 5, 7.
- Test `tests/side-spread.test.cjs` updated; the 7-wave case now uses Chapter 3’s real miniboss wave (4).

# Previous delivery: v8.3.174 — Twist Cream economy and mod rerolls

- Owner 22 Dec. Real runs since 1 Dec: clearing Chapter 1 once pays about 140 Twist Cream, while +10 on all six Gear slots costs 132 and Cream had no other use. Chapters 1 and 2 pay about 380 Cream and 17,100 Sugar.
- Drops in runs halved (src/08): `FORGE_DROP_MUL` .5 → .25 (miniboss, elite, boss, champion, floor) · normal kills 2.8% → 1.4% (`CREAM_KILL_P`) · mission loot 100% → 50% (`CREAM_MISSION_P`). Small fixed rewards (Grandma’s Pot, card jackpots), login, Garden and salvage are unchanged.
- New sink: reroll one mod row for 10 Twist Cream + 300 Sugar, open after Chapter 2 (`MOD_REROLL_COST`, `MOD_REROLL_OPEN`, `Save.modReroll`). Tap a mod row, then Reroll, then confirm. Pays only when the roll works; locked items are refused. Crystal Glaze and Crown Icing still open with Delve.
- Boss wheel and Hunger Rift labels now match what is paid (`grantCurrencyReward(..., exact)`). Before, the label showed the amount before the drop multiplier. Wheel Currency ×1 (×2 from C2-2), JACKPOT ×2, Rift ×2 (hunts of 3 and 4 marks ×3).
- Sugar income unchanged by owner choice. Saved Cream is kept.
- Test `tests/cream-economy-83174.test.cjs`; `gear-simple-8333` and `hunger-rift-83132` updated.
