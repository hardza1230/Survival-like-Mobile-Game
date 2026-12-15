<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.163 — Clear the Fog fix + closed-test QA fixes

Owner 15 Dec 2026 (phone QA before the 25 Dec closed test):
- **Clear the Fog** (`cleanAirV2Fog`, v3 path in `src/23-game-run-waves.js`): the 9 fog puffs covered the whole screen in solid white. `RenderTexture.draw` ignores its alpha argument for Game Objects, so the puffs were drawn at alpha 1. The brush alpha is now set (FOG_ALPHA × 1.3) before the puffs and reset to 1 after, so hole erasing still works. Test: `tests/fog-puff-alpha-83163.test.cjs`.
- **Loading / title music** `bgm_title` re-encoded +2 dB (owner picked +2): −17.8 LUFS, peak −5.5 dBFS, from the same source in `assets/incoming/audio_title_v2/`.
- **Cloud sync (audit 1.3):** same `rev` but different `lastDev` and `savedAt` now counts as a conflict (ask, or adopt on a fresh save) instead of "same".
- **GM gate:** `GM_ENABLED` now fails closed when the host check throws.
- **check:tests:** removed 3 malformed duplicate entries; added `tests/qa-fixes-83163.test.cjs`.

# Previous delivery: v8.3.162 — New loading music: Morning at the Mochi Gate

Owner 14 Dec 2026:
- **Loading / title music** (`bgm_title`, played by `LoaderMusic` in index.html and on to TAP TO START) replaced with the owner-supplied track "Morning at the Mochi Gate": 176.5 s loop, MP3 80k stereo, level-matched −8 dB to the old theme. Same path and key, no code change. Source in `assets/incoming/audio_title_v2/`.
