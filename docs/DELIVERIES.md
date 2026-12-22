<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.178 — Less graphics memory, Garden art back and shop fixes

- **Graphics memory (owner: “graphic memory ran out”, OPPO A94):** on Android, opening another menu page now frees the other pages’ art at once (the 20 s shield kept every page in memory) and art that only stages use is freed in menus. Entering a stage frees the menu art before the stage art loads, not after. Emulated Android, real GL uploads: quick menu hopping 399 → ~340 MB, entering C1-5 peak 622 → ~525 MB. Not measured on a real A94.
- **Mochi Garden:** the trip scene art is back. v8.3.94 dropped 11 picture keys by mistake, so the page showed plain shapes. The clock no longer shows “8h 1m”, heroes stay inside the frame and the bonus text matches the real rules.
- **Heroes:** the big hero picture no longer turns into an emoji after visiting other pages. The full Support text fits, and it says what the Support does (fights beside you 10 s, then casts).
- **Bazaar:** Back goes to the lobby. The Sugar Chest opens on your highest item level band. The Thread line is gone from the chest page, because chests cost Sugar.
- **Unchanged:** prices, rewards, drop rates, damage, page order and buttons.
- Code: `menuTexTrim` + the evict line in `buildMenuScreen` (`src/21`), `menuPark` in `startRun` (`src/22`), `gfx_lost` event (`src/30`), `sugarChestBand` (`src/08`), `supportDesc/supportLines` (`src/22`), `pt_*` keys (`src/03/04`). Test: `tests/garden-support-shop-83178.test.cjs`.

# Previous delivery: v8.3.177 — A prettier Event page and Rift pages

- **Event page (owner picked mockup A, one page):** festival banner with the event art, garland and snow · the 3 goals are chests on one progress bar (tap any chest to see its reward, tap a glowing one to claim) · golden play button · picture tiles for Hunger Rifts and Hunger’s Mouth · Cookie Shop as 5 picture cards. The header shows Cookies instead of Sugar.
- **Rift pages in the same style:** Hunger Rift, Special Gates (Hunts), Heart Seed, Enchant, Jewels and Hunger’s Mouth use the painted background, gold frames, one button style and fragment bars. Buttons keep their order and their functions.
- **Fix:** the Hunger Rift header picture never showed on 780 px tall phones (the height check did not count the bottom bar).
- **Unchanged:** rewards, prices, limits, costs and Rift rules.
- Code: `evPanel/evText/evBtn/evTile/loadEventPageArt` in `src/21`, `EVENT_PAGE_KEYS` in `src/05`, `short`/`art` fields in `src/09`, `tuPanel(…,cap)` in `src/22`. Existing art only, loaded when the page opens; drawn boxes stay as fallback. Test: `tests/event-page-83177.test.cjs`.
