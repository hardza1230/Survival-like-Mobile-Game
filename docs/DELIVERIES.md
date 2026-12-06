<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.106 — Longer Story waves, side missions start by themselves, Ritual popup

Owner played (6 Dec): stages end too fast; side missions are far away and rarely played; Ritual not fun, wants a reward-choice popup like the Golem oven; Strawberry shot sound at levels 1–5 (before a build) was still the old one.
- **Waves:** `C1_WAVE_SEC` 24/30 → 48/60 s (owner picked 60 s). Story stage ~5 min instead of ~3.
- **Side missions (`SIDE_AUTO`):** no far objects/pillars to walk to. After 4 s with no mission running and ≥ 25 s left in the wave, the next side mission of the stage starts around the player. The Golem oven still opens by walking to it.
- **Ritual / Grandma's Pot:** ring follows the player (`GP_FOLLOW`), courses end after ≤ 20 s (was 30), and Grandma's Table is a popup (`gpPopup`: pauses, tap a dish to buy with 🍲, Done finishes; leftovers saved as before). QA bots press Done via `_gpPopupDone`.
- **Strawberry pre-build shot:** `Sfx.strawberryShoot` uses the A31 `momo_shot` family, old file as fallback.
- Test: `tests/pacing-ritual-83106.test.cjs`.

# Previous delivery: v8.3.105 — Music at 80k + lobby corner sparkle fix

Owner asked (6 Dec) to raise the music quality that was squashed to 48k in v8.3.94 (picked 80k), and to fix square light boxes at the lobby stage-panel corners.
- **Music 80k:** 51 tracks (stage/menu/story/mission) re-encoded at 80k from the original deliveries, fetched from git history by the ledger sha256 (the clone is shallow). 9 mission/expedition tracks whose originals were already smaller than an 80k encode now ship as the original file. Boss themes in `KEEP_HQ` unchanged. `scripts/compress-assets.py` music rule is now 80k. Music 16.5 → 27.5 MB.
- **Corner sparkle:** `codeSheets` redrew `vfx_lb_sparkle` as one big star before `tuFrames` cut the 2×2 TEMPLE_UI grid, so each cell showed a quarter star with a hard square edge. The redraw now cuts TEMPLE_UI cells first (one star per cell, transparent edges, checked headless) and keeps `_tuDone` on the new texture.
- Test: `tests/music80k-sparkle-83105.test.cjs`.
