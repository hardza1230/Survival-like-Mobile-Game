<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.218 — Gear Polish

Owner request (25 Dec): polish mods, upgrades and merging. Options picked by the owner.

- **Reroll:** Twist Cream and Crystal Glaze rerolls show NOW and NEW side by side; the player keeps one. Prices unchanged. The choice is saved (`modRr`), so closing the game loses nothing.
- **Mods:** new rolls never repeat a mod inside one item (22% of Legend and 35% of Mythic items did). Five mods that do nothing without a shield no longer roll (`MOD_NEEDS_SHIELD`: 43, 61, 62, 71, 95).
- **Upgrades:** every +5 raises the item's weakest mod by one tier (`GEAR_MILESTONE`). Levels gained through a merge count too.
- **Upgrade fix:** weapon and ring ATK was rounded, so a Rare ring showed no gain from +0 to +9. ATK now keeps decimals and rises every upgrade; +0 values are the same.
- **Merge:** the new mod is still random. A result window shows the item, the new mod, raised mods and the refund. It replaces two banners that covered each other.
- **Saves:** mods already on items are not changed; +5 bonuses are not added for levels bought before this version.
- Tests: `tests/gear-polish-83218.test.cjs`.

# Previous delivery: v8.3.217 — Clear Cards, Tougher Bosses

Owner report (25 Dec): special card text was hard to read, the purple ring should darken the surroundings when you leave it, and C3 bosses still died too fast with Strawberry Ricochet.

- **Mutation / Evolution cards:** up to 3 short bullet lines (`CARD_SHORT`, every hero and path), bigger name, no repeated line, Fusion relics in small text below, CHOOSE inside the frame. Full text stays on the Heroes page.
- **Shrinking Arena:** outside the ring fades to dark over 2 s while the player is out and clears in 0.5 s (`ARENA_DARK`). The ring stays lit. Damage unchanged.
- **Boss damage:** Crown Seed (Heart Pinball + Crown Breaker) blasts hit a boss about 17 times a second. In the owner's C3-2 run that was 23,254 damage per second and an 18.8 s boss. Card blasts (`modBoom`) now hit a boss or miniboss at most twice a second (`MOD_BLAST_BOSS`, owner approved) and do not count as Crown Seed hits. Applies to every hero; Mint's Lance Mines are Unique damage and stay as they were.
- **Unchanged:** normal enemies, elites, boss HP.
- Tests: `tests/short-cards-83217.test.cjs`.
