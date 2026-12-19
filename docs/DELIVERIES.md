<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.170 — Greed, Oath and special foe sounds (audio A40, ElevenLabs)

- Audio order A40 generated with ElevenLabs (`scripts/generate-audio-a40.py`): 10 SFX × 3 takes (`eleven_text_to_sound_v2`, prompt_influence .45/.6/.75) + 2 Ruby lines (`eleven_v4`, Ruby voice, STT-checked). Originals in `assets/incoming/audio_a40/originals/` with `PROMPTS.json`.
- `scripts/pack-audio-a40.py` picks the take closest to −16 LUFS (override `key=take`): SFX 64k mono → `assets/audio/sfx/a40/`, Ruby 32k mono 24 kHz → `assets/audio/acting/vo_ruby_react_{greed_first,oath_first}.mp3` · 12 files, 161 KB. greed_take / oath_refuse / twin_die sit at −19…−21 LUFS (peak-limited).
- Hooks (`Sfx.a40(name)`, missing file = silent): greed_offer in `greedSlot` · greed_take in `greedTake` · greed_payout on boss kill when `_greed.n>0` · oath_appear in `oathCheck` · oath_swear in `oathTake` · oath_refuse on the refuse card · wraith_die in `fogWraithKill` · thief_escape when the Golden Thief escapes · twin_rise once per `bossTwistShadows` · twin_die in `sigOnKill` for Shadow Twins.
- Ruby: `rubyFirstVo(ev)` plays `vo_ruby_react_greed_first` / `_oath_first` once per save (`Save.data.rubySeen`), marked seen only if it actually played.
- Test `tests/a40-audio.test.cjs`; voice catalog count 601 → 603.

# Previous delivery: v8.3.169 — Situation cards get their own faces (art order 117)

- Delivery `asset-delivery/sitcards117` merged: 3 sheets, 50 cells (46 `SIT_POOL` situations + 4 `SITU_SPECIAL`), MANIFEST sha/bytes match. `scripts/pack-sitcards117.py` cuts cells 256 → 192 (≤2× the ~115 px enlarged card) · 531 KB WebP · 7.0 MiB decoded. Stage-lazy (`sc117_` → stage), never boot.
- `SIT_CARD_ART` / `sitCardArt(id)` (src/11) map each card id to [sheet, cell] in MANIFEST `cells` order.
- Pre-stage deal (`c1PreviewDeal` labels → `missionDealShow` face): the card face shows the art at the size of the old mission faces; no art = the old emoji.
- `sitCardPrep` loads only the sheets the deal uses and waits for them (max `SIT_CARD_WAIT_MS` 1.5 s, then the emoji shows); sheets are pinned during the deal and freed after it (`sitCardFree`) since nothing in combat uses them.
- Mission Atlas: card rows and the card detail show the art (`maCardInfo().art`; `maArtLoad` also loads `sc117_` sheets).
- Test: `tests/sitcards117-art.test.cjs` (every card id has a cell, MANIFEST order, hooks, fallback, load-once).
