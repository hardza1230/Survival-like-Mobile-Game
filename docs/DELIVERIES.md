<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.282 — Root Hollow and Nightmare Fixes

- `?qa=1` (new `src/31-qa-mode.js`): skips the title, mirrors every canvas button as a named HTML button, `window.qa.state() / list() / press(name) / tap(x,y)`; Tab + Enter work on the panel. No cheats; runs are tagged `qa_bot`. Without `?qa=1` nothing changes.
- Root Hollow: app closed mid-room keeps half the Sugar (same as Quit); closed at the doors keeps all. A crash mid-room also counts as half.
- Dream Gate bosses no longer get the Story "+HP per level" on top of their own HP.
- Waiting for the owner: hidden ×1.6 on Hard bosses (L1) and a cap for Story boss HP per level.
- Test: `tests/qa-mode-83282.test.cjs`.

# Previous delivery: v8.3.281 — Playtest Round 1 Fixes

- Source: owner's PLAYTEST-round1.md, each item checked against the code first.
- Chests: result stored in `Save.data.pendingChest` with the payment (`loginChest` for the login calendar); `chestPendingClaim` (src/22) gives it on the next menu if the app closed before the reveal.
- Cloud: no push while the cloud copy is being read or after a failed read (retry 30 s); a lost local save takes the cloud copy; Reset while offline is remembered per account (`mochi_reset_uid`); pending push cancelled on adopt/resolve.
- Revive (ad): `Stats.resume` continues the same run, so a win counts for daily quests, hero wins and stats; the Delve bag is stored again.
- Quit stage paid hero EXP twice (0.4 + 0.5 per kill) → only the 0.4 shown on the summary.
- Chapter 3: rest wave follows the miniboss (`chapterRestWave`), wave 3 is 60 s like the others (was 45 s).
- A boss queued behind a card waits for any other popup; cards and summary are laid out again after a resize; rotating the phone mid-stage opens Pause; loading tip timer stops.
- Not changed, waiting for the owner: L1–L9, G1, G5, G7 (balance or earlier owner decisions). Not done: U1, U2, U5, T1, P1–P5, G8.
- Test: `tests/playtest-fixes-83281.test.cjs`.
