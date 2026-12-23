<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.184 — One look for every page

- **One font:** every text that used the phone's default font now uses NunitoUI, in menus and in battle (`uiTextStyle` in the text factory, src/30).
- **Minimum text size 10px** (some labels were 7–9.5px). Long names may still shrink to fit their box.
- **One page header:** Heroes, Talents, Stats and Equipment use the same Back button, title and Sugar chip as all other pages. The Heroes tabs move down about 36px.
- **Tabs:** Codex and Equipment / Weave & Rank tabs are 30px high with 12px text (were 24–26px).
- **Text fit:** level-up cards show the full long description; stage cards end long text with `…` and no longer overlap the name; win screen labels no longer touch the stars or the edge.
- Unchanged: gameplay, prices, rewards, page paths. Buttons already accept taps in at least a 44px area.
- Code: `src/20`, `src/21`, `src/22`, `src/23`, `src/25`, `src/30`. Test: `one-font-83184`.

# Previous delivery: v8.3.183 — Cleaner menus

- **Layout bugs only** (every menu page checked at 360×740 and the Codex, Heroes and News pages at 320×568).
- **Codex:** the Recipe Book tabs covered the Recipes / Bestiary / Story tabs, and Bestiary text ran over them and off the screen. All three pages now start below the tabs.
- **Story:** long titles wrap inside their card; the `Story so far` line is visible again.
- **News:** long titles stop before the date. **Page titles** stop before the Sugar chip.
- **Heroes:** the Difficulty line is no longer cut by the panel. **Rank Rewards:** full reward names, short hint line. **Garden:** the estimate no longer touches the hour buttons.
- **Reward Inbox and Settings:** readable text over the background; setting hints fit without `…`.
- Unchanged: page structure, buttons, prices, rewards, gameplay.
- Code: `src/21`, `src/22`, `src/23`. Test: `menu-overlap-83183`.
