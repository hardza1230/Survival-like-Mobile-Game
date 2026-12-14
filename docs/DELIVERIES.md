<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.158 — Stage stars become a resource

Owner 14 Dec 2026 (stars = one shared resource; picked "star milestone rewards" + "Atlas points", 1 star = +1 Atlas cap, 9 tiers every 5 stars):
- **Atlas cap +1 per star** (`maStarCap()` = total stars × `MA_CAP_PER_STAR` 1, added in `maCap`; still clamped at `MA_CAP_MAX` 90). Atlas header shows "Stars +N cap".
- **Star Keeper award** (Awards › Story · id `starsAll`): total stars 5/10/15/20/25/30/35/40/45 → 80 Sugar · 20 Thread · Gold chest · 200 Sugar · 40 Thread · Gold chest · 300 Sugar · 60 Thread · Gold chest + title "Star Keeper". Per-award reward table via `a.rew` in `awReward` (other awards unchanged).
- Tests: new `tests/star-resource-83158.test.cjs`.

# Previous delivery: v8.3.157 — Hard bosses get mods + new Ruby star voice

Owner 14 Dec 2026 (4 items):
- **Hard bosses and minibosses get 1 mod** (`hardBossAffix` · src/28): story Hard only (`storyHard`), 1 random mod with its name tag above the head, from 6 mods (no Swift/Splitter · `HARD_BOSS_AFX_SKIP`). Hooked at the end of `spawnMiniBoss` and `spawnFinalBoss`. Delve/Rift/Boss Rush unchanged.
- **C1-1 deals 2 side cards** (`sideDealN(i)` · `SIDE_DEAL_N_FIRST=2`); every later stage stays at 3.
- **Ruby star tip re-recorded** with ElevenLabs `eleven_v4` (A38 · `scripts/generate-audio-a38-stars.py`): `vo_ruby_guide_stars_1/2` same keys/paths, new text, STT word match 100%, −21.5 LUFS 32k mono. Catalog text and durations updated so the tip speaks again.
- Stars as a resource: owner picked "star milestone rewards" + "⭐ Atlas points" — numbers still to confirm (next version).

Tests: new `tests/story-hard-boss-83157.test.cjs`; `c1-situations-8312` (C1-1 = 2 cards), `story-diff-83156`, `legacy-voice-v4` (A38 rows) updated. Headless: Hard C2-1 → miniboss Armored, boss Volatile with tag, 7/46 mobs modded, no page errors.
