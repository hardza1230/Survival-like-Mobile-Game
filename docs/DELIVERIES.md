<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.118 — Your Support hero is a bot that fights on its own, then casts its Unique

- **Owner 6 Dec (all recommended options):** after the call, the Support lands and buffs you (8 s) right away, then walks on its own for **10 s**, chasing the nearest foe within **250 px** of the main hero and hitting every 0.5 s for **40%** of the main hero's real damage per second.
- Uses the hero's **real art**: run sheet `char_<id>_run` and its own projectile/hit VFX (`SUPPORT_BOT_FX`: Momo seed, Mint shard, Cocoa punch (melee), Taro spark, Yuzu arrow, Sesame orb). Stage-lazy only for the chosen Support. No art = order 110 shot → colour circle.
- At 10 s: cut-in with the Unique name, 0.9 s charge, then its **real Unique** once (Momo Strawberry Rebound / Yuzu Meteor Peel fall on targets · Mint Mint Gale / Cocoa Colossus Fist / Taro Plasma Field ring · Sesame Prism Barrage beams), then it vanishes. Per target = max(kit base × 40%, main DPS × 0.4 × 2 s), bosses ×0.8.
- Config: `SUPPORT_BOT=true, SUPPORT_BOT_SEC=10, SUPPORT_BOT_LEASH=250, SUPPORT_BOT_SPD=230, SUPPORT_BOT_CAST_MS=900, SUPPORT_BOT_UQ_POW=.4, SUPPORT_BOT_UQ_SEC=2`. Turning `SUPPORT_BOT` off restores the v8.3.115 stand-and-shoot mode.
- Test: `support-bot-83118`.

# Previous delivery: v8.3.117 — Art 109 and 110 wired: opening panel 3 redraw and Support shots

- **Order 109:** the opening panel 3 townspeople and mochi layers were redrawn whole (no holes where characters overlapped). Packed over the same `assets/art/scrollstory99/ss_p03_*.webp` paths with `scripts/pack-scrollstory109.py`; `SS99_BOX` rows updated to the new trims.
- **Order 110:** 6 hero shot loops `sup110_shot_<id>` (32 px frames, shown 28 px, ADD, rotated toward the target) + Cocoa hit `sup110_hit_cocoa`. Other heroes' hits use the existing `sup100_hit_<id>` (shown 56 px). Stage-lazy only for the chosen Support. No art = the old colour circle and `vfxHitRing`. Packer `scripts/pack-support110.py` (21 KB total).
- Test: `art-109-110-83117`.
