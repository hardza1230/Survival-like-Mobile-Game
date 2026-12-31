<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.283 — Bosses Learn New Tricks

- Owner approved the 13-gimmick list and "all in one release". New `src/29-game-gimmicks-boss.js` (`bossGimmick`, called first in `bossThink`): one gimmick per big Story boss from C1-3 to C3-4, C3-5 borrows two per phase. Every difficulty. Not in Dream Gate, Root Hollow, Rift or minibosses.
- Timing: first at 8 s, then every 15 s (up to 4 s later if the boss is still far away); the boss stops every other move. Solved = tired 2 s and +25% damage (`queenTired`); failed = one heavy hit. A hint shows the first time in a fight.
- Old moves of big Story bosses: speed ×1.2 / ×1.3 / ×1.4 and minimum hit 7/14%, 8/16%, 10/20% for C1-3 to C1-5 / Chapter 2 / Chapter 3. C1-1 and C1-2 unchanged. Boss HP unchanged.
- Small numbers picked by AI (sizes, warning times, flower heal 0.3% per second each) are in `GMK` and `BOSS_GMK`.
- A foe touching you just before no longer protects you from a gimmick hit (Dash still does).
- C2-5 and C3-5 load the four Chapter 2 boss sheets when the boss appears (about 19 MB of texture memory).
- Hard: boss and miniboss HP stay at ×4.48 of Easy (2.8 × 1.6, owner). Recommended power on Hard ×2 → ×2.5 and the difficulty popup now says bosses ×4.5. No cap on Story boss HP per level (owner).
- Test: `tests/boss-gimmicks-83283.test.cjs`.

# Previous delivery: v8.3.282 — Root Hollow and Nightmare Fixes

- `?qa=1` (new `src/31-qa-mode.js`): skips the title, mirrors every canvas button as a named HTML button, `window.qa.state() / list() / press(name) / tap(x,y)`; Tab + Enter work on the panel. No cheats; runs are tagged `qa_bot`. Without `?qa=1` nothing changes.
- Root Hollow: app closed mid-room keeps half the Sugar (same as Quit); closed at the doors keeps all. A crash mid-room also counts as half.
- Dream Gate bosses no longer get the Story "+HP per level" on top of their own HP.
- Waiting for the owner: hidden ×1.6 on Hard bosses (L1) and a cap for Story boss HP per level.
- Test: `tests/qa-mode-83282.test.cjs`.
