<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.187 — Grandma’s Pot follows you, missions ask first

- **Grandma’s Pot** has no ring and never holds the player. The pot floats beside the player; any monster defeated fills it (+1, Elite +4). Rounds are 15 s: Chapter 1 needs 8 then 12, the full version 10, 14, 18. Hungry mochi equal to the goal come to the player, so there is always enough to fill it.
- When the pot is full the game pauses: **Serve now**, **Salty** (monsters +30% HP, that round’s Flavor ×1.3) or **Spicy** (falling chilies, ×1.5). Too slow in round 1 = serve what you have. Too slow after cooking on = lose 30% of all Flavor. The mission always reaches Grandma’s Table.
- Removed from the Pot: ring, golem part hunt, bake and golem fight, leftovers course, walk-on dishes. The Sugar that came from the golem (about 20 in C1-3) is paid when serving. Grandma’s Golem is unchanged.
- **Missions ask Start / Skip** in a popup with the goal, time and reward: side missions, stacked side missions and replay Bounties. Skip has no penalty; that mission is gone for this run (a Bounty comes back later).
- Hunger’s Mouth and Frozen Pantry open where the player stands, half a second after Start. No walking to the hand or the jar.
- Unchanged: dish prices, reroll cost, saved Flavor, mission rewards, when side missions appear. Still to do in v8.3.188: popups for Golem bake, Vault Altar / Trial first round and Seasonal Harvest.
- Three Ruby lines changed and are silent until audio order `A42` is recorded.
- Code: `src/24` `gp*`, `msnChoice`, `missionAsk`, `sideAsk`; `src/23` `stackTick`, `replayBountyStart`; `src/00` `GP_*`. Test: `pot-popup-83187`.

# Previous delivery: v8.3.186 — Settings in groups

- **Settings** rows are in three groups: Sound, Gameplay, Account. Rows are 52px high (were about 26px on a 740px screen) and the page scrolls. It keeps its position after a change.
- Cloud Save Account is now first in the Account group. Reset progress is at the bottom of the page, easier to read, and still needs three taps.
- Unchanged: every setting, its values and its saved data.
- Code: `src/21` `buildSettings`. Test: `settings-groups-83186`.
