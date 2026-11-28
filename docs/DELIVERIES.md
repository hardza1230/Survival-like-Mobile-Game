<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.42 — Old story bits removed

- Owner (28 Nov): remove story that no longer fits draft 4.
- `HERO_RESCUE_SCENES_ON=false` (src/07): the per-stage hero rescue comics (s06–s10 "A FRIEND RETURNS") and the "I'm Mint! Try me!" window no longer play when entering C1-2…C2-1 the first time. Art, voices and code kept; `true` brings them back.
- Wording: C3-3 pre-boss panel "reflections turn toward you" · fallback victory screen "The Hunger’s Mouth collapses".
- Docs: `docs/LORE.md` keeps only visual/theme rules, boss design pillars and continuity rules · `docs/STORY_CANON.md` history (drafts 2–3) replaced by a short world reference. `tests/hero-unlock-ch1` updated.

# Previous delivery: v8.3.41 — Hero bar on the stage screen

- Owner asked for a hero-select scene (28 Nov) and chose a bar on the stage-select screen (no extra tap before a run).
- `stageHeroBar` (src/22): a face for every playable hero (`heroRevealed`), the chosen one ringed gold · tap a face = switch hero at once (`Save.data.character`) and rebuild · under the faces: name · tags · difficulty · ⚡ Power of the chosen hero · landscape uses one row.
- Faces crop `card_<hero>` with `LOBBY_FACE` (skins respected), load lazily and rebuild only while still on the stage screen; emoji fallback.
- Stage cards start below the bar. Hidden when only one hero is playable. Test `tests/stage-hero-bar-8341`.
