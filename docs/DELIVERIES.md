<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.156 — Story difficulty + 3 side missions

Owner (13 Dec): deal side-mission cards at stage start, 3 instead of 2; both piles may repeat; stage stars by difficulty again (Easy 1★ · Medium 2★ · Hard 3★) with a popup on replays; Medium = tougher monsters, Hard = random monster mods. Answers: repeats in both piles · first clear = Easy, old stars kept · existing `DIFFS` numbers · Hard mods on 15% of normal monsters + every Elite.

- **Difficulty popup** (`storyDiffAsk` / `storyDiffPopup`, src/22): cleared Story stages (`storyCleared()>idx`) ask Easy / Medium / Hard before entering (Cancel / back closes); first clear = Easy, no popup. `stageDiff` 1/2/3 uses the existing `DIFFS` (Medium HP ×1.75 · dmg ×1.18 · rewards ×1.85 · Hard ×2.8 / ×1.38 / ×3.0) via `diffMul` and the old boss/mini stageDiff formula.
- **Stars** (`evalStageStars`): mask = `STORY_DIFF_STARS[1,3,7]` for the cleared level, OR'd with stars already earned. Ruby's star tip text updated (its old voice line no longer matches, so it plays silent).
- **Hard mods** (`storyHard`, `hardMobAffix` in src/28, called at the end of `spawnEnemy`): 15% of normal monsters get one `ELITE_AFFIXES` mod (no Splitter/Warden, not Horde/ring spawns, max 24 at once, colour ring only — no name tag or sound); `eliteAffixChance` = 1 on Hard. Bosses/minis none; Delve/Rift untouched.
- **Side missions:** `SIDE_DEAL_N=3`, drawn with repeats (Golem at most once); Combat pile may repeat too (`SIT_STORY_REPEAT`). The stage deal shows a second card row "Side missions" (icon art or emoji + name) instead of the caption line.
- Tests: new `tests/story-diff-83156.test.cjs`; side-deck/card-gacha/banner tests updated. Headless probe: popup → Hard (HP ×2.8), 3 side cards with repeats, mods on ~20% of monsters, no errors.

# Previous delivery: v8.3.155 — Gacha card piles (per-card rates)

Owner (13 Dec): the card piles should work like gacha — every card has its own chance. Answers: per-card rates for Combat; side events rated in every slot; Atlas ranks ×1.5/×2/×3; side events equal weight with the home-stage card ×2; % shown only in the Atlas.

- **Combat pile = one roll per normal wave** (`rollCombatSituation(d,w,true)`): the 4 special cards (`SITU_SPECIAL_RATE` 10% each, from C1-3) share the pile with the 46 normal cards at `CARD_RATE` common 1.5 / rare 1.25 / epic 1.2 / legend .8 / mythic .3 (sum 60 → pile 100%). Kept: stage theme ×2, C1 Epic+ ×0.5, Lucky week, no repeat of the last 6, C1-1 wave 1 Ambush. `situSpecialRoll` removed.
- **Side events = gacha** (`sideRollDeck`): both slots drawn from unlocked events (home ≤ stage; `only` missions stay in their stage) with `SIDE_RATE` 1 and home-stage card ×`SIDE_HOME_MUL` 2, no duplicates. C1-1 still has only Hunger Herald.
- **Mission Atlas:** rows for every card (4 special · 46 situations by rarity · side events) before the old mission trees; each card 3 ranks ⭐ 1/2/3 = ×1.5/×2/×3 (`CARD_RANK_MUL`) from the shared budget; row shows % per wave (side events: draw weight). v8.3.154 special ranks migrate to `matlas.card`. Reset refunds all.
- Delve still uses its own `delveSitPick`. Tests: new `tests/card-gacha-83155.test.cjs`; side-deck/phase2/phase3/sit-deck checks updated to the new rates.
