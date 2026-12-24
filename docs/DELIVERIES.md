<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.212 — Boss Percent Damage Fix

Follow-up to v8.3.211 (owner, 24 Dec: fix damage more). The owner's Cocoa Titan run at C2-5 showed boss hits of about 12,000 each (6% of 194,364 HP) from an attack set to at most 3.75–7.5%.

- **Cause:** hits meant to take a fixed % of a boss's max HP went through `damage()` and were multiplied again by weapon attack, relics and gear mods.
- **Fix (`pctHit`):** on bosses and minibosses the % is now exact. Colossus Fist (1.5/3/4.5/7.5%) and its ground crack (half), counter objects kicked into a boss (`bossPctHit`), and four field hazards (0.8–1.5% boss, 3–5% miniboss).
- **Sweet Infusion (`SWEET_HEAL`, owner approved):** heals 0.2% of max HP per 0.3 s of hits instead of 0.5%, and the 0.5 HP minimum is gone. With two Deep Flavor cards that is 1.1% per second, was 2.8%. In the C3-1 run healing gave back 1,227 of 1,545 damage taken.
- **Unchanged:** % values, normal monsters and elites, and the slam's own damage. The boss shield still reduces these hits.
- Tests: `tests/titan-pct-slam.test.cjs`.

# Previous delivery: v8.3.211 — Card Damage Fix

Owner report (24 Dec): shots hit for tens of thousands at C3-1. The real C3-1 run showed a biggest hit of 105,744 against a 300,614 HP boss.

- **Cause:** `relicDmg` (blasts from cards, relics, gear mods and some Unique mutations) grew +35% per stage, and `damage()` then multiplied it again by weapon power. At C3-1 that was an extra ×4.5. Normal seeds were not affected.
- **Fix (owner approved):** the per-stage bonus is gone. These hits now grow with hero level, damage and weapon only.
- **Effect:** C1-1 unchanged · C1-5 ÷2.4 · C2-1 ÷2.75 · C3-1 ÷4.5 · C3-5 ÷5.9. Applies to every hero (Hot Laps, Sticky Bomb, Crown Breaker, blast relics and mods, some Unique mutations).
- **Watch:** Chapters 2–3 get harder, most of all with a weak weapon.
- Tests: `tests/card-damage-83211.test.cjs`.
