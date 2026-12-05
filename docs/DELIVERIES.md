<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.99 — Game feel: Unique nudge and punch, clearer boss warnings

Owner picked 3 game-feel items from the in-stage review (5 Dec). Real Story data: the Unique sat ready but unused ~108 s per cleared stage; bosses cause most deaths (C1-1 boss hits take up to ~45% HP).
- **Unique ready:** brighter ready ring (3 px). After 10 s ready and unused, the button bounces, a ring bursts out and a soft cue plays; at most once per 20 s (`UQ_NUDGE_*`, `uniqueNudge`). Not in the tutorial or while paused.
- **Unique cast punch:** every cast gets a 60 ms hit-stop, a light shake and a 6% zoom-in for ~0.35 s (`uniquePunch`, `_uqZoom` in `applyMainZoom`). At most once per 3 s; low VFX / reduced motion skips the zoom; the shake follows the Shake setting.
- **Boss warnings (Story only):** AoE circles (`spawnHazard`) and charge lanes (`chargeTelegraph`) wait 0.2 s longer (`STORY_TELE_ADD_MS`, `teleMs`); Delve / Rift / Boss Rush / Pinnacle are unchanged. Circles are darker with a thicker rim; charge lanes start brighter. Boss HP and damage are unchanged.
- Test: `tests/feel-8399.test.cjs`.

# Previous delivery: v8.3.98 — Speed button is GM-only

- The in-stage x1–x4 speed button was a test tool. Players no longer see it; it shows only when GM mode is on (`speedBtnOn()` in src/00, checked in `hudVisible`).
- Every run still starts at x1, so a hidden button can never leave a player stuck on a faster speed.
- Test: `tests/game-speed.test.cjs` checks players get no button and GM keeps it.
