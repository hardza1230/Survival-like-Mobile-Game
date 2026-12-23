<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.196 — Better hero attacks

Owner: hero attack animations feel odd, and a Chocolate sheet is still badly cut. Owner choices: short shot pose while running, flash together with the shot, release.

- **Cut art:** the old slicer cut at a fixed cell width, so gloves, bursts, boots and hair ended up in the neighbour frame. `scripts/pack-hero-cuts196.py` puts each piece back (11 sheets: Chocolate basic punch + Chef, Momo attack + dash, Taro + Star, Sesame, Yuzu, Mint attack + gale + Snow run). Nothing redrawn; originals in `assets/incoming/hero_cuts196/`.
- **Feet:** enlarged poses sank 5–12 px on every attack. `BP_FOOT` (made by `scripts/measure-hero-foot.py`) keeps every pose on the running foot line; the hit circle does not move.
- **Size:** Taro and Sesame no longer shrink ~20% in the middle of a cast; Mint gale matches her run size.
- **Facing:** standing heroes turn to their target; Chocolate keeps facing the target during a punch while running.
- **Chocolate:** sheets hold two punches; one is drawn per hit now, alternating hands.
- **Owner choices:** `HERO_SHOT` starts the pose on the flash frame; while running a 0.18 s shot pose, at most once per 0.6 s (Momo, Mint, Taro, Sesame, Yuzu).
- Damage, range and attack speed unchanged. Test: `tests/hero-attack-83196.test.cjs`.

# Previous delivery: v8.3.195 — Smoother runs from stage to stage

Owner phone test of 8.3.192 (OPPO A94). Three bugs and the Taro Sentry nerf.

- **Support hero left over in the next stage:** `Next Stage` leaves through `exitStage` without a scene restart, and nothing removed the helper, its aura and its effects. New `supportClear()` (src/27) runs in `showMenu` and at stage start; `_supEpoch` cancels casts that are still queued.
- **One stage stuck slow (C2-4, 132 px/s against 237 in the next stage):** `hitStop` saved the world speed at its start and put it back at its end. A hit-stop that began inside the kill slow-motion restored 35% speed for the rest of the stage (reproduced on the old code). `killSlowmo`, `hitStop` and the Yuzu parade now always return to `1/gameSpeed` (`physSpeedReset`), `physSpeedTick` checks every frame, and `physSpeedClear` runs at menu and stage start.
- **Reload to the title after 4–5 stages (`gfx_lost` 23 Dec):** every stage used 485–560 MB of textures against a 340 MB budget. On small-budget devices (all Android) `installTexHalf` (src/05) sends big effect/monster sheets to the GPU at half resolution; frame sizes, on-screen sizes and hitboxes do not change. Heroes, bosses, floors and menus stay full. Headless with an Android user agent: play 280–303 MB, highest 332 MB on the result screen, flat over 4 chained stages.
- **Taro Sentry Build −30% damage (owner picked):** sentry Ball Lightning damage .30 → .21 of basic power (`taroSwarmProfile`), so zaps, Fade Burst and Tesla Link all drop together. Storm Beacon and the other builds are unchanged. In the owner's C2-4 run the build did 5,384 DPS to the boss; the estimate after the change is about 3,880.
- Test: `tests/support-slow-tex-83195.test.cjs`.
