<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.185 — Fewer red dots

- **Red dots** show only for something to claim or upgrade now. Equipment: only when the bag holds a better item (was: any new item). News: only when a newer app can be downloaded (was: every update). Daily Streak: no dot. Awards: no extra dot on the orange Claim buttons.
- **Updates page** shows the last 20 versions (was all, 466 pages).
- **Text fit:** Lobby side buttons and stage name, Awards title ribbon and category tabs, Merge item labels and empty page, Event shop names, Rankings buttons (page hidden for now).
- **Readable hints** at the bottom of the Delve and Flavor Kitchen pages.
- Unchanged: gameplay, prices, rewards, page structure. New items keep their small mark inside the bag.
- Code: `src/08`, `src/21`, `src/22`. Test: `red-dots-83185`.

# Previous delivery: v8.3.184 — One look for every page

- **One font:** every text that used the phone's default font now uses NunitoUI, in menus and in battle (`uiTextStyle` in the text factory, src/30).
- **Minimum text size 10px** (some labels were 7–9.5px). Long names may still shrink to fit their box.
- **One page header:** Heroes, Talents, Stats and Equipment use the same Back button, title and Sugar chip as all other pages. The Heroes tabs move down about 36px.
- **Tabs:** Codex and Equipment / Weave & Rank tabs are 30px high with 12px text (were 24–26px).
- **Text fit:** level-up cards show the full long description; stage cards end long text with `…` and no longer overlap the name; win screen labels no longer touch the stars or the edge.
- Unchanged: gameplay, prices, rewards, page paths. Buttons already accept taps in at least a 44px area.
- Code: `src/20`, `src/21`, `src/22`, `src/23`, `src/25`, `src/30`. Test: `one-font-83184`.
