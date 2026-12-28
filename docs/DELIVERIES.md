<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.253 — Bosses Bite Back
Owner (28 ธ.ค.): "never died again after upgrading Weave". Choices: boss damage floor, Dream Level growth, 0.2 s of safety after a hit in Nightmare and Story.
- **Boss bite (`DREAM_HIT`, Nightmare only):** a boss move takes at least 12% of max HP, a heavy move or body contact at least 25%, after armor and reductions and before barriers. Puddles, foes and Story bosses have no floor.
- **Fixed-number moves:** raw damage of boss moves in dreams is at least 0.48 × boss damage (0.8 × for heavy), so patterns with fixed numbers grow with Dream Level.
- **Dream Level growth:** HP +12% and damage +15% per level (was +20% / +10%). Level 8 = ×2.21 HP, ×2.66 damage.
- **Safety after a hit (`HURT_SAFE`):** 0.2 s in Story and Nightmare (was 0.4 s for moves, 0.48 s for foe contact). Body contact with a boss or miniboss keeps 1 s and the push. Other modes are unchanged.
- **Heavy rule picked by the AI:** raw damage ≥ 0.8 × boss damage, whole-arena blasts and the scythe cut.
- **Measured (bot, Rank 6 stats, circling without dodging):** the first death came 16–20 s into the boss fight.

# Previous delivery: v8.3.252 — Deeper Dreams
Owner (28 ธ.ค.): open Dream Level 4–8. Choices: steady rewards, and only the two extra card slots as new content.
- **Dream Level 1–8** (`DREAM_LV_MAX`): foes and boss +20% HP and +10% damage per level, compounding (Level 8 = ×3.58 HP, ×1.95 damage).
- **Rewards for 4–8:** first-win Thread 100/130/160/200/250 · Heirloom chance 20/22/24/27/30%.
- **Cards:** slot 2 at Level 4, slot 3 at Level 8.
- **Saves:** a player who already cleared Level 3 gets Level 4 at once.
- **Stats:** a dream run now records its level, zone, cards and filling.
