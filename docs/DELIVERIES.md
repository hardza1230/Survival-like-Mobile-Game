<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.62 — Opening panel 1 narration

- Bug (owner): the first "Long ago" panel had no voice. It now plays the existing Ruby line `vo_story_s00_1` ("Long ago, Mochitopia was a kingdom of people — and every home was full of flavor.", A07 recording; not part of the v4 re-voice).

# Previous delivery: v8.3.61 — Story voices no longer cut off

- Bug (owner): narration sounded cut and some panels were silent. Voices loaded only when a panel started, so they began late and the next panel stopped them. Now every voice of a cinematic scene is loaded when the scene starts, and panels (auto and after hold/swipe) wait until the line has finished (`cineNextQuiet`, max 12 s; tapping still skips).
- Audio note: 9 v4 lines were sped up to fit the old 5.5/7 s caps (postTempo up to 1.6×). The cap is lifted in `docs/audio_orders/A24_STORY_DRAFT4_REVOICE.md` for a natural-speed re-record.
