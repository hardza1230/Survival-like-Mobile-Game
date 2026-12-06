<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.108 — New field items and Grandma dishes, gear opens on pickup

Owner (6 Dec): item pool felt small (ground drops and Grandma's dishes); gear boxes only open at stage end; golem parts are hard to notice when picked up. Picked the 10-item set with these numbers.
- **Field items (`FIELD_ITEMS`, from C2):** 🍡 Dango Bomb (15% max HP to every foe on screen, bosses/minibosses 3%) · 🧊 Jelly Freeze (3 s, bosses 0.8 s) · 🌀 Sugar Tornado (8 s, pulls EXP within 260) · 🍫 Cocoa Decoy from C3 (6 s, radius 400, reuses `_decoyT`). Drop 6% from crates, 20% from elites, one on the ground at a time, ≥ 40 s apart. Used on pickup.
- **Grandma dishes (until stage end, `GP_DISH_FX`):** 🍵 Tea 6 (full heal + 20% speed 20 s) · 🍙 Onigiri 12 (loot ×1.5) · 🍜 Stew 14 (+15% max HP) · 🧶 Thread Spool 15 (×2) · C3: 🌶️ Curry 16 (+20% damage) · 🎂 Cake 20 (+1 level, opens after the popup closes).
- **Gear opens on pickup (`GEAR_OPEN_NOW`):** `gearOpenNow` grants right away, shows name and rarity colour (banner for Epic/Legend), result screen still lists everything (`_preOpened`). Ritual box dishes open the same way.
- **Golem parts:** pickup shows in the pickup log and the float text shows bag count n/12.
- Art order `docs/art_orders/108_FIELD_ITEMS_DISHES.md` (12 files). Cut ideas went to `docs/IDEAS.md`.
- Test: `tests/items-open-now-83108.test.cjs`. QA bots (C2/C3 missions, mortal, Ritual): 0 errors.

# Previous delivery: v8.3.107 — Ritual Reroll, Legend Box, Grandma's leftovers, side missions pause the wave timer

Owner asked (6 Dec, after comparing with PoE Ritual): add reroll and a rare dish, add a final course of revived monsters, make the ring wider and fixed so the player can't walk out, and stop the wave timer during side missions.
- **Ring:** `GP_R=300` (was 210), stays where it spawns (`GP_FOLLOW=false`). `gpClamp` keeps the player inside during courses.
- **Wave timer:** `SIDE_PAUSE_TIMER` + `sideMissionPaused()` stop the wave countdown while a side mission (`_v83Mission`, `_stack`, C1 side event) runs. This reverses the v8.3.28 "timer always runs" rule.
- **Grandma's Table popup:** 🎲 Reroll redraws the dishes not yet taken (`gpReroll`, cost 3 then +3 each time). New rare dish 🌟 Legend Box (35 🍲, gear box `legend`, 8% per slot, at most one).
- **Grandma's leftovers:** after the normal courses, up to 3 of the latest elites/minibosses killed this stage come back (`gpLeftovers`, `_gpKilled` recorded in `killEnemy`, reset each run). Elite = 6 🍲, miniboss = 10 🍲 (×3 HP). Nothing killed = no extra course.
- Test: `tests/ritual-reroll-83107.test.cjs`. QA bot `pool:grandmasPot` finished in 104 s with 0 errors.
