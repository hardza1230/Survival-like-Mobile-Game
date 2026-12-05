<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.96 — User Journey: gentler first 15 minutes
- Analysis: 22 real app installs in Supabase (rest = QA bots / web). After the first C1-1 clear the Lobby fired ~8 interruptions in a row (5 feature reveals + login calendar + Gear lesson + star lesson). Testers pressed Quit 4–15 s into C1-1/C1-2 with no data on why.
- ① `FEATURE_OPEN` spread: C1-1 Bazaar + Equipment (what the Gear lesson needs) · C1-2 Forge/Merge + Rewards (login calendar follows) · C1-3 Activities + News · C1-4 Recipe Book/Skills/Bestiary · C2 Garden + Events (unchanged). Max 2 reveals per clear.
- ② `quitContext`: Quit rows now carry what was on screen (seconds in, first-move time, live banner, Ruby talking, deal panel, mission, wave, HP %, foes, FPS, speed). Query 7 in `docs/telemetry/funnel.sql`.
- ③ `newPlayerAutoTutorial`: a new player who lands in the Lobby before finishing the tutorial is taken into it (once per app open). Title tap → s00 → tutorial already existed since v7.9.66.
- Test: tests/journey-8396.test.cjs; rewards-hub updated.

# Previous delivery: v8.3.95 — 60 FPS cap, lighter shadows and pooled VFX; bug button removed
- A `FPS_CAP=60`: 90/120 Hz phones drew the game 90–120 times a second (heat → throttling → stutter). Own limiter `fpsCapStep` (src/30) because Phaser's `fps.limit` drops 90 Hz to 45 and jittery 60 Hz to 30; `actualFps` counts drawn frames only, so the auto effect reducer (`tickPerf`) still sees real FPS.
- B drop shadows under orbs/loot: one canvas texture `mm_drop_shadow` + image pool instead of redrawing 2 ellipses per item every frame (up to 260 items). Same size, position and darkness.
- C pools: `spawnFxAnim` one-shot sprites reuse via `fxAnimGet`/`fxAnimFree` (trackers released through the 'destroy' event, outline sprites still destroyed); 8 vfx_ring/glow/line one-shots via `fxImg`/`fxFree`. `FX_POOL_MAX=24` per key.
- Owner: bug reporting removed for players (`QA_PLAYER_ON=false`: no 🐞 button, no auto error/screenshot upload). GM and nightly QA bots still report. Play stats + events (`run_stats`) kept until the end of Closed test, then opt-in (Settings → Share Play Stats).
- Test: tests/perf-8395.test.cjs; qa-report updated.
