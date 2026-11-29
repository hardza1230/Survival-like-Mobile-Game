<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.44 — Cinematic opening

- Owner (29 Nov) approved switching the story scenes from bouncy comic to a calm "storybook film" style, starting with the opening (other games: Kingdom Rush / Hades stills + slow camera + particles).
- `cine:true` scene mode in `mcShot` (src/23): slower shots (4.2 s default, longer camera move), no bob/squash/wobble/POW words/speed lines, layers fade in over 0.7 s and drift up slowly, softer flash (0.5, 1.1 s fade) and shake, thicker letterbox, 0.75 s dissolve between shots, more floating motes, new `mcGodRays` (soft diagonal light beams that breathe), per-shot mood tint `tone:[color,alpha]` and ray colour `rays`.
- `MOTION_COMICS.s00` uses it with a tone per shot (warm gold kingdom → purple curse → crimson Hunger → grey dying tree → pink seed → golden sprouts). Other scenes unchanged until the owner checks this one.
- Test `hero-pick-8343` extended; headless bug check: all 10 shots play, no errors.

# Previous delivery: v8.3.43 — New opening and first Seedbearer pick

- Owner (28 Nov): the game still forced Strawberry, and the opening (strawberry mochi falls into the pantry) didn't tell the new story.
- New opening `MOTION_COMICS.s00` (10 shots, existing art only): kingdom of people → the First Planter's wish "Let no one ever be hungry again." → the Crown grants it wrong, everyone becomes mochi → the Crown eats their flavor (memories, names) → The Great Hunger comes alive → centuries later its roots reach the First Tree → the Heart Seed wakes → splits into sprouts that find the brave → Seedbearers (Mint/Strawberry/Cocoa cards) → Ruby calls the player the Keeper. Old `s01` (pantry fall) no longer plays (new players, stage-1 story, gallery); hero rescue scenes also left the gallery.
- `heroPickIntro` (src/22): before the tutorial, new players choose their first Seedbearer (cards with face, tags, difficulty, "EASIEST" on Strawberry) → Start training. Saved once as `heroPicked`; switching later works from the stage bar/Heroes tab. Tutorial already works for every hero (headless check: Mint → coach intro).
- Changed voiced lines stay silent until A24 part 2 (10 keys) is recorded. Tests: `hero-pick-8343` + updated story-motion-art / owner-8331.
