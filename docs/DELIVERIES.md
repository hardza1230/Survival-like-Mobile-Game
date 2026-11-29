<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.48 — Story fixes from the novel read-through

- Owner (29 Nov) after reading the story novel page: fix the 10 odd points listed there.
- C1-1 lore no longer tells the old strawberry-falls story · Ruby at C1-1 + tutorial welcome explain why we start under the pantry (the Hunger’s nearest root) · opening page 10: Grandma the royal cook made Ruby from her last jar of jam to guard the Seed · C2-1 last wave separates the Rootmother from the older voice (the Planter) · C2-4/C2-5 get 5 wave beats each (were null) · C2 ending: the Heart Seed is “strong enough now to be planted” · bosses say “seedling” instead of “mochi” (3 lines) · Delve says Seedbearers · Ruby calls the player Keeper in the tutorial and at the First Tree.
- Voiced lines that changed stay silent until A24 part 3 (5 keys) is recorded; `story-motion-art` REVOICE + epilogue fixture updated.
- `docs/STORY_NOVEL.html` refreshed + new appendix: remaining plot holes and story points that block expansion (for the owner to choose fixes).

# Previous delivery: v8.3.47 — Storybook pictures blend into the page

- Owner 🐞 (29 Nov, phone screenshot of page 2): the picture had hard rectangular edges that did not blend into the book. Applies to every page.
- `mcSoftMask(w,h)` (src/23): a canvas mask made once per size — solid centre, edges fade over 11% (sides) / 9% (top) / 26% (bottom) with soft watercolor-style uneven blots — used as a WebGL BitmapMask, so the illustration fades into the real paper texture on all four sides. Canvas renderer keeps the old rectangle mask + bottom fade.
- The page label ("LONG AGO · 2 / 10") moved to the bottom of the page so it no longer sits on the divider.
- Headless bug check: all 10 pages, no errors; renderer capture confirms the soft edges. Test `storybook98-art` extended.
