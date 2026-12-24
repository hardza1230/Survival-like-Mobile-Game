<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.217 — Clear Cards, Tougher Bosses

Owner report (25 Dec): special card text was hard to read, the purple ring should darken the surroundings when you leave it, and C3 bosses still died too fast with Strawberry Ricochet.

- **Mutation / Evolution cards:** up to 3 short bullet lines (`CARD_SHORT`, every hero and path), bigger name, no repeated line, Fusion relics in small text below, CHOOSE inside the frame. Full text stays on the Heroes page.
- **Shrinking Arena:** outside the ring fades to dark over 2 s while the player is out and clears in 0.5 s (`ARENA_DARK`). The ring stays lit. Damage unchanged.
- **Boss damage:** Crown Seed (Heart Pinball + Crown Breaker) blasts hit a boss about 17 times a second. In the owner's C3-2 run that was 23,254 damage per second and an 18.8 s boss. Card blasts (`modBoom`) now hit a boss or miniboss at most twice a second (`MOD_BLAST_BOSS`, owner approved) and do not count as Crown Seed hits. Applies to every hero; Mint's Lance Mines are Unique damage and stay as they were.
- **Unchanged:** normal enemies, elites, boss HP.
- Tests: `tests/short-cards-83217.test.cjs`.

# Previous delivery: v8.3.216 — Sugar Chest Smash

Owner report (24 Dec): the Sugar Chest effect did not match the other chests. It still used the old gift-emoji reveal, missed by the v8.3.209 / v8.3.210 chest work.

- **Same scene:** the Sugar Chest now goes through `openChest`: drop, 3 smashes, lock flip, silhouette, light pillar, confetti, rarity sounds, Skip.
- **Look:** the silver chest art tinted pink, in the Bazaar card and in the scene (existing art, no new files).
- **Unchanged:** price, odds (68 / 29 / 3), item level range, refund, daily quest count.
- Tests: `tests/sugar-chest-83216.test.cjs`.
