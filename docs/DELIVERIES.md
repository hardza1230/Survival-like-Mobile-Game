<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.221 — The Swarm Bites Back

Owner request (25 Dec): late waves felt too relaxed because only the player grew. Monsters now keep up; hero and card power is unchanged.

- **Wave HP (Chapter 2–3 Story):** normal monsters gain HP every wave, x1 / 1.1 / 1.3 / 1.6 / 1.9 / 2.2 / 2.5 (`STORY_WAVE_HP`). It used to stop at x1.38. Chapter 1 is unchanged.
- **Hunger Meter (Chapter 2–3 Story):** staying above 60% HP for 12 s adds a step (max 5); below 35% HP removes one, at most once every 5 s. Each step: monster damage +15%, speed +4%, spawn rate +10% (same on-screen cap), Sugar +5%. Constants in `HUNGER`; logic in `hungerTick`, HUD in `hungerHud` (top left).
- **Healing:** in the same stages the part of a heal above half HP counts 60%. Max HP gains are not reduced.
- **Elites (from C1-2):** HP x2 / x3 / x4 by chapter (was 1.3 / 2 / 2.5), damage x1.3. Rare Elite: HP x6 (was 4), damage x1.5 (`ELITE_UP`).
- **Hunt the Threat (from C1-2):** hunter HP x2, captain x4.5 (was 1.6 / 3.2) on top of the Elite HP; skill damage doubled; 1.2 s between attacks (was 1.6) (`HUNT_UP`).
- **Unchanged:** C1-1, bosses, side-mission Elites, Golden Thief, endgame modes. The meter and the healing limit pause during boss fights.
- **Stats:** run reports carry the meter peak and average (`hg`).
- **Test:** `tests/hunger-elite-83221.test.cjs`.

# Previous delivery: v8.3.220 — Mission Popup Art

Owner requests (25 Dec): art for mission popups, smaller pre-stage cards. Art orders 124, 125 and 126 (54 files) arrived and are wired.

- **Mission popups (order 126):** the Start / Skip box, pot ready, Grandma's Table, Golem bake, Harvest and Take / Risk popups have a painted frame and a header scene (`popHead`, `popFrame`, `popPlate`). The scene is cropped on short screens and hidden below 90 px of free room.
- **Popup icons:** 8 new dish icons, Serve / Salty / Spicy and the Flavor pot. Existing art replaces emoji for Golem parts, curse cards and the centre of the curse ring.
- **Upgrade Forge (order 125):** candy forge background, anvil, cookie hammer and 4 effects (absorb, spark, burst, +5 bonus). The item sits higher (27% -> 21.5% of the screen) to rest on the anvil.
- **Mission charms (order 124):** 8 charms and 8 pieces in the charm window, the stage page bar and the pickup log.
- **Pre-stage cards:** 104 -> 76 px on a 360 px wide phone (`DEAL_CARD_W`); long names keep three lines inside the card.
- **Loading:** 1.18 MB WebP. Popup art loads with the missions of that stage and is freed with them (`MISSION_TEX_FAM`, `popArtNeed`); charms and forge load on their pages. Missing art keeps the old boxes and emoji.
- Rewards, prices, timings and buttons are unchanged.
- Tests: `tests/art124-126-83220.test.cjs`; pack script `scripts/pack-art124-125-126.py`.
