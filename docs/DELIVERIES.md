<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.219 — Upgrade Forge

Owner request (25 Dec): upgrading gear had too little animation and too few steps. Options picked by the owner.

- **Upgrade screen (`gearUpScreen`):** the Upgrade button opens a full screen for that item: stats before and after, a 5-step bar to the next bonus, the weakest mod, and buttons for +1, ×5 and Max with their prices. ×5 and Max on the Equipment page open it and start at once.
- **Scene (about 1.3 s):** ingredients fly in, three hammer hits grow stronger and heat the item, then a light burst; the level pops and ATK counts up. ×5 and Max use six fast hits and one result.
- **Every +5:** the lights dim and the raised mod flips from its old value to its new one.
- **Safe:** cost is paid and saved before the scene. A tap skips it after 0.3 s, and buttons wait 0.26 s after the result, so a skip tap cannot buy another level. With effects off or reduced motion the result shows at once.
- Prices, power and the no-failure rule are unchanged. Existing art and sounds only; art order 125 (7 files) is ready.
- Tests: `tests/gear-upgrade-screen-83219.test.cjs`.

# Previous delivery: v8.3.218 — Gear Polish

Owner request (25 Dec): polish mods, upgrades and merging. Options picked by the owner.

- **Reroll:** Twist Cream and Crystal Glaze rerolls show NOW and NEW side by side; the player keeps one. Prices unchanged. The choice is saved (`modRr`), so closing the game loses nothing.
- **Mods:** new rolls never repeat a mod inside one item (22% of Legend and 35% of Mythic items did). Five mods that do nothing without a shield no longer roll (`MOD_NEEDS_SHIELD`: 43, 61, 62, 71, 95).
- **Upgrades:** every +5 raises the item's weakest mod by one tier (`GEAR_MILESTONE`). Levels gained through a merge count too.
- **Upgrade fix:** weapon and ring ATK was rounded, so a Rare ring showed no gain from +0 to +9. ATK now keeps decimals and rises every upgrade; +0 values are the same.
- **Merge:** the new mod is still random. A result window shows the item, the new mod, raised mods and the refund. It replaces two banners that covered each other.
- **Saves:** mods already on items are not changed; +5 bonuses are not added for levels bought before this version.
- Tests: `tests/gear-polish-83218.test.cjs`.
