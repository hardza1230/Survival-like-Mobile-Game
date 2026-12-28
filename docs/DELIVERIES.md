<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.266 — One Pot, Two Choices
Owner (28 ธ.ค.) found the "pot is ready" page hard to read and chose option B: two buttons, drawn in code, with press effects.
- **Two choices:** `Stop here` or `Cook on!`. Salty/Spicy are no longer picked. The game rolls one of them (50/50) before the page opens and shows it on the button.
- **Real results on the buttons:** `Keep 20`, `Win 38`, `Fail 14` replace the ×1.3 / ×1.5 text. A new line says what Flavor is for. Rewards, goals and the 30% loss are unchanged.
- **Buttons drawn in code (`potBtn`, `potTex`, `potBtnBox`, `potIconDraw`):** drawn once into textures. Pressing sinks the button, flashes, rings out from the finger and throws sparks, then the choice runs 0.3s later. Reduced motion keeps only the sink and flash. No canvas = old cards.
- The painted pot picture and frame stay. Nightly bots pick between the two at random.
- Picked by AI: 50/50 roll, colours, 0.3s press time.

# Previous delivery: v8.3.265 — Last Words
Owner (28 ธ.ค.): fewer ranged foes in C1-1, no more spawning in the cleared room, a boss death scene with a line. Recommended options used.
- **C1-1 ranged:** waves 1–3 none (were 10–20%), wave 4 10% (was 25%), wave 5 8% (was 17%). At most 2 on screen during waves; extra shooters from situation cards arrive as melee. Boss summons unchanged.
- **Next room (15 story stages):** after a wave, nothing spawns until the player enters the next room. Wave timer, missions and floor hazards wait too; the top bar shows `Next: <room>`. The opening pack comes in the new room, and wave foes can only appear in the current wave's room (`smapWalking`, `smapWalkTick`, `smapRoomOut`). Hidden-foe props only work in the current room.
- **Boss last words:** on every story boss win, black bars, the boss grows to the middle and says its existing `release` line with voice, then cracks and drops the key. 2.6–5.5s longer, tap after 0.9s skips. Off with the scenes setting. The first-win comic no longer repeats the line (`bossSpokeTrim`); the gallery replay keeps it.
- Picked by AI: zoom up to ×1.7, 0.9s tap guard, bar height 9%.
