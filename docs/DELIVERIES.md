<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.171 — Side missions spread across the whole stage

- Owner 20 Dec: side missions no longer bunch up at the start. Before, the 3 auto-started missions ran in waves 1, 2 and 4 back to back and the rest of the stage had none.
- `SIDE_SPREAD` + `sideSpreadWaves(st,n)` (src/00) spread them evenly over the combat waves, skipping wave 1 and the miniboss wave: 5 waves → 2, 4, 5 · 6 waves → 2, 5, 6 · 7 waves → 2, 5, 7 · C1-1 (2 missions) → 2, 5.
- `sidePlanWave(d)` (src/24) gates the SIDE_AUTO start: the next mission waits for its planned wave (or later if it was blocked). Start timing inside the wave is unchanged (4 s delay, ≥25 s left). Delve (empty deck) is unchanged.
- Test `tests/side-spread.test.cjs`.

# Previous delivery: v8.3.170 — Greed, Oath and special foe sounds (audio A40, ElevenLabs)

- Audio order A40 generated with ElevenLabs (`scripts/generate-audio-a40.py`): 10 SFX × 3 takes (`eleven_text_to_sound_v2`, prompt_influence .45/.6/.75) + 2 Ruby lines (`eleven_v4`, Ruby voice, STT-checked). Originals in `assets/incoming/audio_a40/originals/` with `PROMPTS.json`.
- `scripts/pack-audio-a40.py` picks the take closest to −16 LUFS (override `key=take`): SFX 64k mono → `assets/audio/sfx/a40/`, Ruby 32k mono 24 kHz → `assets/audio/acting/vo_ruby_react_{greed_first,oath_first}.mp3` · 12 files, 161 KB. greed_take / oath_refuse / twin_die sit at −19…−21 LUFS (peak-limited).
- Hooks (`Sfx.a40(name)`, missing file = silent): greed_offer in `greedSlot` · greed_take in `greedTake` · greed_payout on boss kill when `_greed.n>0` · oath_appear in `oathCheck` · oath_swear in `oathTake` · oath_refuse on the refuse card · wraith_die in `fogWraithKill` · thief_escape when the Golden Thief escapes · twin_rise once per `bossTwistShadows` · twin_die in `sigOnKill` for Shadow Twins.
- Ruby: `rubyFirstVo(ev)` plays `vo_ruby_react_greed_first` / `_oath_first` once per save (`Save.data.rubySeen`), marked seen only if it actually played.
- Test `tests/a40-audio.test.cjs`; voice catalog count 601 → 603.
