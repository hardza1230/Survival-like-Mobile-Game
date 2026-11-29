<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.58 — Stage-select crash fix, Support picker in Heroes, Taro Spark storm back

- Bug: stage select crashed with "rkeys is not defined" (v8.3.56 banner-art edit leaked into the stage hero bar). Fixed + test.
- Owner: Support hero is picked on the Heroes tab (button under Select: "Set X as Support" / tap again to remove; the played hero can't be Support; 🤝 tag on the roster card). Stage bar now only shows the current Support.
- Owner: Taro Spark Unique (Storm Mark) spins Sparks clockwise around Taro again (v8.2.83 fan volley removed from the call).
- Owner: Taro basic attack sound louder (.22 → .5; Spark .3 → .45). A25 card sounds load before the stage (first stage played the old sound) and are louder (.42 → .62). Support sounds load with the stage.
- New audio order `docs/audio_orders/A26_TARO_BASIC_ZAP.md` (6 ElevenLabs SFX) for a dedicated Taro zap.

# Previous delivery: v8.3.57 — Support, danger card and side-object art + sounds (order 100 / A25)

- Order 100 (21 files) packed by `scripts/pack-support100.py` → `assets/art/support100/` (1.27 MB WebP, black VFX → luminance alpha). Stage-lazy (`artClass` `sup100|cb100|so100`); support art loads only for the chosen support hero.
- `supportAssist()`: hero-face badge (44 px) + tinted summon ring, per-hero waves (Mint/Cocoa), beams (Taro/Sesame), hits on each target, Yuzu heal burst. Old circle/emoji/lines stay as fallback.
- Mission cards: boss/miniboss red fire frame (`cb100_danger_frame` loop) + red flip burst; graphics frame stays as fallback.
- C1 side objects: blue light beacon over each object + ground ping ring every 2 s.
- A25 (23 files, ElevenLabs) packed by `scripts/pack-audio-a25.py` → `assets/audio/sfx/a25/` (117 KB): card shuffle/deal/flip/danger/start, support call + 6 assist sounds, support voice line on **every** assist (owner) unless Ruby is speaking, side ping (object off-screen, every 4 s) + found.
- Test: `tests/support100-art.test.cjs`.
