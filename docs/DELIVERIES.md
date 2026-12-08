<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.123 — First 30 minutes: calmer banners, later first side mission

- **FTUE audit (owner picked 3 fixes):** a fresh-save bot played C1-1 to C1-3 and logged every banner and popup. It saw 10–11 banners per minute and 7–9 messages in the first 10 s.
- **Locked systems stay quiet:** the 📖 Codex Rank and 📅 Daily Quest banners only show once that system is open. Sugar and quest progress still count.
- **Boss/miniboss move names once per stage:** the banner (including "gathers power!") shows the first time a move is used in a stage. The red ground warnings still show every time.
- **First side mission at about 20 s:** `SIDE_AUTO_FIRST=20` (was about 5 s, on top of the stage-intro banners). In story stages the first one no longer waits for a new wave.
- Re-test: about 7/min in C1-1 and 6/min in C1-2, the first 10 s down to 3 banners, side mission at 24 s.
- Test: `ftue-calm-83123`.

# Previous delivery: v8.3.122 — Perf audit: endless animations no longer pile up

- **Perf audit (owner asked):** CPU profile plus memory and tween counts across 3 back-to-back C2-5 runs.
- **Leak fixed:** looping tweens (`repeat:-1`, 194 in the code) kept running after their object was destroyed. The login-calendar reward icon alone left about 16 per menu visit (49 after 3 runs), all ticking every frame. New `tweenSweep` removes, every 2 s, tweens whose targets are all destroyed game objects. Re-test: the tween count stays flat (~17) instead of growing.
- JS game logic is a small share of the frame in the profile; most time is rendering.
- Test: `tween-sweep-83122`.
