<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.179 — Clearer Yuzu Support text

- **Heroes → Yuzu as Support:** the passive now reads “+0.3 HP/s or more” instead of “+5% HP regen”. The game gives at least 0.3 HP per second, and more once max HP is above 600.
- **Unchanged:** the healing itself and every other Support.
- Code: `SUPPORT_KIT.yuzu.bonus` (`src/00`). Test: `tests/garden-support-shop-83178.test.cjs`.

# Previous delivery: v8.3.178 — Less graphics memory, Garden art back and shop fixes

- **Graphics memory (owner: “graphic memory ran out”, OPPO A94):** on Android, opening another menu page now frees the other pages’ art at once (the 20 s shield kept every page in memory) and art that only stages use is freed in menus. Entering a stage frees the menu art before the stage art loads, not after. Emulated Android, real GL uploads: quick menu hopping 399 → ~340 MB, entering C1-5 peak 622 → ~525 MB. Not measured on a real A94.
- **Mochi Garden:** the trip scene art is back. v8.3.94 dropped 11 picture keys by mistake, so the page showed plain shapes. The clock no longer shows “8h 1m”, heroes stay inside the frame and the bonus text matches the real rules.
- **Heroes:** the big hero picture no longer turns into an emoji after visiting other pages. The full Support text fits, and it says what the Support does (fights beside you 10 s, then casts).
- **Bazaar:** Back goes to the lobby. The Sugar Chest opens on your highest item level band. The Thread line is gone from the chest page, because chests cost Sugar.
- **Unchanged:** prices, rewards, drop rates, damage, page order and buttons.
- Code: `menuTexTrim` + the evict line in `buildMenuScreen` (`src/21`), `menuPark` in `startRun` (`src/22`), `gfx_lost` event (`src/30`), `sugarChestBand` (`src/08`), `supportDesc/supportLines` (`src/22`), `pt_*` keys (`src/03/04`). Test: `tests/garden-support-shop-83178.test.cjs`.
