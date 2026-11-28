<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.43 — New opening and first Seedbearer pick

- Owner (28 Nov): the game still forced Strawberry, and the opening (strawberry mochi falls into the pantry) didn't tell the new story.
- New opening `MOTION_COMICS.s00` (10 shots, existing art only): kingdom of people → the First Planter's wish "Let no one ever be hungry again." → the Crown grants it wrong, everyone becomes mochi → the Crown eats their flavor (memories, names) → The Great Hunger comes alive → centuries later its roots reach the First Tree → the Heart Seed wakes → splits into sprouts that find the brave → Seedbearers (Mint/Strawberry/Cocoa cards) → Ruby calls the player the Keeper. Old `s01` (pantry fall) no longer plays (new players, stage-1 story, gallery); hero rescue scenes also left the gallery.
- `heroPickIntro` (src/22): before the tutorial, new players choose their first Seedbearer (cards with face, tags, difficulty, "EASIEST" on Strawberry) → Start training. Saved once as `heroPicked`; switching later works from the stage bar/Heroes tab. Tutorial already works for every hero (headless check: Mint → coach intro).
- Changed voiced lines stay silent until A24 part 2 (10 keys) is recorded. Tests: `hero-pick-8343` + updated story-motion-art / owner-8331.

# Previous delivery: v8.3.42 — Old story bits removed

- Owner (28 Nov): remove story that no longer fits draft 4.
- `HERO_RESCUE_SCENES_ON=false` (src/07): the per-stage hero rescue comics (s06–s10 "A FRIEND RETURNS") and the "I'm Mint! Try me!" window no longer play when entering C1-2…C2-1 the first time. Art, voices and code kept; `true` brings them back.
- Wording: C3-3 pre-boss panel "reflections turn toward you" · fallback victory screen "The Hunger’s Mouth collapses".
- Docs: `docs/LORE.md` keeps only visual/theme rules, boss design pillars and continuity rules · `docs/STORY_CANON.md` history (drafts 2–3) replaced by a short world reference. `tests/hero-unlock-ch1` updated.
