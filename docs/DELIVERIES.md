<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.195 — Smoother runs from stage to stage

Owner phone test of 8.3.192 (OPPO A94). Three bugs and the Taro Sentry nerf.

- **Support hero left over in the next stage:** `Next Stage` leaves through `exitStage` without a scene restart, and nothing removed the helper, its aura and its effects. New `supportClear()` (src/27) runs in `showMenu` and at stage start; `_supEpoch` cancels casts that are still queued.
- **One stage stuck slow (C2-4, 132 px/s against 237 in the next stage):** `hitStop` saved the world speed at its start and put it back at its end. A hit-stop that began inside the kill slow-motion restored 35% speed for the rest of the stage (reproduced on the old code). `killSlowmo`, `hitStop` and the Yuzu parade now always return to `1/gameSpeed` (`physSpeedReset`), `physSpeedTick` checks every frame, and `physSpeedClear` runs at menu and stage start.
- **Reload to the title after 4–5 stages (`gfx_lost` 23 Dec):** every stage used 485–560 MB of textures against a 340 MB budget. On small-budget devices (all Android) `installTexHalf` (src/05) sends big effect/monster sheets to the GPU at half resolution; frame sizes, on-screen sizes and hitboxes do not change. Heroes, bosses, floors and menus stay full. Headless with an Android user agent: play 280–303 MB, highest 332 MB on the result screen, flat over 4 chained stages.
- **Taro Sentry Build −30% damage (owner picked):** sentry Ball Lightning damage .30 → .21 of basic power (`taroSwarmProfile`), so zaps, Fade Burst and Tesla Link all drop together. Storm Beacon and the other builds are unchanged. In the owner's C2-4 run the build did 5,384 DPS to the boss; the estimate after the change is about 3,880.
- Test: `tests/support-slow-tex-83195.test.cjs`.

# Previous delivery: v8.3.194 — No more endless invulnerability

- Bug (owner, phone): Yuzu stood on the C1-5 boss and never died. Not Yuzu and not the boss: three Combat Situation hazards (Spore Bloom, thorn wall, Shrinking Arena) passed the map position as the invulnerability seconds, so one hit at x=1500 gave 1,200 s. It also carried into the next stage (owner run: C1-5 boss 244 s and all of C2-1 without a hit). In the code since v8.3.23.
- Reproduced in the real game: one spore hit gave 720 s before, 0.4 s now.
- Fix: the three hazards send .5 s; `hurtPlayer` uses the normal .5 s for anything outside 0–1 s; every stage starts with no leftover invulnerability.
- Same mistake with angles in boss lane/arena attacks (0–2.5 s, or none and repeated hits): now the normal .5 s.
- Placeholder boss / miniboss / Elite art (only when the real art did not load) uses its own hitbox; it was shifted off the body.
- Balance note: runs that felt easy because of this bug will now be harder. Test: `stuck-iframe-83194`.
