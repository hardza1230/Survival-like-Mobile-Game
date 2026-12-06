<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.117 — Art 109 and 110 wired: opening panel 3 redraw and Support shots

- **Order 109:** the opening panel 3 townspeople and mochi layers were redrawn whole (no holes where characters overlapped). Packed over the same `assets/art/scrollstory99/ss_p03_*.webp` paths with `scripts/pack-scrollstory109.py`; `SS99_BOX` rows updated to the new trims.
- **Order 110:** 6 hero shot loops `sup110_shot_<id>` (32 px frames, shown 28 px, ADD, rotated toward the target) + Cocoa hit `sup110_hit_cocoa`. Other heroes' hits use the existing `sup100_hit_<id>` (shown 56 px). Stage-lazy only for the chosen Support. No art = the old colour circle and `vfxHitRing`. Packer `scripts/pack-support110.py` (21 KB total).
- Test: `art-109-110-83117`.

# Previous delivery: v8.3.116 — Ruby teaches Main and Support in 3 steps

- **Owner (approved "Ruby พาทำ 3 ขั้น"):** the first time Heroes opens after the Support unlocks (clear C1-2), Ruby (1) spotlights another hero card and previews it, (2) spotlights "Set as Support" and sets it, (3) explains the Support button next to Dash (buff + fights by your side). Shown once (`supTaught`); skipped if a Support is already set or Ruby tips are off.
- **Voice A35:** 3 new Ruby lines `vo_ruby_guide_support_1–3` (ElevenLabs, STT checked), text in `SUPPORT_TEACH_LINES`. Order: `docs/audio_orders/A35_SUPPORT_TUTORIAL.md`.
- Test: `support-teach-83116` (voice catalog 593).
