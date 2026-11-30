<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.59 — New story scenes, narration, covers, Mochi Garden art and sounds

- **Audio (ElevenLabs, 56 files, 1.1 MB)** via `scripts/pack-audio-a24-a26-a27.py`:
  - A24 (26): draft-4 Ruby narration + boss "seedling" lines overwrite `assets/audio/acting/*` (A07_CATALOG override before `A07_BY_TEXT`). The cinematic player now speaks each panel (`vo` on s00 panels; other scenes match by caption) and waits for the line to finish.
  - A27 A–C (24): opening whoosh/reveal/hold loop (rate follows the ring)/hold done/swipe/seed wake/sprouts/end · first-pick card/confirm/reveal + Ruby says the hero’s name · Garden send/ready/collect/level up/slot + 20 s ambient loop on the Garden screen. Part D (support unlock, 3 files) not delivered yet.
  - A26 (6): Taro basic zap (3) + per-hop tick (throttled 60 ms), loaded with the stage when playing Taro.
- **Art 101 + 102 (88 files, 4.64 MB)** via `scripts/pack-cinestory101-102.py`: s02–s05, s11–s17 are full-screen layered cinematics like the opening (`cineFull`, `CF_BOX` offsets, cfx VFX half-res). No playable heroes. Hold prompts: open Grandma’s jar, free the jars, break the Crown. New s16 panel 8 = the kingdom’s feast. Old comics stay as fallback. Story layers are now freed after each scene.
- **Art 103 (4)**: chapter covers 1–3 and the C1-5 boss panel overwrite the old files (same keys) · panel title → "HUNGER’S MOUTH" · old "Strawberry falls" panel removed.
- **Art 97 (4)**: Garden helper faces, camp icon, postcard pop-up + album (tap “Postcards”), Garden tile. Helper names 8–11 reordered to match the delivered atlas (same traits per slot, saves unchanged).
- App size 188.8 MB (limit 190). Test: `tests/deliveries-8359.test.cjs`.

# Previous delivery: v8.3.58 — Stage-select crash fix, Support picker in Heroes, Taro Spark storm back

- Bug: stage select crashed with "rkeys is not defined" (v8.3.56 banner-art edit leaked into the stage hero bar). Fixed + test.
- Owner: Support hero is picked on the Heroes tab (button under Select: "Set X as Support" / tap again to remove; the played hero can't be Support; 🤝 tag on the roster card). Stage bar now only shows the current Support.
- Owner: Taro Spark Unique (Storm Mark) spins Sparks clockwise around Taro again (v8.2.83 fan volley removed from the call).
- Owner: Taro basic attack sound louder (.22 → .5; Spark .3 → .45). A25 card sounds load before the stage (first stage played the old sound) and are louder (.42 → .62). Support sounds load with the stage.
- New audio order `docs/audio_orders/A26_TARO_BASIC_ZAP.md` (6 ElevenLabs SFX) for a dedicated Taro zap.
