<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.211 — Card Damage Fix

Owner report (24 Dec): shots hit for tens of thousands at C3-1. The real C3-1 run showed a biggest hit of 105,744 against a 300,614 HP boss.

- **Cause:** `relicDmg` (blasts from cards, relics, gear mods and some Unique mutations) grew +35% per stage, and `damage()` then multiplied it again by weapon power. At C3-1 that was an extra ×4.5. Normal seeds were not affected.
- **Fix (owner approved):** the per-stage bonus is gone. These hits now grow with hero level, damage and weapon only.
- **Effect:** C1-1 unchanged · C1-5 ÷2.4 · C2-1 ÷2.75 · C3-1 ÷4.5 · C3-5 ÷5.9. Applies to every hero (Hot Laps, Sticky Bomb, Crown Breaker, blast relics and mods, some Unique mutations).
- **Watch:** Chapters 2–3 get harder, most of all with a weak weapon.
- Tests: `tests/card-damage-83211.test.cjs`.

# Previous delivery: v8.3.210 — Smash the Chest

Owner picked three ideas to make chests more exciting (24 Dec). Odds, prices and the 10-chest Legend guarantee are the same; only the reveal changed.

- **Smash it yourself (`chestCharge`, `CHEST_HITS`):** tap 3 times. Each hit cracks and shakes the chest, and the colour may jump. With no tap for 1.2 s it smashes itself. Fast tapping opens a chest in about 1 s; a small Skip button replaces tap-to-skip.
- **Upgrade surprise (`CHEST_FLIP`):** 25% of Epic/Legend chests stop one colour low, half open, slam shut in the dark, then break open in the real colour (+0.8 s). It only ever goes up: the colour shown is never better than the prize (`chestPlan`).
- **Mystery silhouette:** Epic/Legend gear lands as a black shape for 0.6 s before it is revealed. Name, confetti and Collect wait for the reveal, so fast taps cannot collect by accident.
- **Longest case with no taps:** about 5.4 s. With VFX off: a short plain opening.
- No new files. Replaces the fixed times of v8.3.209 (`CHEST_MS`). Tests: `tests/chest-smash-83210.test.cjs`.
