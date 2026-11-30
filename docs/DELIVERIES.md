<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.61 — Story voices no longer cut off

- Bug (owner): narration sounded cut and some panels were silent. Voices loaded only when a panel started, so they began late and the next panel stopped them. Now every voice of a cinematic scene is loaded when the scene starts, and panels (auto and after hold/swipe) wait until the line has finished (`cineNextQuiet`, max 12 s; tapping still skips).
- Audio note: 9 v4 lines were sped up to fit the old 5.5/7 s caps (postTempo up to 1.6×). The cap is lifted in `docs/audio_orders/A24_STORY_DRAFT4_REVOICE.md` for a natural-speed re-record.

# Previous delivery: v8.3.60 — Re-voiced story narration (Eleven v4)

- Owner re-recorded 32 lines with Eleven v4 (same voices and scripts): A24 story (26) + A27 Ruby first-hero lines (6). Re-packed with `scripts/pack-audio-a24-a26-a27.py` (48k mono) over the same files; `A07_CATALOG` durations updated (31 changed, texts unchanged) so the cinematic waits for each line correctly.
