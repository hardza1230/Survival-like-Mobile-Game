<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.189 — Golem bake panel opens by itself

- **Grandma’s Golem oven in stages** (Chapter 1-5 and later, the one that uses parts saved between stages): the oven is no longer an object on the map. With 3 or more parts in the bag, the bake panel opens by itself, once per stage. It waits for the first 20 s to pass and never opens over another mission.
- **Later** closes the panel and keeps the parts for the next stage. The golem rises near the player.
- With 1–2 parts the panel no longer opens (before, walking to the oven allowed it).
- Removed: oven object, light pillar, ready badge and glow, edge arrow to the oven. The glow sheet is no longer loaded in stages.
- Unchanged: drop rates, 3 slots, bag of 12, spices, golem strength and rewards.
- Code: `src/24` `placeChapterSideObjects`, `tickChapterSideObjects`; `src/00` `G2_ASK`. Test: `choice-popups-83188`.

# Previous delivery: v8.3.188 — Choices are popups

- **Grandma’s Golem:** when there are enough parts the game pauses and asks **Bake now** or **Keep gathering**. The three spices are switches in the same popup (tap on / off) instead of spots on the floor. It asks again with each new part, or after 15 s without a new one, so a run cannot dead-end. The oven moves near the player and the golem rises there. No more standing at the oven for 2 s.
- **Vault Altar and Sugar Crown Trial:** the first curse popup opens by itself 0.6 s after the mission starts. No walk to the altar.
- **Seasonal Harvest:** the shrines are gone. When a season’s petals are full, a popup asks which unfinished season comes next; the last one is called by itself. Seasons still change every 10 s.
- Unchanged: part and spice numbers, golem strength, curses, pot, petals needed (12 each), rewards. The Chapter 1 golem oven (its own bake panel) still opens by walking to it.
- Code: `src/24` `ggAsk`, `ggBake`, `msnChoice` (cards + buttons = switches), `ultTick`; `src/23` `seasonAskTick`; `src/11` `GG_REASK`. Test: `choice-popups-83188`.
