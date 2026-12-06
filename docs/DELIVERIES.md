<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.110 — Story voice audit: the one cut-off Ruby line is fixed

- Audited all 576 voice files (story, bosses, heroes, Ruby) against every delivered source: tail level, spoken span and STT word check.
- Story/boss lines that looked shorter than `audio_voice_acting` come from the later `audio_voice_fix` re-record, not truncation; Unique shouts only lost trailing silence.
- `vo_ruby_react_golden` was cut by the A18 2.2 s cap ("double" lost its ending). Regenerated once with ElevenLabs TTS (same Ruby voice and settings, seed 881802, speed 1.15), STT-verified, packed 32k mono 24 kHz at the old loudness; catalog duration 2170 → 3498 ms.
- Docs: `docs/audio_orders/A33_ABRUPT_TAILS.md` part 2, README, PROJECT_SUMMARY_TH, STATUS.

# Previous delivery: v8.3.109 — Sounds that ended too abruptly now have proper tails

Owner asked (6 Dec): "are there sounds that are too short?" Audited all 1,745 audio files (last 30 ms level vs peak), ignoring loops, ticks and voice blips.
- **Packed too short (10 files):** `sfx_yz_bite`, `sfx_forge_no_points`, `sfx_forge_pick`, `sfx_stage_star_1/2`, `sfx_merge_select`, `sfx_dq_done`, `sfx_speed_change_x2/x4`, `sfx_kill_freeze` were cut to 0.07–0.25 s when packed; re-packed from their originals (0.27–0.48 s, 64k mono). Arena loops (`fog`, `sweep`, `pod_shield`) kept as they were.
- **Source ended abruptly (17 files, order A33):** regenerated once each with ElevenLabs (owner: no 3 takes), longer with a fading tail, loudness matched to the old file (loudest 100 ms), same keys and paths, no code change. `sfx_st_stun` needed a second take (first was too quiet). ~91 credits.
- Docs: `docs/audio_orders/A33_ABRUPT_TAILS.md`; originals in `assets/incoming/audio_a33/`.
