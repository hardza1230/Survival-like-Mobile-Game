<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.262 — The First Seedfields
Owner (28 ธ.ค.): story maps, tricks and hidden foes for all five Chapter 3 stages. All 15 story stages now have a map.
- **Maps:** C3-1 stacked field furrows, C3-2 orchard clearings winding to a hollow heart, C3-3 glass halls with two wings, C3-4 long halls round the seed vault, C3-5 a mountain that narrows up to the First Tree. One room per wave: 7 waves + boss = 8 rooms, miniboss in room 4. Wave time, foe HP and main rewards unchanged.
- **Tricks (help the player only, `SMAP_TRICK`):** scarecrows (foes within 400 chase it for 5s, not minibosses or bosses, one use) · linked holes (step in one, out of the other, 4s rest) · glass blooms (a shield for one hit, one at most) · golden keys (3 keys in rooms 2, 5, 6; each opens a safe with one loot box in room 7) · seeds of light (3 in rooms 5–7; in the boss room each heals 10% when HP is under 30%).
- **Ambush:** ash piles, hollow apples, broken pots, sealed jars and torn banners hide 3 foes, one spot per room except the first and boss rooms.
- Walls and gates are drawn by code until art order 133 arrives.
- Picked by AI: room sizes, spots, touch ranges, and a 2s gap between light seeds. The light seeds skip the boss heal cap so each one gives its full 10%.

# Previous delivery: v8.3.261 — Into the Garden
Owner (28 ธ.ค.): story maps for all five Chapter 2 stages, a new trick in every stage, and foes hidden under scenery.
- **Maps:** C2-1 winding forest, C2-2 islands in a marsh, C2-3 honeycomb rooms, C2-4 a house per season round the boss, C2-5 the straight climb to the throne. One room per wave (6 waves + boss). First play is fixed; replays mirror it and swap side rooms. Wave time, foe HP and rewards unchanged.
- **Tricks (help the player only, `SMAP_TRICK`):** bounce caps (leap 260, safe in the air, 3s rest) · glow caps (dry the 20% slow shallows for 10s) · little hives (3 bees, 8s, 30% of hero damage per second) · season houses (3 flowers × 3% heal / damage +15% / speed +15% / foes −15% speed) · memory torches (1.5s each, −5% boss HP, 15% at most).
- **Ambush (`SMAP_AMBUSH`):** one prop per room, not the first or boss room. It shakes for 0.6s, then 3 foes climb out. Once each, waves only.
- **C2-4 floors** now match the room's season. The old parallax leaves are off on map stages.
- Walls and gates are drawn by code until art order 133 arrives.
- Picked by AI: room sizes, spots, ambush range 125, bee sting pace (one a second, in turns).
