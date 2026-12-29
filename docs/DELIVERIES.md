<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.267 — Grandma’s New Table
Owner (29 ธ.ค.): redraw Grandma’s Table in code because the art looked squeezed, show the golem as a body (head on top, legs below, arms), fix other squeezed art, add press effects.
- **Shared code-drawn buttons (`candyBox`, `candyBtn`, `candyCard`, `candyPal` in src/29-game-feel.js):** drawn at real size, so nothing is stretched. Press = sink, flash, ring, sparks. Used by Start / Skip, season pick, spices, Bake now, Reroll / Done. Textures are removed when the popup closes (`candyFree`).
- **Grandma’s Table (`gpPopup`, `tableDraw`):** tablecloth, dish cards and round plates. Each card says what the dish gives (`gpGives`). Buying squashes the card and stamps TAKEN. Text now says half of leftover Flavor is saved (max 30), as the rule always was. Prices and dishes unchanged.
- **Golem oven (`golemFigure`, `golemPartDraw`):** a golem stands in a brick oven. Missing parts are dark shadows with “?”. Parts this run does not use are plain dough. Bake now makes it jump.
- **C1-5 oven panel (`g2OvenOpen`):** the 760×940 panel image was squeezed; now drawn in code with the same slots and buttons.
- Not changed: Root Hollow door cards, Vault Altar and Dare pages.

# Previous delivery: v8.3.266 — One Pot, Two Choices
Owner (28 ธ.ค.) found the "pot is ready" page hard to read and chose option B: two buttons, drawn in code, with press effects.
- **Two choices:** `Stop here` or `Cook on!`. Salty/Spicy are no longer picked. The game rolls one of them (50/50) before the page opens and shows it on the button.
- **Real results on the buttons:** `Keep 20`, `Win 38`, `Fail 14` replace the ×1.3 / ×1.5 text. A new line says what Flavor is for. Rewards, goals and the 30% loss are unchanged.
- **Buttons drawn in code (`potBtn`, `potTex`, `potBtnBox`, `potIconDraw`):** drawn once into textures. Pressing sinks the button, flashes, rings out from the finger and throws sparks, then the choice runs 0.3s later. Reduced motion keeps only the sink and flash. No canvas = old cards.
- The painted pot picture and frame stay. Nightly bots pick between the two at random.
- Picked by AI: 50/50 roll, colours, 0.3s press time.
