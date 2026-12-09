<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.134 — Hunger Rift art: 4 unique bosses, floors, hazard VFX and stone icons

All 14 files of art order 111 (branch `asset-delivery/art111`) are wired into the Hunger Rift.
- **Pack:** `scripts/pack-hunger-rift111.py` writes `assets/art/hunger_rift111/`, 14 WebP files, 548 KB. Every file is already ≤ 2× its on-screen size, so nothing was resized. The black-background VFX get luminance alpha.
- **Loading:**
  - Boss, floor and hazard VFX are stage-lazy: `gateArtLoad` loads only the chosen colour when the Rift starts and pins those textures so they are still there for the boss.
  - Icons and the Rift header are menu-lazy: `loadGateArt` runs on the Event and Rift screens.
- **Boss:** `gateBossSetup` swaps to the `boss_hr_<k>` sheet at ×0.72, with the Delve-style hitbox and no ink system.
  - `gateArtTick` drives the frames: idle 0/1, enraged 6, a hurt flash on 5 (throttled), defeat 7 on `onBossDown`.
  - `bossPose` goes through `gateArtPose`: wind-up 2, strike 3, then recover 4.
  - AI, HP and damage are unchanged.
- **Run visuals:**
  - `gateFloor` swaps the floor art in (tile scale 0.8) instead of the tint.
  - The honey pool is now an image.
  - Lava, ice shard and root flipbooks play when the warning circle detonates, at 2× the hazard radius.
- **Menu:**
  - The Event card shows 4 stone icons with their counts.
  - Each Rift card has a stone badge.
  - The Rift header shows on screens 720 px or taller.
  - The in-run fragment tag stays emoji (it is a text label).
- **Fallbacks:** without the art, every spot keeps the old visual: tinted boss and floor, circle, warnings, emoji.
- Test: `tests/hunger-rift111-art.test.cjs`.

# Previous delivery: v8.3.133 — Hunger Rift sound: Rift music, 9 SFX and Ruby lines (ElevenLabs)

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
