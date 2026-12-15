<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.164 — Owner batch: Mint, boss cages, side deck, ting sound

Owner 15 Dec 2026 (phone play):
- **Mint** basic damage `HERO_BASIC_DMG.mint` .38 → .55 (owner picked +45%).
- **Boss cages trap for real:** Wax Cage and Honey Prison walls were visual only (ghost acid pools). New `bossWall` places invisible solid `wall` boss objects (`BOSS_WALL_W/H` 70×44, appear after `BOSS_WALL_DELAY` wax .4 s / prison .9 s); shots pass through, they expire with the cage.
- **Side-mission deck C2–C3** (`c1SideDeck`): C1 missions Herald · Mouth · Pot · Pantry join the deck in full version, normal weight (`SIDE_C1_IN_C2`); their roaming art loads when drawn. Golem stays C1-5/C2 only.
- **Equipment:** ⚡ Auto button removed (`GEAR_AUTO_BTN=false`).
- **"Ting ting" while attacking:** Grandma recipes fire up to 8×/s and each played `sfx_recipe_fire` 140 ms apart → now 600 ms (`SFX_RECIPE_GAP_MS`), volume .32 → .22. Crit sound gap .09 → .2 s (`SFX_CRIT_GAP`). Code-generated fallback tones for both removed (owner audio rule).
- **Fog tutorial spotlight:** the fog layer only followed the camera during play, so panning to a far monster showed its edge. The quest spotlight now redraws the fog with the camera.
- **Clear the Fog renamed Flavourless** (mission name and fade/return banners; Ruby's voiced tip unchanged).
- Docs: art order 116 (special monsters for Commander, Juggernaut, Splitters, Minefield, Fortress, Wisp Raider, Root Crawler, Crack Crawler · 24 files).
- Tests: `tests/owner-batch-83164.test.cjs`; `c1-situations-8312` and `mission-reworks-828` updated.

# Previous delivery: v8.3.163 — Clear the Fog fix + closed-test QA fixes

Owner 15 Dec 2026 (phone QA before the 25 Dec closed test):
- **Clear the Fog** (`cleanAirV2Fog`, v3 path in `src/23-game-run-waves.js`): the 9 fog puffs covered the whole screen in solid white. `RenderTexture.draw` ignores its alpha argument for Game Objects, so the puffs were drawn at alpha 1. The brush alpha is now set (FOG_ALPHA × 1.3) before the puffs and reset to 1 after, so hole erasing still works. Test: `tests/fog-puff-alpha-83163.test.cjs`.
- **Loading / title music** `bgm_title` re-encoded +2 dB (owner picked +2): −17.8 LUFS, peak −5.5 dBFS, from the same source in `assets/incoming/audio_title_v2/`.
- **Cloud sync (audit 1.3):** same `rev` but different `lastDev` and `savedAt` now counts as a conflict (ask, or adopt on a fresh save) instead of "same".
- **GM gate:** `GM_ENABLED` now fails closed when the host check throws.
- **check:tests:** removed 3 malformed duplicate entries; added `tests/qa-fixes-83163.test.cjs`.
