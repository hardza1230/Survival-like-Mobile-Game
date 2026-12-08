<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.122 — Perf audit: endless animations no longer pile up

- **Perf audit (owner asked):** CPU profile plus memory and tween counts across 3 back-to-back C2-5 runs.
- **Leak fixed:** looping tweens (`repeat:-1`, 194 in the code) kept running after their object was destroyed. The login-calendar reward icon alone left about 16 per menu visit (49 after 3 runs), all ticking every frame. New `tweenSweep` removes, every 2 s, tweens whose targets are all destroyed game objects. Re-test: the tween count stays flat (~17) instead of growing.
- JS game logic is a small share of the frame in the profile; most time is rendering.
- Test: `tween-sweep-83122`.

# Previous delivery: v8.3.121 — Stall audit: Grandma’s Table no longer freezes the screen

- **Audit (owner asked for a stall/crash audit):** ran all 14 side missions as stacked side missions, plus the nightly stage bots with a state-change recorder.
- **Regression from v8.3.120 fixed:** the new "table with no pads means finish" guard also matched while Grandma’s Table popup was open (popup plates have no pad). The mission finished under the popup, `sigClear` tore the popup down without restoring the game state, and the run sat in `cinematic` with nothing to tap (bots hit it about 1 run in 3 at C1-5). The guard now waits for `!S.popup`.
- The popup `cleanup` now restores the game state whenever something else removes it.
- `tickV83Mission` runs only in `play`, so a main-style side mission cannot expire in the same frame a popup opens.
- QA bots: close Grandma’s Oven with Later (`_ovenLater` hook) and tap a curse card in Vault Altar/Trial. These were false "stuck" reports.
- Test: `popup-state-83121`.
