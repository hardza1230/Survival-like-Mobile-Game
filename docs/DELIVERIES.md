<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.109 — Sounds that ended too abruptly now have proper tails

Owner asked (6 Dec): "are there sounds that are too short?" Audited all 1,745 audio files (last 30 ms level vs peak), ignoring loops, ticks and voice blips.
- **Packed too short (10 files):** `sfx_yz_bite`, `sfx_forge_no_points`, `sfx_forge_pick`, `sfx_stage_star_1/2`, `sfx_merge_select`, `sfx_dq_done`, `sfx_speed_change_x2/x4`, `sfx_kill_freeze` were cut to 0.07–0.25 s when packed; re-packed from their originals (0.27–0.48 s, 64k mono). Arena loops (`fog`, `sweep`, `pod_shield`) kept as they were.
- **Source ended abruptly (17 files, order A33):** regenerated once each with ElevenLabs (owner: no 3 takes), longer with a fading tail, loudness matched to the old file (loudest 100 ms), same keys and paths, no code change. `sfx_st_stun` needed a second take (first was too quiet). ~91 credits.
- Docs: `docs/audio_orders/A33_ABRUPT_TAILS.md`; originals in `assets/incoming/audio_a33/`.

# Previous delivery: v8.3.108 — New field items and Grandma dishes, gear opens on pickup

Owner (6 Dec): item pool felt small (ground drops and Grandma's dishes); gear boxes only open at stage end; golem parts are hard to notice when picked up. Picked the 10-item set with these numbers.
- **Field items (`FIELD_ITEMS`, from C2):** 🍡 Dango Bomb (15% max HP to every foe on screen, bosses/minibosses 3%) · 🧊 Jelly Freeze (3 s, bosses 0.8 s) · 🌀 Sugar Tornado (8 s, pulls EXP within 260) · 🍫 Cocoa Decoy from C3 (6 s, radius 400, reuses `_decoyT`). Drop 6% from crates, 20% from elites, one on the ground at a time, ≥ 40 s apart. Used on pickup.
- **Grandma dishes (until stage end, `GP_DISH_FX`):** 🍵 Tea 6 (full heal + 20% speed 20 s) · 🍙 Onigiri 12 (loot ×1.5) · 🍜 Stew 14 (+15% max HP) · 🧶 Thread Spool 15 (×2) · C3: 🌶️ Curry 16 (+20% damage) · 🎂 Cake 20 (+1 level, opens after the popup closes).
- **Gear opens on pickup (`GEAR_OPEN_NOW`):** `gearOpenNow` grants right away, shows name and rarity colour (banner for Epic/Legend), result screen still lists everything (`_preOpened`). Ritual box dishes open the same way.
- **Golem parts:** pickup shows in the pickup log and the float text shows bag count n/12.
- Art order `docs/art_orders/108_FIELD_ITEMS_DISHES.md` (12 files). Cut ideas went to `docs/IDEAS.md`.
- Test: `tests/items-open-now-83108.test.cjs`. QA bots (C2/C3 missions, mortal, Ritual): 0 errors.
