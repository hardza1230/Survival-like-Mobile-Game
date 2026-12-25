<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.222 — Living Floors (Chapter 1)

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

# Previous delivery: v8.3.221 — The Swarm Bites Back

Owner request (25 Dec): late waves felt too relaxed because only the player grew. Monsters now keep up; hero and card power is unchanged.

- **Wave HP (Chapter 2–3 Story):** normal monsters gain HP every wave, x1 / 1.1 / 1.3 / 1.6 / 1.9 / 2.2 / 2.5 (`STORY_WAVE_HP`). It used to stop at x1.38. Chapter 1 is unchanged.
- **Hunger Meter (Chapter 2–3 Story):** staying above 60% HP for 12 s adds a step (max 5); below 35% HP removes one, at most once every 5 s. Each step: monster damage +15%, speed +4%, spawn rate +10% (same on-screen cap), Sugar +5%. Constants in `HUNGER`; logic in `hungerTick`, HUD in `hungerHud` (top left).
- **Healing:** in the same stages the part of a heal above half HP counts 60%. Max HP gains are not reduced.
- **Elites (from C1-2):** HP x2 / x3 / x4 by chapter (was 1.3 / 2 / 2.5), damage x1.3. Rare Elite: HP x6 (was 4), damage x1.5 (`ELITE_UP`).
- **Hunt the Threat (from C1-2):** hunter HP x2, captain x4.5 (was 1.6 / 3.2) on top of the Elite HP; skill damage doubled; 1.2 s between attacks (was 1.6) (`HUNT_UP`).
- **Unchanged:** C1-1, bosses, side-mission Elites, Golden Thief, endgame modes. The meter and the healing limit pause during boss fights.
- **Stats:** run reports carry the meter peak and average (`hg`).
- **Test:** `tests/hunger-elite-83221.test.cjs`.
