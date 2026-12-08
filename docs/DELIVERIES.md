<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.124 — Audit fixes: post-boss music, entry sounds on slow loads

- **Post-boss music:** after a post-boss story scene, the game no longer brings the boss battle track back for ~3 s over "Boss Down!" — it returns straight to the stage track.
- **Entry sounds warm up early:** the opening scene, first stage-entry curtain and login sounds (19 small files, ~200 KB) start loading 0.6 s after the title screen appears, so their first play is not silent on a slow connection.
- **Audit (headless, bug-finding only):** no missing files (3,731 checked), no 404s, no code-made sounds, every menu screen shows real art, comic music and voices match their scenes. Open owner decisions are listed in `docs/STATUS.md` (boss contact damage, 2 missing voice lines, first stage entry load speed).
- Test: `tests/av-audit-83124.test.cjs`.

# Previous delivery: v8.3.123 — First 30 minutes: calmer banners, later first side mission

- **FTUE audit (owner picked 3 fixes):** a fresh-save bot played C1-1 to C1-3 and logged every banner and popup. It saw 10–11 banners per minute and 7–9 messages in the first 10 s.
- **Locked systems stay quiet:** the 📖 Codex Rank and 📅 Daily Quest banners only show once that system is open. Sugar and quest progress still count.
- **Boss/miniboss move names once per stage:** the banner (including "gathers power!") shows the first time a move is used in a stage. The red ground warnings still show every time.
- **First side mission at about 20 s:** `SIDE_AUTO_FIRST=20` (was about 5 s, on top of the stage-intro banners). In story stages the first one no longer waits for a new wave.
- Re-test: about 7/min in C1-1 and 6/min in C1-2, the first 10 s down to 3 banners, side mission at 24 s.
- Test: `ftue-calm-83123`.
