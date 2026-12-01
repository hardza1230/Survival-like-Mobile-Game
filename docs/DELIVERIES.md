<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.64 — Bells and stingers keep their pitch

- Sfx.playFile no longer randomises pitch (±8%) for bells, jingles, stingers, reveals, rewards, UI and voice keys (`Sfx.NO_PITCH_RE`); hits, shots and punches stay randomised.
- New audio rules in `docs/audio_orders/A00_README.md`: ElevenLabs only, generate ≥0.5 s and never cut a ringing tail, SFX −16 LUFS ±2, 3 takes per sound, no "Rounded top end", voices never sped up.
- Audio order A28 grows to 19 (wheel tick/roll/win replace the code-made files, Escort shadow strike); new order A29 re-makes the 41 A25–A27 SFX under the new rules with the same keys.
- Test: `scripts/check-sfx-pitch-8364.mjs`.
- QA (phone): level-up, chest, cinematic and garden chimes sound the same every time; hits still vary.

# Previous delivery: v8.3.63 — Support heroes jump in and cast their Unique

- Owner (A/A/A/A): every 25 s the Support hero jumps in beside the player (dust at the feet), a diagonal cut-in band sweeps across the lower screen (game slows to half for 0.5 s; respects the Unique Cut-in setting), casts for ~1 s, releases the look of the chosen Unique (`ring` / `beam` / `rain`) at the same 40% power, then jumps out (`supportAssist` → `supportCutin` → `supportRelease`, `SUPPORT_JUMP_MS=350`, `SUPPORT_CAST_MS=1000`, `SUPPORT_CUTIN_SLOW_MS=500`).
- Heroes tab: heroes with several Uniques (Cocoa, Taro, Yuzu) show Unique chips under "Set as Support" (`SUPPORT_UQ`, `Save.data.supportUq`, `Save.supportUq`).
- Placeholder visuals: standing sprite `char_<id>` moved by code + order-100 badge in the band. New art order `docs/art_orders/104_SUPPORT_CUTIN_ACTION.md` (13 files).
- Test: `tests/support-v2-8363.test.cjs`.
