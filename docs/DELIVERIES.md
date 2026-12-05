<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.95 — 60 FPS cap, lighter shadows and pooled VFX; bug button removed
- A `FPS_CAP=60`: 90/120 Hz phones drew the game 90–120 times a second (heat → throttling → stutter). Own limiter `fpsCapStep` (src/30) because Phaser's `fps.limit` drops 90 Hz to 45 and jittery 60 Hz to 30; `actualFps` counts drawn frames only, so the auto effect reducer (`tickPerf`) still sees real FPS.
- B drop shadows under orbs/loot: one canvas texture `mm_drop_shadow` + image pool instead of redrawing 2 ellipses per item every frame (up to 260 items). Same size, position and darkness.
- C pools: `spawnFxAnim` one-shot sprites reuse via `fxAnimGet`/`fxAnimFree` (trackers released through the 'destroy' event, outline sprites still destroyed); 8 vfx_ring/glow/line one-shots via `fxImg`/`fxFree`. `FX_POOL_MAX=24` per key.
- Owner: bug reporting removed for players (`QA_PLAYER_ON=false`: no 🐞 button, no auto error/screenshot upload). GM and nightly QA bots still report. Play stats + events (`run_stats`) kept until the end of Closed test, then opt-in (Settings → Share Play Stats).
- Test: tests/perf-8395.test.cjs; qa-report updated.

# Previous delivery: v8.3.94 — ECRS app size: 189.3 → 159.7 MB
- Why: Play Console showed 8.2.0 at 201 MB install size, over the 200 MB base limit. Owner picked E + S1 + S2 + S3 (5 Dec); R (Play Asset Delivery) after Closed test (`docs/IDEAS.md`).
- E: retired-system art no longer shipped: 32 keys `ex91_*`, `pt_*`, `tile_patrol`, `fg94_dark_claw/fog_tile/lantern_edge`, `fx96_wisp_fly`, `e96_shade_walk` (−1.7 MB).
- S1: music 56 files 64k → 48k (26.7 → 20.1 MB). S2: voice/acting 650 files 48k → 32k mono 24 kHz (9.6 → 6.5 MB).
- S3: WebP ≥ 60 KB (840 files) recompressed at q65, same dimensions (sheet frame sizes are fixed): 110.8 → 90.9 MB.
- New packing standard in `scripts/compress-assets.py` and wire-art §2b; ledger `assets/RECOMPRESSED.json` refreshed. Owner QA: check art and voice on the phone for visible artefacts.
- Docs: `docs/ECRS.md` round 5.
