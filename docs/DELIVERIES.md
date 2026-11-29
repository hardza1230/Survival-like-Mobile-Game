<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.45 — No playable heroes in story scenes

- Owner (29 Nov): avoid real heroes in story scenes so they never need redrawing when heroes change or new ones arrive.
- Opening shot 9 (Seedbearers) no longer shows the Mint/Strawberry/Cocoa cards: blank mochi crowd → transform glows → people crowd, with sparkles falling.
- Rule added to `docs/STORY_CANON.md` §6 (Seedbearers = faceless backlit silhouettes; list of old scenes that still show heroes: s05, s13, s15, s16, s17).
- Art order 98 (storybook opening): page 9 = faceless golden silhouettes, no playable heroes on any page; hero reference row removed.

# Previous delivery: v8.3.44 — Cinematic opening

- Owner (29 Nov) approved switching the story scenes from bouncy comic to a calm "storybook film" style, starting with the opening (other games: Kingdom Rush / Hades stills + slow camera + particles).
- `cine:true` scene mode in `mcShot` (src/23): slower shots (4.2 s default, longer camera move), no bob/squash/wobble/POW words/speed lines, layers fade in over 0.7 s and drift up slowly, softer flash (0.5, 1.1 s fade) and shake, thicker letterbox, 0.75 s dissolve between shots, more floating motes, new `mcGodRays` (soft diagonal light beams that breathe), per-shot mood tint `tone:[color,alpha]` and ray colour `rays`.
- `MOTION_COMICS.s00` uses it with a tone per shot (warm gold kingdom → purple curse → crimson Hunger → grey dying tree → pink seed → golden sprouts). Other scenes unchanged until the owner checks this one.
- Test `hero-pick-8343` extended; headless bug check: all 10 shots play, no errors.
