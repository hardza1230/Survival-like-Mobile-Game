<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.133 — Hunger Rift sound: Rift music, 9 SFX and Ruby lines (ElevenLabs)

Owner asked on 9 Dec for the art and audio orders, with the audio made through ElevenLabs v4. Art order 111 already exists; audio order A37 was written and generated through the ElevenLabs API: Ruby on `eleven_v4`, SFX on `eleven_text_to_sound_v2`, music on `music_v1`.
- **Music:** `bgm_hr_rift`, 112 BPM, a 32-bar loop (68.6 s) with a one-bar crossfade, at the same loudness as the A17 mission tracks. It loads when used (`_lateTrack`) and starts in `gateSetupRun`. When a side mission ends inside a Rift, `missionMusicEnd` goes back to the Rift track instead of the stage track.
- **SFX:** 9 sounds × 3 takes (`Sfx.a37`, file only, silent until loaded):
  - Run events: gate open, layer up, boss rise, rift clear (payout).
  - Hazards: honey pool, lava burst, ice shard, root grab. Only the first hazard of each batch plays, quietly; lava and ice play when the hazard lands.
  - Stone form, which replaces the old `lg_hunger_stone` cue (the old cue stays as the fallback).
- **Ruby:** 5 lines (`vo_ruby_react_hr_*`):
  - When each plays: Rift open, new layer, boss, Rift closed, and a stone made outside a Rift.
  - Inside a Rift, `onBossDown` uses `hr_clear` instead of `bossdown`.
  - All 5 lines checked by STT.
- **Pipeline:** `scripts/generate-audio-a37.py` (the network proxy injects the key; it is never stored) and `scripts/pack-audio-a37.py`, which only trims, sets gain, fades and makes the loop. All takes are kept in `assets/incoming/audio_a37/takes/`. About 838 KB ships.
- Test: `tests/hunger-rift-audio-83133.test.cjs`.

# Previous delivery: v8.3.132 — Hunger Rift: 4-colour fragments open a long run with a unique boss
- Hunger's Mouth now drops fragments in the chapter's colour (C1 🟡 · C2 🔴 · C3 🔵 · Delve 🟢); 100 of one colour fuse into a stone
- Old splinters are split evenly across the 4 colours (anything over 100 becomes a stone right away); old 🪨 stones still open the Delve Domain, which now takes coloured stones too
- New Hunger Rift card on the Event page → pick a colour → 3-layer run (~8–10 min) at your deepest Delve depth (min 5) with its own hazard: honey pools, lava bursts, ice shards or grabbing roots
- Each colour ends with a unique boss (HP ×1.5; temporary look = an existing boss recoloured, new art ordered in 111)
- Win: Sugar ×2, 💠 ×3 currency and 1 gear box; the stone is spent even if you fall · gate_end telemetry
