<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.270 — Seventy-Two Little Things
Owner (29 ธ.ค.): the new art arrived. Order 136 (72 wardrobe items) is in the shop.
- **Wardrobe (order 136, 6 sheets, all 72 cells):** 24 back items in the Wings tab (bags, capes, tails, small wings), 12 hats, 6 glasses, 6 neck items, 12 pets, 12 trails. Prices equal the items already sold per type: back 450, pet 300, hat 200, glasses / neck / trail 150 Thread. Looks only, no power.
- **Packing:** `scripts/pack-wardrobe136.py` cuts the sheets into `assets/art/wardrobe136/` (97 files, 0.98 MB, menu-lazy, loaded per worn or tried item) and prints the code rows. Back / pet / trail use one-frame `_motion` keys; icons share `cos_icons136`.
- **Code:** back items sit smaller than wings (`COS_BACK_K` 0.6 lobby, 0.72 in a stage) and only the winged ones flap (`cosFlap`); neck items have their own collar fit (`COS_NECK_FIT`).
- **Tests:** new `tests/wardrobe136-83270.test.cjs`; `wardrobe` and `wear-83223` counts updated.

# Previous delivery: v8.3.269 — Fifteen Painted Stages
Owner (29 ธ.ค.): Hunt needs tricks, Hollow Trees need more content, Seasonal Harvest becomes a random event, and the new map art arrived.
- **Story map art (orders 132 + 133, all 63 files):** walls, edges, 8-frame gates and 6 props for C1-2 to C3-5 (`scripts/pack-art132-133.py`, 2.6 MB, at most 245 KB per stage, stage-lazy). Props replace every other old one and each boss room has a centrepiece (`SMAP_BIG`); props near a gate are skipped. Belt (C1-3), sewage (C1-2) and embers (C1-5) are scrolling textures (`smapFlow`), frame 0 only. Missing art still falls back to the code-drawn look.
- **Hunt the Threat:** each of the 7 hunters has its own trick (`HN_TRICK`, `hunterTrick*`); break it and the hunter takes ×2 damage for 2 s.
- **Shake the Hollow Trees:** up to 3 shakes per tree, fruit total ×1 → ×2 → ×4, monster chance 20/45/70% (`ST_LUCK`); bomb tree, candy tree; the Great Tree wakes at the end.
- **Seasonal Harvest:** out of the missions (`MISSION_CUT`), now a random event (`HS_EVENT_*`, `harvestEvent*`): 15% per wave from Chapter 2, 35% in C2-4, one season, 20 s, 12 petals = Twist Cream + Sugar. C2-4 draws from the common pool. Nectar Vial charm now comes from Escort the Wisp.
