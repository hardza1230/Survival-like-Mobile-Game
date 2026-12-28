<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.263 — Something in the Nest
Owner (28 ธ.ค.): hidden foes in Chapter 1 too. All 15 story stages now have them.
- **Props (`SMAP_AMBUSH`):** C1-1 burrows, C1-2 drain covers, C1-3 furnaces, C1-4 ice cages, C1-5 hunger seals. Existing stage art, no new files.
- **Same rule as Chapters 2–3:** walk within 125, the prop shakes for 0.6s, then 3 basic foes climb out, once per prop. One prop per room in rooms 2–5; none in the first or boss room, and none during miniboss warnings.
- No Chapter 1 tricks were added. Up to 12 extra foes a stage.
- Picked by AI: which prop each stage uses.

# Previous delivery: v8.3.262 — The First Seedfields
Owner (28 ธ.ค.): story maps, tricks and hidden foes for all five Chapter 3 stages. All 15 story stages now have a map.
- **Maps:** C3-1 stacked field furrows, C3-2 orchard clearings winding to a hollow heart, C3-3 glass halls with two wings, C3-4 long halls round the seed vault, C3-5 a mountain that narrows up to the First Tree. One room per wave: 7 waves + boss = 8 rooms, miniboss in room 4. Wave time, foe HP and main rewards unchanged.
- **Tricks (help the player only, `SMAP_TRICK`):** scarecrows (foes within 400 chase it for 5s, not minibosses or bosses, one use) · linked holes (step in one, out of the other, 4s rest) · glass blooms (a shield for one hit, one at most) · golden keys (3 keys in rooms 2, 5, 6; each opens a safe with one loot box in room 7) · seeds of light (3 in rooms 5–7; in the boss room each heals 10% when HP is under 30%).
- **Ambush:** ash piles, hollow apples, broken pots, sealed jars and torn banners hide 3 foes, one spot per room except the first and boss rooms.
- Walls and gates are drawn by code until art order 133 arrives.
- Picked by AI: room sizes, spots, touch ranges, and a 2s gap between light seeds. The light seeds skip the boss heal cap so each one gives its full 10%.
