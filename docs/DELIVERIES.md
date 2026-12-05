<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.94 — ECRS app size: 189.3 → 159.7 MB
- Why: Play Console showed 8.2.0 at 201 MB install size, over the 200 MB base limit. Owner picked E + S1 + S2 + S3 (5 Dec); R (Play Asset Delivery) after Closed test (`docs/IDEAS.md`).
- E: retired-system art no longer shipped: 32 keys `ex91_*`, `pt_*`, `tile_patrol`, `fg94_dark_claw/fog_tile/lantern_edge`, `fx96_wisp_fly`, `e96_shade_walk` (−1.7 MB).
- S1: music 56 files 64k → 48k (26.7 → 20.1 MB). S2: voice/acting 650 files 48k → 32k mono 24 kHz (9.6 → 6.5 MB).
- S3: WebP ≥ 60 KB (840 files) recompressed at q65, same dimensions (sheet frame sizes are fixed): 110.8 → 90.9 MB.
- New packing standard in `scripts/compress-assets.py` and wire-art §2b; ledger `assets/RECOMPRESSED.json` refreshed. Owner QA: check art and voice on the phone for visible artefacts.
- Docs: `docs/ECRS.md` round 5.

# Previous delivery: v8.3.93 — Clear the Fog becomes fog weather
- `CLEANAIR_V3`: Clear the Fog is now Delirium-like weather instead of Lost Wisps darkness. Light pale fog over the whole screen for 45 s (`FOG_SEC`), no darkness, no dark intro, no shade spawns.
- All non-boss monsters HP +25%, damage +15% (`fogWxBuff`, damage restored on cleanup).
- Fog Wraith every 6 s (`fogWraith`: existing enemy tinted fog-colour, HP ×3, max 4 alive; art order later).
- Survive 45 s = pass; each Wraith slain = +10% mission reward (`o._fogMul` scales Sugar and currency, max +100%). Star bonus = take 8 hits or fewer. Delve Delirium node uses the same weather.
- Ruby is silent for this mission until audio order A30 (new tip text).
- Test: tests/fog-weather-8393.test.cjs.
