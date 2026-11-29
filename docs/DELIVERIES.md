<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.57 — Support, danger card and side-object art + sounds (order 100 / A25)

- Order 100 (21 files) packed by `scripts/pack-support100.py` → `assets/art/support100/` (1.27 MB WebP, black VFX → luminance alpha). Stage-lazy (`artClass` `sup100|cb100|so100`); support art loads only for the chosen support hero.
- `supportAssist()`: hero-face badge (44 px) + tinted summon ring, per-hero waves (Mint/Cocoa), beams (Taro/Sesame), hits on each target, Yuzu heal burst. Old circle/emoji/lines stay as fallback.
- Mission cards: boss/miniboss red fire frame (`cb100_danger_frame` loop) + red flip burst; graphics frame stays as fallback.
- C1 side objects: blue light beacon over each object + ground ping ring every 2 s.
- A25 (23 files, ElevenLabs) packed by `scripts/pack-audio-a25.py` → `assets/audio/sfx/a25/` (117 KB): card shuffle/deal/flip/danger/start, support call + 6 assist sounds, support voice line on **every** assist (owner) unless Ruby is speaking, side ping (object off-screen, every 4 s) + found.
- Test: `tests/support100-art.test.cjs`.

# Previous delivery: v8.3.56 — Faster mission cards, side-object arrow, banner art on first pick

- Owner: mission cards before a stage no longer lift to the centre one by one. They deal, then flip in the row one after another (`DEAL_FLIP_MS=200` per card). Boss and miniboss cards get a pulsing red frame + small shake.
- Owner: C1 side-mission objects were hard to spot. The blue side arrow now points to the nearest side object you have not started (`c1SideObjTarget`), when no side mission is running.
- Owner: the first Seedbearer pick uses the Heroes-page banner art (`roster_<id>`), lazy-loaded; old face crop stays as fallback.
- Test: `tests/deal-side-arrow-8356.test.cjs` (+ old deal tests updated).
