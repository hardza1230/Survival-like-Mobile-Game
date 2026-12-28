<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.261 — Into the Garden
Owner (28 ธ.ค.): story maps for all five Chapter 2 stages, a new trick in every stage, and foes hidden under scenery.
- **Maps:** C2-1 winding forest, C2-2 islands in a marsh, C2-3 honeycomb rooms, C2-4 a house per season round the boss, C2-5 the straight climb to the throne. One room per wave (6 waves + boss). First play is fixed; replays mirror it and swap side rooms. Wave time, foe HP and rewards unchanged.
- **Tricks (help the player only, `SMAP_TRICK`):** bounce caps (leap 260, safe in the air, 3s rest) · glow caps (dry the 20% slow shallows for 10s) · little hives (3 bees, 8s, 30% of hero damage per second) · season houses (3 flowers × 3% heal / damage +15% / speed +15% / foes −15% speed) · memory torches (1.5s each, −5% boss HP, 15% at most).
- **Ambush (`SMAP_AMBUSH`):** one prop per room, not the first or boss room. It shakes for 0.6s, then 3 foes climb out. Once each, waves only.
- **C2-4 floors** now match the room's season. The old parallax leaves are off on map stages.
- Walls and gates are drawn by code until art order 133 arrives.
- Picked by AI: room sizes, spots, ambush range 125, bee sting pace (one a second, in turns).

# Previous delivery: v8.3.260 — Partners Drop In
Owner (28 ธ.ค.): the Unique scene plays too often, so move it to the partner call and make the partner's entrance cooler.
- **Unique:** the full-screen scene on the first Unique of a stage is removed. The skill fires at once.
- **Partner strip:** every call shows a slanted strip with the partner's art, name and buff. The game does not stop. About 11.5% of the screen, above the hero.
- **Sky drop:** a light beam in the partner's colour marks the spot (0.15s), then the partner falls (0.22s) and lands with a cracked floor, light wave, camera shake and a 0.07s freeze. No damage, and the buff starts at the same time as before. VFX Low keeps the drop without effects.
