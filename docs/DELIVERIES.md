<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.220 — Mission Popup Art

Owner requests (25 Dec): art for mission popups, smaller pre-stage cards. Art orders 124, 125 and 126 (54 files) arrived and are wired.

- **Mission popups (order 126):** the Start / Skip box, pot ready, Grandma's Table, Golem bake, Harvest and Take / Risk popups have a painted frame and a header scene (`popHead`, `popFrame`, `popPlate`). The scene is cropped on short screens and hidden below 90 px of free room.
- **Popup icons:** 8 new dish icons, Serve / Salty / Spicy and the Flavor pot. Existing art replaces emoji for Golem parts, curse cards and the centre of the curse ring.
- **Upgrade Forge (order 125):** candy forge background, anvil, cookie hammer and 4 effects (absorb, spark, burst, +5 bonus). The item sits higher (27% -> 21.5% of the screen) to rest on the anvil.
- **Mission charms (order 124):** 8 charms and 8 pieces in the charm window, the stage page bar and the pickup log.
- **Pre-stage cards:** 104 -> 76 px on a 360 px wide phone (`DEAL_CARD_W`); long names keep three lines inside the card.
- **Loading:** 1.18 MB WebP. Popup art loads with the missions of that stage and is freed with them (`MISSION_TEX_FAM`, `popArtNeed`); charms and forge load on their pages. Missing art keeps the old boxes and emoji.
- Rewards, prices, timings and buttons are unchanged.
- Tests: `tests/art124-126-83220.test.cjs`; pack script `scripts/pack-art124-125-126.py`.

# Previous delivery: v8.3.219 — Upgrade Forge

Owner request (25 Dec): upgrading gear had too little animation and too few steps. Options picked by the owner.

- **Upgrade screen (`gearUpScreen`):** the Upgrade button opens a full screen for that item: stats before and after, a 5-step bar to the next bonus, the weakest mod, and buttons for +1, ×5 and Max with their prices. ×5 and Max on the Equipment page open it and start at once.
- **Scene (about 1.3 s):** ingredients fly in, three hammer hits grow stronger and heat the item, then a light burst; the level pops and ATK counts up. ×5 and Max use six fast hits and one result.
- **Every +5:** the lights dim and the raised mod flips from its old value to its new one.
- **Safe:** cost is paid and saved before the scene. A tap skips it after 0.3 s, and buttons wait 0.26 s after the result, so a skip tap cannot buy another level. With effects off or reduced motion the result shows at once.
- Prices, power and the no-failure rule are unchanged. Existing art and sounds only; art order 125 (7 files) is ready.
- Tests: `tests/gear-upgrade-screen-83219.test.cjs`.
