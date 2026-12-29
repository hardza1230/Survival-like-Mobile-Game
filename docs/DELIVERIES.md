<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.269 — Fifteen Painted Stages
Owner (29 ธ.ค.): Hunt needs tricks, Hollow Trees need more content, Seasonal Harvest becomes a random event, and the new map art arrived.
- **Story map art (orders 132 + 133, all 63 files):** walls, edges, 8-frame gates and 6 props for C1-2 to C3-5 (`scripts/pack-art132-133.py`, 2.6 MB, at most 245 KB per stage, stage-lazy). Props replace every other old one and each boss room has a centrepiece (`SMAP_BIG`); props near a gate are skipped. Belt (C1-3), sewage (C1-2) and embers (C1-5) are scrolling textures (`smapFlow`), frame 0 only. Missing art still falls back to the code-drawn look.
- **Hunt the Threat:** each of the 7 hunters has its own trick (`HN_TRICK`, `hunterTrick*`); break it and the hunter takes ×2 damage for 2 s.
- **Shake the Hollow Trees:** up to 3 shakes per tree, fruit total ×1 → ×2 → ×4, monster chance 20/45/70% (`ST_LUCK`); bomb tree, candy tree; the Great Tree wakes at the end.
- **Seasonal Harvest:** out of the missions (`MISSION_CUT`), now a random event (`HS_EVENT_*`, `harvestEvent*`): 15% per wave from Chapter 2, 35% in C2-4, one season, 20 s, 12 petals = Twist Cream + Sugar. C2-4 draws from the common pool. Nectar Vial charm now comes from Escort the Wisp.

# Previous delivery: v8.3.268 — Lanterns and Eight Dishes
Owner (29 ธ.ค.): Grandma’s Table should offer more dishes, and Escort the Wisp must fit the room-by-room stages.
- **Grandma’s Table:** 8 dishes at once (`GP_SLOTS=8`, 2 columns × 4 rows, plate on the left). Six new dishes: Warm Broth 5 (heal 40%, Chapter 1 only; Chapter 2 has Tea), Kitchen Part 8 (after C1-4, bag not full), Charm Crumbs 10 (+5 pieces, charms open), Rice Shield 12 (blocks 3 hits), Soda Float 14 (Unique ready now), Level Bun 18 (Chapters 1–2; Chapter 3 has Cake). Legend Box chance 8% → 4% per slot, so about the same per table.
- **Escort the Wisp:** three lanterns in the current room (`wispSpots`), 10 defeats each (`WISP_LAN`, `wispKill`). A defeat counts when the monster or the hero is inside the light (170 px). Red raiders come every 7 s; one that reaches the Wisp steals 2 defeats. The Wisp cannot die, no bleeding outside. If the hero moves to the next room, unlit lanterns follow and keep their count. A lit lantern clears nearby shots, pushes monsters and heals 8%.
- **Ruby line A47:** “Fight in the lantern light! Keep raiders off the Wisp!” (ElevenLabs) replaces the old bleed line.
- Removed: cursed cores for this mission, `escortShadowStrike`, `purifyCore`. Art order 137: `ic_gp_honey` → `ic_gp_soda`.
