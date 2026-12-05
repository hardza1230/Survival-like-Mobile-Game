<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.98 — Speed button is GM-only

- The in-stage x1–x4 speed button was a test tool. Players no longer see it; it shows only when GM mode is on (`speedBtnOn()` in src/00, checked in `hudVisible`).
- Every run still starts at x1, so a hidden button can never leave a player stuck on a faster speed.
- Test: `tests/game-speed.test.cjs` checks players get no button and GM keeps it.

# Previous delivery: v8.3.97 — 30 FPS option in Settings
- Owner: Settings → 🔋 Frame Rate toggles 60 / 30 FPS (default 60). Saved in `settings.fps`, read at boot (`FPS_CAP_SET`), and the limiter reads `fpsCapNow()` every frame so the change applies at once.
- Auto effect reducer (`tickPerf`) now judges FPS against the cap (low < 70 %, high > 92 %), so 30 FPS is not treated as a slow phone (no effect/monster cuts). Lobby hero idle gate and the GM perf "<30 fps" counter are cap-relative too.
- Test: tests/perf-8395.test.cjs (30 cap at 60/90/120 Hz, live cap, saved choice, row, thresholds).
