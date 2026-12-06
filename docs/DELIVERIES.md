<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.105 — Music at 80k + lobby corner sparkle fix

Owner asked (6 Dec) to raise the music quality that was squashed to 48k in v8.3.94 (picked 80k), and to fix square light boxes at the lobby stage-panel corners.
- **Music 80k:** 50 tracks (stage/menu/story/mission) re-encoded at 80k from the original deliveries, fetched from git history by the ledger sha256 (the clone is shallow). 9 mission/expedition tracks whose originals were already smaller than an 80k encode now ship as the original file. Boss themes in `KEEP_HQ` unchanged. `scripts/compress-assets.py` music rule is now 80k. Music 16.5 → 27.5 MB.
- **Corner sparkle:** `codeSheets` redrew `vfx_lb_sparkle` as one big star before `tuFrames` cut the 2×2 TEMPLE_UI grid, so each cell showed a quarter star with a hard square edge. The redraw now cuts TEMPLE_UI cells first (one star per cell, transparent edges, checked headless) and keeps `_tuDone` on the new texture.
- Test: `tests/music80k-sparkle-83105.test.cjs`.

# Previous delivery: v8.3.104 — Fix black boxes with a green border

Owner saw black boxes with a green border in the Store APK (6 Dec). This is Phaser's missing-texture image, not missing art in the APK.
- **Cause:** the loaders (`preloadAll`, `ensureGroup` + retry, `ensureDeferred`) treated code-drawn VFX textures (`vfx_glow`/`vfx_ring`/`vfx_line`, marked `_codeTex` by `codeGenericTex`) as boot placeholders. They removed them and reloaded the file; `codeGenericTex` then swapped the file back to the code texture every second. Images made in that gap (chest glow, gacha glow, skill glows, ~85 places) got the `__MISSING` texture.
- **Fix:** all loader checks now count `_codeTex` textures as real, the same rule as `realTex`. Found with a headless missing-texture tracer over the QA bots: after the fix `vfx_glow` is no longer removed and no visible missing textures appear.
- Test: `tests/code-tex-keep-83104.test.cjs`.
