<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.112 — Boss farewell lines speak again in post-boss scenes

- Owner bug: the boss’s last line in the post-boss scene (e.g. Clogmaw “The water is clear… I can hear each voice again.”) was silent. The shot looked the voice up by `'boss'+(stageIndex+1)`, so a replay from the bestiary (or any time the selected stage was not that boss) found no match. The role now comes from the scene id (`b00`–`b14`).
- Test: `tests/onward-voice-83111.test.cjs` checks the role source and that all 14 release captions match their `vo_bNN_release` line.

# Previous delivery: v8.3.111 — The First Planter sounds like an old king, and Ruby voices the post-boss onward shot

- Owner: the First Planter (C3-5) is recast with an old male voice (ElevenLabs premade Bill, `pqHfZKP75CvOlQylNhV4`, stability .4 / style .35 / speed .92) for all 7 `vo_b15_*` lines (same keys; catalog durations updated).
- Owner: the last post-boss shot (sprout + where next, C1-1 … C3-4) only played typing blips. Ruby now voices it: `vo_ruby_onward_01–14` = shared sprout line + that stage's `STAGE_EPILOGUE.why`, set as `voiceKey` on the onward shot in `bossCutscene61`; the shot waits for the line (7.9–12.5 s, tap to skip).
- All 22 sources STT-verified, packed 32k mono 24 kHz at the old loudness. Order `docs/audio_orders/A34_PLANTER_RUBY_ONWARD.md`; test `tests/onward-voice-83111.test.cjs`.
