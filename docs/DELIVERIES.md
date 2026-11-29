<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.47 — Storybook pictures blend into the page

- Owner 🐞 (29 Nov, phone screenshot of page 2): the picture had hard rectangular edges that did not blend into the book. Applies to every page.
- `mcSoftMask(w,h)` (src/23): a canvas mask made once per size — solid centre, edges fade over 11% (sides) / 9% (top) / 26% (bottom) with soft watercolor-style uneven blots — used as a WebGL BitmapMask, so the illustration fades into the real paper texture on all four sides. Canvas renderer keeps the old rectangle mask + bottom fade.
- The page label ("LONG AGO · 2 / 10") moved to the bottom of the page so it no longer sits on the divider.
- Headless bug check: all 10 pages, no errors; renderer capture confirms the soft edges. Test `storybook98-art` extended.

# Previous delivery: v8.3.46 — Storybook opening (art order 98)

- Art order 98 delivered by the owner (Codex imagegen, commit 586d6a7a): 17/17 files, sha/bytes match, QA_REPORT all pass; no text, no playable heroes (page 9 = golden silhouettes), 3 A/B pairs aligned.
- `scripts/pack-storybook98.py` → `assets/art/storybook98/` (WebP q80/q75): 13 story pages 720×960, paper tile 512, frame 720×960 alpha, divider, drop-cap box · **1.40 MB** total · menu-lazy (`LAZY_MENU_ART_RE` + `storybook98`), loaded with the scene (`mcKeys` adds `page`/`pageB` + book UI) and dropped after (`sb_` prefix).
- Book mode (`MOTION_COMICS.s00` `book:true`, `mcBookPage`/`mcPageTurn` in src/23): paper background, full illustration on top (masked, slow 4.5% push-in), bottom of the picture fades into the paper, A→B living pair cross-fades over 2.2 s, divider, serif story text with a drop-cap letter, gold vine frame (9-slice), page-turn sweep + `sfx_ui_page_flip`, fewer motes; landscape = picture left, text right. If a page's art is missing the old cine shot plays.
- Headless bug check (portrait + landscape): all 10 pages play with the art, no errors. App shipped size 179.4 MB.
- Test `tests/storybook98-art`; updated `boss-cutscene61-art`, `hero-pick-8343`.
