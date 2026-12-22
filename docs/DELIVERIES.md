<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.174 — Twist Cream economy and mod rerolls

- Owner 22 Dec. Real runs since 1 Dec: clearing Chapter 1 once pays about 140 Twist Cream, while +10 on all six Gear slots costs 132 and Cream had no other use. Chapters 1 and 2 pay about 380 Cream and 17,100 Sugar.
- Drops in runs halved (src/08): `FORGE_DROP_MUL` .5 → .25 (miniboss, elite, boss, champion, floor) · normal kills 2.8% → 1.4% (`CREAM_KILL_P`) · mission loot 100% → 50% (`CREAM_MISSION_P`). Small fixed rewards (Grandma’s Pot, card jackpots), login, Garden and salvage are unchanged.
- New sink: reroll one mod row for 10 Twist Cream + 300 Sugar, open after Chapter 2 (`MOD_REROLL_COST`, `MOD_REROLL_OPEN`, `Save.modReroll`). Tap a mod row, then Reroll, then confirm. Pays only when the roll works; locked items are refused. Crystal Glaze and Crown Icing still open with Delve.
- Boss wheel and Hunger Rift labels now match what is paid (`grantCurrencyReward(..., exact)`). Before, the label showed the amount before the drop multiplier. Wheel Currency ×1 (×2 from C2-2), JACKPOT ×2, Rift ×2 (hunts of 3 and 4 marks ×3).
- Sugar income unchanged by owner choice. Saved Cream is kept.
- Test `tests/cream-economy-83174.test.cjs`; `gear-simple-8333` and `hunger-rift-83132` updated.

# Previous delivery: v8.3.173 — Stronger early Mint, Strawberry and Taro, lighter Sesame

- Owner 22 Dec, picked from measured numbers (6 heroes in C1-3 Easy, no Gear, waves 1–2, two bot movement styles, about 32 runs per hero): damage per second Mint 14 · Strawberry 15 · Taro 18 · Cocoa 21 · Yuzu 27 · Sesame 81.
- `HERO_EARLY_DMG` (src/00): basic attack damage at run Lv1 Mint ×1.8 · Strawberry ×1.5 · Taro ×1.5, fading in a straight line to the old value at Lv10 (`HERO_EARLY_LV`, `heroEarlyMul`). Lv10 and later are unchanged. Applies to every run, Delve included.
- `HERO_BASIC_DMG.sesame` .47 → .32 at every level.
- `heroBasicMul(ch,lv)` now takes the run level; `castSkill`, the Taro path profile and Glacier Bloom pass it.
- Measured after the change (18–20 runs per hero): Mint 14 → 31 · Strawberry 15 → 24 (noisy) · Taro 18 → 25 · Sesame 81 → 62.
- Test `tests/hero-early-dmg-83173.test.cjs`; `owner-batch-83161` and three Taro tests updated for the new argument.
