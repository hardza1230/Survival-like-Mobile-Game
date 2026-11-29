<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.46 — Storybook opening (art order 98)

- Art order 98 delivered by the owner (Codex imagegen, commit 586d6a7a): 17/17 files, sha/bytes match, QA_REPORT all pass; no text, no playable heroes (page 9 = golden silhouettes), 3 A/B pairs aligned.
- `scripts/pack-storybook98.py` → `assets/art/storybook98/` (WebP q80/q75): 13 story pages 720×960, paper tile 512, frame 720×960 alpha, divider, drop-cap box · **1.40 MB** total · menu-lazy (`LAZY_MENU_ART_RE` + `storybook98`), loaded with the scene (`mcKeys` adds `page`/`pageB` + book UI) and dropped after (`sb_` prefix).
- Book mode (`MOTION_COMICS.s00` `book:true`, `mcBookPage`/`mcPageTurn` in src/23): paper background, full illustration on top (masked, slow 4.5% push-in), bottom of the picture fades into the paper, A→B living pair cross-fades over 2.2 s, divider, serif story text with a drop-cap letter, gold vine frame (9-slice), page-turn sweep + `sfx_ui_page_flip`, fewer motes; landscape = picture left, text right. If a page's art is missing the old cine shot plays.
- Headless bug check (portrait + landscape): all 10 pages play with the art, no errors. App shipped size 179.4 MB.
- Test `tests/storybook98-art`; updated `boss-cutscene61-art`, `hero-pick-8343`.

# Previous delivery: v8.3.45 — No playable heroes in story scenes

- Owner (29 Nov): avoid real heroes in story scenes so they never need redrawing when heroes change or new ones arrive.
- Opening shot 9 (Seedbearers) no longer shows the Mint/Strawberry/Cocoa cards: blank mochi crowd → transform glows → people crowd, with sparkles falling.
- Rule added to `docs/STORY_CANON.md` §6 (Seedbearers = faceless backlit silhouettes; list of old scenes that still show heroes: s05, s13, s15, s16, s17).
- Art order 98 (storybook opening): page 9 = faceless golden silhouettes, no playable heroes on any page; hero reference row removed.
