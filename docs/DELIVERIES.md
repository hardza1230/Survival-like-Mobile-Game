<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.63 — Support heroes jump in and cast their Unique

- Owner (A/A/A/A): every 25 s the Support hero jumps in beside the player (dust at the feet), a diagonal cut-in band sweeps across the lower screen (game slows to half for 0.5 s; respects the Unique Cut-in setting), casts for ~1 s, releases the look of the chosen Unique (`ring` / `beam` / `rain`) at the same 40% power, then jumps out (`supportAssist` → `supportCutin` → `supportRelease`, `SUPPORT_JUMP_MS=350`, `SUPPORT_CAST_MS=1000`, `SUPPORT_CUTIN_SLOW_MS=500`).
- Heroes tab: heroes with several Uniques (Cocoa, Taro, Yuzu) show Unique chips under "Set as Support" (`SUPPORT_UQ`, `Save.data.supportUq`, `Save.supportUq`).
- Placeholder visuals: standing sprite `char_<id>` moved by code + order-100 badge in the band. New art order `docs/art_orders/104_SUPPORT_CUTIN_ACTION.md` (13 files).
- Test: `tests/support-v2-8363.test.cjs`.

# Previous delivery: v8.3.62 — Opening panel 1 narration

- Bug (owner): the first "Long ago" panel had no voice. It now plays the existing Ruby line `vo_story_s00_1` ("Long ago, Mochitopia was a kingdom of people — and every home was full of flavor.", A07 recording; not part of the v4 re-voice).
