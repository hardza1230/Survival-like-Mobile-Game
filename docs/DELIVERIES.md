<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.136 — Legacy voice lines re-recorded at natural speed (Eleven v4)

The audio delivery branch `asset-delivery/legacy-voice-v4` (2 Dec) is wired: 28 voice lines from orders A08/A11/A18/A20/A22/A25/A27 that had been sped up or had pauses trimmed to fit old length caps, re-recorded with Eleven v4 using the same text and voice IDs at natural tempo.
- **Pack:** `scripts/pack-audio-legacy-v4.py` writes each master over the runtime file it replaces (same keys and paths), matched to the old file's loudness, true peak ≤ −1 dB, 32k mono 24 kHz. Total 321 KB.
- **Catalog:** 25 `A07_CATALOG` durations updated (subtitles and the duo-voice lock follow them). Three lines without a catalog row (`vo_ruby_react_golden`, `vo_a25_sup_cocoa/sesame`) play by file length.
- **Effect:** Unique shouts go from ~1.25 s to 1.4–2.4 s; Ruby's tutorial welcome and star guide run ~8 s.
- **Tests:** `assets/incoming/audio_legacy_v4/PACKED.json` maps each new file to the delivery it supersedes, so older order tests keep passing through `tests/_packed.cjs`. The duo-voice test waits for the longer line. New `tests/legacy-voice-v4.test.cjs`.

# Previous delivery: v8.3.135 — Support action art and new field item / Grandma dish icons

Art orders 104 (13 files) and 108 (12 files) from branch `art/support104-items108` are wired into the game.
- **Pack:** `scripts/pack-support104-items108.py` writes `assets/art/support104/` (13 WebP, 478 KB) and `assets/art/items108/` (12 WebP, 99 KB). Cut-ins are 512×192, action cells 160, dust 128×64 and tornado 160, all ≤ 2× on screen. Dust and tornado get luminance alpha.
- **Loading:** stage-lazy only. The chosen support hero's cut-in, action sheet and dust load with the stage. Item and dish art loads from chapter 2.
- **Support (order 104):**
  - `supportAct` swaps the helper to `sup104_act_<id>` (feet at 0.93, 1.27× the old height so the body matches) and back to `char_<id>` for walking and hitting.
  - Frames 0–2 follow the jump arc, frame 3 holds on landing for 220 ms, 4–9 loop while casting, 10–11 play on release (bot Unique and the old buff path).
  - Landing dust is the `sup104_dust` flipbook (~110 px) instead of 7 code circles.
  - The cut-in band shows `sup104_cutin_<id>` instead of the small badge.
- **Field items and dishes (order 108):**
  - Dropped items show `ic_fi_<k>` (40 px) on the old glow circle; the pickup log uses the same icon.
  - Sugar Tornado is the looping `vfx_fi_tornado` (130 px) following the player; Cocoa Decoy is the `fi_decoy_doll` (72 px) standing at the drop point with the old sway.
  - Grandma's dish plates (46 px) and popup cards (44 px, refreshed on reroll) use `ic_gp_<id>`.
- **Fallbacks:** without the art, every spot keeps the old visual (code-animated sprite, dust circles, badge, emoji).
- No numbers, timings or hitboxes changed. Test: `tests/support104-items108-art.test.cjs`.
