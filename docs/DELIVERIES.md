<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.111 — The First Planter sounds like an old king, and Ruby voices the post-boss onward shot

- Owner: the First Planter (C3-5) is recast with an old male voice (ElevenLabs premade Bill, `pqHfZKP75CvOlQylNhV4`, stability .4 / style .35 / speed .92) for all 7 `vo_b15_*` lines (same keys; catalog durations updated).
- Owner: the last post-boss shot (sprout + where next, C1-1 … C3-4) only played typing blips. Ruby now voices it: `vo_ruby_onward_01–14` = shared sprout line + that stage's `STAGE_EPILOGUE.why`, set as `voiceKey` on the onward shot in `bossCutscene61`; the shot waits for the line (7.9–12.5 s, tap to skip).
- All 22 sources STT-verified, packed 32k mono 24 kHz at the old loudness. Order `docs/audio_orders/A34_PLANTER_RUBY_ONWARD.md`; test `tests/onward-voice-83111.test.cjs`.

# Previous delivery: v8.3.110 — Story voice audit: the one cut-off Ruby line is fixed

- Audited all 576 voice files (story, bosses, heroes, Ruby) against every delivered source: tail level, spoken span and STT word check.
- Story/boss lines that looked shorter than `audio_voice_acting` come from the later `audio_voice_fix` re-record, not truncation; Unique shouts only lost trailing silence.
- `vo_ruby_react_golden` was cut by the A18 2.2 s cap ("double" lost its ending). Regenerated once with ElevenLabs TTS (same Ruby voice and settings, seed 881802, speed 1.15), STT-verified, packed 32k mono 24 kHz at the old loudness; catalog duration 2170 → 3498 ms.
- Docs: `docs/audio_orders/A33_ABRUPT_TAILS.md` part 2, README, PROJECT_SUMMARY_TH, STATUS.
