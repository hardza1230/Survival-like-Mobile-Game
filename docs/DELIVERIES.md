<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.190 — Ruby’s new mission lines

- **Audio order A42** made with ElevenLabs (same Ruby voice, `eleven_v4`, 3 takes per line): the Grandma’s Pot tip and short reminder, and the Hunger’s Mouth tip. They were silent since v8.3.187.
- Every take was checked with speech-to-text (all words match). Shipped takes: Pot tip 1, Pot short 3, Mouth 2 · 32k mono 24 kHz, about −20.4 LUFS like the A30 lines. The three old files are overwritten.
- Unchanged: all text, other voices and gameplay.
- Code: `scripts/generate-audio-a42.py`, `scripts/pack-audio-a42.py`, `src/05` `A07_CATALOG`. Test: `ruby-a09-voice`.

# Previous delivery: v8.3.189 — Golem bake panel opens by itself

- **Grandma’s Golem oven in stages** (Chapter 1-5 and later, the one that uses parts saved between stages): the oven is no longer an object on the map. With 3 or more parts in the bag, the bake panel opens by itself, once per stage. It waits for the first 20 s to pass and never opens over another mission.
- **Later** closes the panel and keeps the parts for the next stage. The golem rises near the player.
- With 1–2 parts the panel no longer opens (before, walking to the oven allowed it).
- Removed: oven object, light pillar, ready badge and glow, edge arrow to the oven. The glow sheet is no longer loaded in stages.
- Unchanged: drop rates, 3 slots, bag of 12, spices, golem strength and rewards.
- Code: `src/24` `placeChapterSideObjects`, `tickChapterSideObjects`; `src/00` `G2_ASK`. Test: `choice-popups-83188`.
