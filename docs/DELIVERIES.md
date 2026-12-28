<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.254 — Armor Counts Again
Owner (28 ธ.ค.): apply the boss rules to Nightmare and Story, and make Weave armor matter against bosses.
- **Boss moves are real damage (Nightmare, `DREAM_HIT`):** a normal move deals at least 1.05 × boss damage and a heavy move or body contact at least 2.2 ×, then armor and reductions apply. The forced 12% / 25% of max HP from v8.3.253 is gone.
- **Minimum hit:** 5% of max HP for a normal move and 10% for a heavy move or body contact, in Nightmare and in Story boss fights. C1-1, minibosses, foes and puddles are left out. Story raw damage is unchanged.
- **Share of HP lost, normal / heavy:** Rank 6 at Level 1 = 12% / 25%. Rank 12 = 5% / 10% at Level 1 and 12% / 26% at Level 8 (17% / 36% without Weave armor).
- **Healing in boss fights (`BOSS_HEAL_CAP`):** all steady healing together is at most 1.5% of max HP per second in Story and Nightmare: regen, gear, kills, Berry Leech, Sweet Infusion, hero passives and the Yuzu support aura.
- **Not capped:** nectar, hearts, Unique heals, level-up heals, the 20-kill Harvest heal and the Titan rage heal.

# Previous delivery: v8.3.253 — Bosses Bite Back
Owner (28 ธ.ค.): "never died again after upgrading Weave". Choices: boss damage floor, Dream Level growth, 0.2 s of safety after a hit in Nightmare and Story.
- **Boss bite (`DREAM_HIT`, Nightmare only):** a boss move takes at least 12% of max HP, a heavy move or body contact at least 25%, after armor and reductions and before barriers. Puddles, foes and Story bosses have no floor.
- **Fixed-number moves:** raw damage of boss moves in dreams is at least 0.48 × boss damage (0.8 × for heavy), so patterns with fixed numbers grow with Dream Level.
- **Dream Level growth:** HP +12% and damage +15% per level (was +20% / +10%). Level 8 = ×2.21 HP, ×2.66 damage.
- **Safety after a hit (`HURT_SAFE`):** 0.2 s in Story and Nightmare (was 0.4 s for moves, 0.48 s for foe contact). Body contact with a boss or miniboss keeps 1 s and the push. Other modes are unchanged.
- **Heavy rule picked by the AI:** raw damage ≥ 0.8 × boss damage, whole-arena blasts and the scythe cut.
- **Measured (bot, Rank 6 stats, circling without dodging):** the first death came 16–20 s into the boss fight.
