<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.223 — Hats and Glasses

Owner request (25 Dec): many more things to wear. This release opens the system; the other 28 items wait for art order 127.

- **Four new Wardrobe slots:** Hats, Glasses, Cheeks and Neck. A tab shows only when its slot has something for sale, so Cheeks and Neck appear with their art. More than six tabs = two rows.
- **On sale now:** Mochi Beret (200 Thread) and Honey Round Glasses (150 Thread). Owner prices for the rest: cheeks 80, neck 150. Looks only, free dyes, saved with outfits.
- **Everyday outfit only, all six heroes:** the shop doll wears Everyday while you browse these tabs, and the bar and the purchase banner say so. The items stay hidden with every other outfit.
- **Placement (`COS_ANCHOR`):** head and neck points for all 58 Everyday sheets (502 frames); two knock-out frames hide the items. Hat size per hero in `COS_WEAR_FIT`, full-body art in `COS_WEAR_CARD`.
- **Removed:** the two GM switches for the test beret and glasses.
- **Art order 127:** 28 still images (hats 9, glasses 7, cheeks 6, neck 6).
- **Tests:** `tests/wear-83223.test.cjs`.

# Previous delivery: v8.3.222 — Living Floors (Chapter 1)

Owner request (25 Dec): the square rooms felt bland. Chapter 1 Story floors now do something and there are places worth walking to. Chapters 2 and 3 follow in later rounds.

- **Floor gimmicks, 4 spots per stage (`FLOOR_KIND`, `FLOOR`, `floorTick`):**
  - C1-1 acid pools: hurt monsters only.
  - C1-2 rushing drains: a channel flashes for 1 s, then a surge sweeps monsters and the hero along.
  - C1-3 lava vents: erupt every 4.6-6.2 s after a 1 s ring.
  - C1-4 ice patches: normal monsters freeze for 1.6 s; the hero is slowed.
  - C1-5 sugar comets: one lands every 8-11 s; standing in the ring gives a Sugar Rush.
- **Damage:** normal monsters 30% of max HP, Elites and minibosses 2%, bosses none, hero 4% (C1-2 and C1-3 only). A monster on acid or ice is hit at most once every 3 s.
- **Points of interest (`POI`, `poiTick`):** 3 jar piles per run (EXP, heart, field item), 1 sugar shrine (stand 2 s: +30% damage and faster attacks for 20 s) and, from C1-2, 1 nest where an Elite and 8 monsters guard one gear box. The blue arrow points to the nearest one within 1000 px when no side mission needs it.
- **Quiet times:** gimmicks pause during side missions; everything is removed when the boss arrives.
- **Art:** reuses the Delve biome art and one shrine icon, loaded only with Chapter 1 stages. No new files.
- **Test:** `tests/floor-poi-83222.test.cjs`.
