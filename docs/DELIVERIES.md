<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.186 — Settings in groups

- **Settings** rows are in three groups: Sound, Gameplay, Account. Rows are 52px high (were about 26px on a 740px screen) and the page scrolls. It keeps its position after a change.
- Cloud Save Account is now first in the Account group. Reset progress is at the bottom of the page, easier to read, and still needs three taps.
- Unchanged: every setting, its values and its saved data.
- Code: `src/21` `buildSettings`. Test: `settings-groups-83186`.

# Previous delivery: v8.3.185 — Fewer red dots

- **Red dots** show only for something to claim or upgrade now. Equipment: only when the bag holds a better item (was: any new item). News: only when a newer app can be downloaded (was: every update). Daily Streak: no dot. Awards: no extra dot on the orange Claim buttons.
- **Updates page** shows the last 20 versions (was all, 466 pages).
- **Text fit:** Lobby side buttons and stage name, Awards title ribbon and category tabs, Merge item labels and empty page, Event shop names, Rankings buttons (page hidden for now).
- **Readable hints** at the bottom of the Delve and Flavor Kitchen pages.
- Unchanged: gameplay, prices, rewards, page structure. New items keep their small mark inside the bag.
- Code: `src/08`, `src/21`, `src/22`. Test: `red-dots-83185`.
