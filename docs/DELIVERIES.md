<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.97 — 30 FPS option in Settings
- Owner: Settings → 🔋 Frame Rate toggles 60 / 30 FPS (default 60). Saved in `settings.fps`, read at boot (`FPS_CAP_SET`), and the limiter reads `fpsCapNow()` every frame so the change applies at once.
- Auto effect reducer (`tickPerf`) now judges FPS against the cap (low < 70 %, high > 92 %), so 30 FPS is not treated as a slow phone (no effect/monster cuts). Lobby hero idle gate and the GM perf "<30 fps" counter are cap-relative too.
- Test: tests/perf-8395.test.cjs (30 cap at 60/90/120 Hz, live cap, saved choice, row, thresholds).

# Previous delivery: v8.3.96 — User Journey: gentler first 15 minutes
- Analysis: 22 real app installs in Supabase (rest = QA bots / web). After the first C1-1 clear the Lobby fired ~8 interruptions in a row (5 feature reveals + login calendar + Gear lesson + star lesson). Testers pressed Quit 4–15 s into C1-1/C1-2 with no data on why.
- ① `FEATURE_OPEN` spread: C1-1 Bazaar + Equipment (what the Gear lesson needs) · C1-2 Forge/Merge + Rewards (login calendar follows) · C1-3 Activities + News · C1-4 Recipe Book/Skills/Bestiary · C2 Garden + Events (unchanged). Max 2 reveals per clear.
- ② `quitContext`: Quit rows now carry what was on screen (seconds in, first-move time, live banner, Ruby talking, deal panel, mission, wave, HP %, foes, FPS, speed). Query 7 in `docs/telemetry/funnel.sql`.
- ③ `newPlayerAutoTutorial`: a new player who lands in the Lobby before finishing the tutorial is taken into it (once per app open). Title tap → s00 → tutorial already existed since v7.9.66.
- Test: tests/journey-8396.test.cjs; rewards-hub updated.
