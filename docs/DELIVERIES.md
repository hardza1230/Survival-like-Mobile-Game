<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.268 — Lanterns and Eight Dishes
Owner (29 ธ.ค.): Grandma’s Table should offer more dishes, and Escort the Wisp must fit the room-by-room stages.
- **Grandma’s Table:** 8 dishes at once (`GP_SLOTS=8`, 2 columns × 4 rows, plate on the left). Six new dishes: Warm Broth 5 (heal 40%, Chapter 1 only; Chapter 2 has Tea), Kitchen Part 8 (after C1-4, bag not full), Charm Crumbs 10 (+5 pieces, charms open), Rice Shield 12 (blocks 3 hits), Soda Float 14 (Unique ready now), Level Bun 18 (Chapters 1–2; Chapter 3 has Cake). Legend Box chance 8% → 4% per slot, so about the same per table.
- **Escort the Wisp:** three lanterns in the current room (`wispSpots`), 10 defeats each (`WISP_LAN`, `wispKill`). A defeat counts when the monster or the hero is inside the light (170 px). Red raiders come every 7 s; one that reaches the Wisp steals 2 defeats. The Wisp cannot die, no bleeding outside. If the hero moves to the next room, unlit lanterns follow and keep their count. A lit lantern clears nearby shots, pushes monsters and heals 8%.
- **Ruby line A47:** “Fight in the lantern light! Keep raiders off the Wisp!” (ElevenLabs) replaces the old bleed line.
- Removed: cursed cores for this mission, `escortShadowStrike`, `purifyCore`. Art order 137: `ic_gp_honey` → `ic_gp_soda`.

# Previous delivery: v8.3.267 — Grandma’s New Table
Owner (29 ธ.ค.): redraw Grandma’s Table in code because the art looked squeezed, show the golem as a body (head on top, legs below, arms), fix other squeezed art, add press effects.
- **Shared code-drawn buttons (`candyBox`, `candyBtn`, `candyCard`, `candyPal` in src/29-game-feel.js):** drawn at real size, so nothing is stretched. Press = sink, flash, ring, sparks. Used by Start / Skip, season pick, spices, Bake now, Reroll / Done. Textures are removed when the popup closes (`candyFree`).
- **Grandma’s Table (`gpPopup`, `tableDraw`):** tablecloth, dish cards and round plates. Each card says what the dish gives (`gpGives`). Buying squashes the card and stamps TAKEN. Text now says half of leftover Flavor is saved (max 30), as the rule always was. Prices and dishes unchanged.
- **Golem oven (`golemFigure`, `golemPartDraw`):** a golem stands in a brick oven. Missing parts are dark shadows with “?”. Parts this run does not use are plain dough. Bake now makes it jump.
- **C1-5 oven panel (`g2OvenOpen`):** the 760×940 panel image was squeezed; now drawn in code with the same slots and buttons.
- Not changed: Root Hollow door cards, Vault Altar and Dare pages.
