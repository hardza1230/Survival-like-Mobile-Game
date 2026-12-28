<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.248 — Accessories for Every Outfit
Owner (28 ธ.ค.): hats, cheeks, glasses and neck items must work with outfits. Choices: neck on all 12 outfits, hats go over outfits that already have headwear.
- **Cause:** the Wardrobe model switched to Everyday on every accessory tab, so outfits looked locked. It now keeps the worn outfit; Everyday is used only for shirts and shorts.
- **Neck slot** opened: `wearOk` allows all of `COS_WEAR_SLOTS`. Full-body art reuses `COS_NECK` (faces line up across outfits); the neck texture is cached per outfit.
- **In a stage:** `neckAt` takes the head-to-neck distance of the matching Everyday frame, turned and scaled with the head. No new art.
- **Hats over headwear:** `SKINS.no` removed (Sakura, Snowflake, Pastry Chef, Starlight, Summer, Moon Rabbit). Summer Splash also takes glasses, its sunglasses sit on the hat.

# Previous delivery: v8.3.247 — Floating Dream Map
Owner (28 ธ.ค.): forks and dead ends like PoE (layout A, minimap + arrow, every dead end pays, 3 zones), then a real map instead of a painted-over floor, dreamy sky with constellations and colours that change on the way. Ship with code-drawn blocks.
- **Layout** (`dreamLayout`, `DREAM_LAY`): 3×4 grid of islands, two ways to the gate that split and meet, 2–3 dead ends. 600 seeds tested.
- **Blocks:** `dreamIsle` (thick floating island) and `dreamPlank` (bridge slab) are drawn once from the stage floor and reused. Bridges are 360 px wide.
- **Sky:** `dreamSky`/`dreamStars`: nebula, stars, constellations and far islands move slower than the ground; `DREAM_SKY` colours blend along the way and across zones.
- **Dead ends:** nectar, chest or two Elites, never the same twice in a zone.
- **Foes** follow the road (`dreamRoute`, `dreamSteer`). **Minimap** (`dreamMapDraw`) shows visited islands only; the arrow points at the gate.
- **Numbers:** darkness starts at 25 s, 40 px/s. EXP per zone unchanged: a shortcut gives a little less, a full clear a little more.
