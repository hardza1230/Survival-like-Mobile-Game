<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.107 — Ritual Reroll, Legend Box, Grandma's leftovers, side missions pause the wave timer

Owner asked (6 Dec, after comparing with PoE Ritual): add reroll and a rare dish, add a final course of revived monsters, make the ring wider and fixed so the player can't walk out, and stop the wave timer during side missions.
- **Ring:** `GP_R=300` (was 210), stays where it spawns (`GP_FOLLOW=false`). `gpClamp` keeps the player inside during courses.
- **Wave timer:** `SIDE_PAUSE_TIMER` + `sideMissionPaused()` stop the wave countdown while a side mission (`_v83Mission`, `_stack`, C1 side event) runs. This reverses the v8.3.28 "timer always runs" rule.
- **Grandma's Table popup:** 🎲 Reroll redraws the dishes not yet taken (`gpReroll`, cost 3 then +3 each time). New rare dish 🌟 Legend Box (35 🍲, gear box `legend`, 8% per slot, at most one).
- **Grandma's leftovers:** after the normal courses, up to 3 of the latest elites/minibosses killed this stage come back (`gpLeftovers`, `_gpKilled` recorded in `killEnemy`, reset each run). Elite = 6 🍲, miniboss = 10 🍲 (×3 HP). Nothing killed = no extra course.
- Test: `tests/ritual-reroll-83107.test.cjs`. QA bot `pool:grandmasPot` finished in 104 s with 0 errors.

# Previous delivery: v8.3.106 — Longer Story waves, side missions start by themselves, Ritual popup

Owner played (6 Dec): stages end too fast; side missions are far away and rarely played; Ritual not fun, wants a reward-choice popup like the Golem oven; Strawberry shot sound at levels 1–5 (before a build) was still the old one.
- **Waves:** `C1_WAVE_SEC` 24/30 → 48/60 s (owner picked 60 s). Story stage ~5 min instead of ~3.
- **Side missions (`SIDE_AUTO`):** no far objects/pillars to walk to. After 4 s with no mission running and ≥ 25 s left in the wave, the next side mission of the stage starts around the player. The Golem oven still opens by walking to it.
- **Ritual / Grandma's Pot:** ring follows the player (`GP_FOLLOW`), courses end after ≤ 20 s (was 30), and Grandma's Table is a popup (`gpPopup`: pauses, tap a dish to buy with 🍲, Done finishes; leftovers saved as before). QA bots press Done via `_gpPopupDone`.
- **Strawberry pre-build shot:** `Sfx.strawberryShoot` uses the A31 `momo_shot` family, old file as fallback.
- Test: `tests/pacing-ritual-83106.test.cjs`.
