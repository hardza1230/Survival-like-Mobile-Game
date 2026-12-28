<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.256 — One Room per Wave
Owner (28 ธ.ค.): themed maps for C1-3 to C1-5, one room per wave, the finished order 129 monsters, Taro sparks that bounce off the stage, one shared side mission pile, and no Shrine Blessing.
- **Stage maps C1-3, C1-4, C1-5:** L-shaped factory with a moving belt (30% faster only when walking with it) and a chili room · straight ice prison with four cells and ice doors that shatter · a path that circles into the oven in the middle.
- **One wave, one room (C1-1 to C1-5):** every map now has 6 rooms: wave 1, wave 2, miniboss, wave 4, wave 5, boss (was 4). Finishing a part opens the next way. Wave time, foe counts and stats are unchanged.
- **Order 129 complete (41 of 41 sheets):** C3-5 has its own six monsters and eleven C2-3/C2-4 monsters have new art and names. Size, hitbox and stats are unchanged. Memory Book kills and Codex levels stay (`BEST_OLD_SLUG`).
- **Taro Spark:** sparks bounce off the walls of the map, or the edge of an open arena, instead of the screen edge (`taroBounceShape`).
- **Side missions:** one shared pile with equal odds (home stage ×2 and stage-only cards are gone, so Escort and Vault can appear later too). A stage that has not been cleared yet always deals its own new missions, then they join the pile. Atlas ranks still raise a card's odds.
- **Removed:** the Sugar Shrine and its Shrine Blessing buff, both the stage visit in wave 2 and the random event on replays and in Delve. Hollow Shrine (pick 1 of 3 in Delve) is a different feature and stays.
- **Numbers picked by the AI:** room sizes and positions, belt speed, 3 guards per foe cell, cell contents, room names.

# Previous delivery: v8.3.255 — Ant Tunnels and Drain Pipes
Owner (28 ธ.ค.): give every early stage its own themed layout, starting with C1-1 and C1-2 as sketched, and use the new recommended Power table.
- **Stage maps (`src/13-story-map.js`, `src/29-game-story-map.js`):** C1-1 is an ant nest with round dirt chambers and winding tunnels. C1-2 is a wide drain pipe with right-angle bends and basins. Room 1 = waves 1–2, room 2 = miniboss, room 3 = waves 4–5, last room = boss. The next way opens when a part ends and the arrow leads there along the path.
- **Boss waits in its room:** the miniboss and boss appear when the player walks in. After 40 s they come to the player instead. The boss room closes behind the player.
- **First play is fixed, replays vary:** left/right may be mirrored and the C1-1 side rooms may move.
- **C1-1 side rooms:** one with 4 jars and a loot box, one with 4 jars and three acid pools that only hurt monsters. **C1-2 sewage channel:** 20% slower for the player and for foes.
- **Everything stays inside:** foes, missions, floor hazards, crates and drops use the open area through `inMapPt` (`SMAP`). Foes walk the path to the player.
- **Recommended Power (`STAGE_POWER`):** C1 140/200/260/350/500 · C2 700/950/1100/1300/1600 · C3 1700/1900/2100/2800/3400 · Medium ×1.45 · Hard ×2, shown on the difficulty popup. Label only: enemies and rewards are unchanged.
- **Numbers picked by the AI:** room and tunnel sizes, 20% channel slow, 40 s wait, side room contents. Wave timing, foe counts and foe stats are unchanged. Other stages, Delve, Boss Rush and Nightmare keep their arenas.
