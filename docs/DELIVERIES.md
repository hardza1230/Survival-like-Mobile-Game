<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.157 — Hard bosses get mods + new Ruby star voice

Owner 14 Dec 2026 (4 items):
- **Hard bosses and minibosses get 1 mod** (`hardBossAffix` · src/28): story Hard only (`storyHard`), 1 random mod with its name tag above the head, from 6 mods (no Swift/Splitter · `HARD_BOSS_AFX_SKIP`). Hooked at the end of `spawnMiniBoss` and `spawnFinalBoss`. Delve/Rift/Boss Rush unchanged.
- **C1-1 deals 2 side cards** (`sideDealN(i)` · `SIDE_DEAL_N_FIRST=2`); every later stage stays at 3.
- **Ruby star tip re-recorded** with ElevenLabs `eleven_v4` (A38 · `scripts/generate-audio-a38-stars.py`): `vo_ruby_guide_stars_1/2` same keys/paths, new text, STT word match 100%, −21.5 LUFS 32k mono. Catalog text and durations updated so the tip speaks again.
- Stars as a resource: owner picked "star milestone rewards" + "⭐ Atlas points" — numbers still to confirm (next version).

Tests: new `tests/story-hard-boss-83157.test.cjs`; `c1-situations-8312` (C1-1 = 2 cards), `story-diff-83156`, `legacy-voice-v4` (A38 rows) updated. Headless: Hard C2-1 → miniboss Armored, boss Volatile with tag, 7/46 mobs modded, no page errors.

# Previous delivery: v8.3.156 — Story difficulty + 3 side missions

Owner (13 Dec): deal side-mission cards at stage start, 3 instead of 2; both piles may repeat; stage stars by difficulty again (Easy 1★ · Medium 2★ · Hard 3★) with a popup on replays; Medium = tougher monsters, Hard = random monster mods. Answers: repeats in both piles · first clear = Easy, old stars kept · existing `DIFFS` numbers · Hard mods on 15% of normal monsters + every Elite.

- **Difficulty popup** (`storyDiffAsk` / `storyDiffPopup`, src/22): cleared Story stages (`storyCleared()>idx`) ask Easy / Medium / Hard before entering (Cancel / back closes); first clear = Easy, no popup. `stageDiff` 1/2/3 uses the existing `DIFFS` (Medium HP ×1.75 · dmg ×1.18 · rewards ×1.85 · Hard ×2.8 / ×1.38 / ×3.0) via `diffMul` and the old boss/mini stageDiff formula.
- **Stars** (`evalStageStars`): mask = `STORY_DIFF_STARS[1,3,7]` for the cleared level, OR'd with stars already earned. Ruby's star tip text updated (its old voice line no longer matches, so it plays silent).
- **Hard mods** (`storyHard`, `hardMobAffix` in src/28, called at the end of `spawnEnemy`): 15% of normal monsters get one `ELITE_AFFIXES` mod (no Splitter/Warden, not Horde/ring spawns, max 24 at once, colour ring only — no name tag or sound); `eliteAffixChance` = 1 on Hard. Bosses/minis none; Delve/Rift untouched.
- **Side missions:** `SIDE_DEAL_N=3`, drawn with repeats (Golem at most once); Combat pile may repeat too (`SIT_STORY_REPEAT`). The stage deal shows a second card row "Side missions" (icon art or emoji + name) instead of the caption line.
- Tests: new `tests/story-diff-83156.test.cjs`; side-deck/card-gacha/banner tests updated. Headless probe: popup → Hard (HP ×2.8), 3 side cards with repeats, mods on ~20% of monsters, no errors.
