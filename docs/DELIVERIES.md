<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.247 — Floating Dream Map
Owner (28 ธ.ค.): forks and dead ends like PoE (layout A, minimap + arrow, every dead end pays, 3 zones), then a real map instead of a painted-over floor, dreamy sky with constellations and colours that change on the way. Ship with code-drawn blocks.
- **Layout** (`dreamLayout`, `DREAM_LAY`): 3×4 grid of islands, two ways to the gate that split and meet, 2–3 dead ends. 600 seeds tested.
- **Blocks:** `dreamIsle` (thick floating island) and `dreamPlank` (bridge slab) are drawn once from the stage floor and reused. Bridges are 360 px wide.
- **Sky:** `dreamSky`/`dreamStars`: nebula, stars, constellations and far islands move slower than the ground; `DREAM_SKY` colours blend along the way and across zones.
- **Dead ends:** nectar, chest or two Elites, never the same twice in a zone.
- **Foes** follow the road (`dreamRoute`, `dreamSteer`). **Minimap** (`dreamMapDraw`) shows visited islands only; the arrow points at the gate.
- **Numbers:** darkness starts at 25 s, 40 px/s. EXP per zone unchanged: a shortcut gives a little less, a full clear a little more.

# Previous delivery: v8.3.246 — The Dream Gate
Owner (28 ธ.ค.): build the Hornet Queen sample of the new endgame, ship it without GM, remove GM mode, and make the route layout random like PoE maps.
- **Dream Gate** (Lobby ENDGAME button, Chapter page Endgame card, after the story): dream → Dream Level 1–3 → dream cards → Enter the Dream. Numbers in `src/12-dream.js`, methods in `src/29-game-dream.js`.
- **Run:** three zones walked upward, sleeping packs, guarded gate, one side room per zone, darkness behind, then the round boss arena. Rule Starving: HP −1%/s, nectar heals 3%.
- **Random layout:** `dreamLayout` rolls the bends, the side room (side and height) and the pack spots for every zone; bad rolls are thrown away. 600 seeds tested.
- **Eight dream cards** that already had code: Elite Parade, Bodyguard, Splitting Jelly, Restless Floor, Sugar Rush, Empty Pantry, Volatile, Glutton Boss.
- **Rewards:** first win per level 20/40/70 Thread, 8/12/18% Heirloom of the boss, 2 gear, Sugar, Hero EXP.
- **GM mode removed** from the game and settings; `gmRetire` restores a save stuck in the GM test save. QA bots use `scripts/qa-bot-cheat.cjs`.
- Art order 131: three new dreams (21 files). Test: `tests/dream-gate-83246.test.cjs`.
