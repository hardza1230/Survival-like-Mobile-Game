<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.113 — Home speech and thought bubbles: no name header, text stays inside

- Owner: the Home hero bubble no longer shows the “Strawberry · thinking / says” header; the cloud vs speech frame already tells them apart (`startLobbyVoice` / `tickLobbyVoice`).
- The thought cloud has thick bumpy edges, so its text wraps 44 px narrower and sits in the upper 80% of the cloud; the panel grows with the text, so 2–3 lines no longer spill out.
- Test: `tests/lobby-dialogue.test.cjs` expects no header.

# Previous delivery: v8.3.112 — Boss farewell lines speak again in post-boss scenes

- Owner bug: the boss’s last line in the post-boss scene (e.g. Clogmaw “The water is clear… I can hear each voice again.”) was silent. The shot looked the voice up by `'boss'+(stageIndex+1)`, so a replay from the bestiary (or any time the selected stage was not that boss) found no match. The role now comes from the scene id (`b00`–`b14`).
- Test: `tests/onward-voice-83111.test.cjs` checks the role source and that all 14 release captions match their `vo_bNN_release` line.
