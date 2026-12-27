<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.237 — The Room Is the Mission

- **Owner (Delve phase 1):** the mission shown on the map is now the room itself instead of a Hunger bar. Ships together with v8.3.236.
- **Room flow** (`DELVE_ROOM`, `delveRoom*` in src/23): 2 situation cards and one merged banner → 15 s opening with light foes → full mission → miniboss at half way (the mission and the swarm keep going) → the boss comes as soon as the mission is done. Foes grow at 35% and 70% (`delvePhaseTick`).
- **8 room types:** Hunt, Escort, Hunger Crack, Flavourless (75 s), Mirror World (75 s), Hunger’s Mouth (3 parts), Frozen Pantry (4 parts), Grandma’s Golem. About 1 in 6 rooms is a **Feast** room with the old Hunger bar. Trial, Siege, Gauntlet, Delirium, Vault, Rift Gate and Pinnacle keep their rules.
- **Time limit 120 s:** the boss still comes, but its loot is halved.
- **Flavor tricks on 30% of plain foes** (`DELVE_TRICK`): Spicy charges, Frosty has a front shield (30% damage from the front), Sweet splits in two, Sour leaps and leaves acid, Fermented bursts after 1 s. A coloured ring marks them.
- **Boss loot boom:** gear boxes and Sugar piles by depth: 1+12 (floors 1–9), 2+20 (10–19), 3+30 (20+) (`delveBossLoot`).
- **Bugs:** Elites never spawned on a timer in the Delve, so Twin Elites and the Elite mods did nothing (now from 70% of the room). Three Depth Track passives without any effect are hidden (`ATLAS_HIDDEN`).
- Speed bonus: 105 s from start to boss call in a room. Big Appetite: +10 s mission time per level. Ravenous Clock: −10 s per rank.
- Test: `tests/delve-rooms-83237.test.cjs`. Browser check of every room type found no errors.

# Previous delivery: v8.3.236 — No More Nectar

- **Owner:** Defend Nectar was boring (a 34–47 s timer, nothing to do but stand near a flower), so it is out of the game.
- `MISSION_CUT` now has `defendNectar`: it is never dealt, roamed, stacked, offered as a side mission, picked in the Delve or listed in the Atlas (points come back). C2-1 and C3-5 have no fixed mission and draw from the shared deck. `DELVE_MISSIONS` has 4 types.
- **Nectar Vial** stays: its pieces now come from Seasonal Harvest (C2-4). Saved pieces and vials are kept. Storm Lantern text and bonus now name only Mirror World.
- Code and art stay in the repo, like the earlier cuts. New test `tests/nectar-cut-83236.test.cjs` also checks that every charm comes from a live mission.
