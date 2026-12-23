<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.199 — Smoother fights and a Frozen Pantry fix

Owner: check performance again and hunt for bugs. Real runs on the owner's OPPO (8.3.192) showed 52–313 low-FPS seconds per Chapter 2 stage.

- **HUD text:** Phaser redraws a text and uploads it to the GPU on every `setColor` / `setMaxLines` / `setWordWrapWidth` call, even with the same value, and the HUD calls them every frame. `textStyleSkipSame` (src/30) skips same-value calls for every text in the game.
- **Reduced-motion check:** `hubMotionAllowed` built a new media query per monster per frame; it now keeps one.
- **Off-screen drawing:** EXP orbs with their shadows (up to ~840 pieces late in a stage) and floor decor (~210 pieces in C2-4) are hidden while outside the camera (`orbCull`, `tickDecor`). Pickup range, magnets and EXP values unchanged.
- **Measured (headless, game update per frame):** C1-2 1.02 → 0.54 ms, C2-4 0.86 → 0.56 ms, C1-4 0.74 → 0.51 ms. Phone FPS still needs the owner's check.
- **Bug, Frozen Pantry:** as a side mission (always the case in Story) the “TIME STANDS STILL” timer ran outside the mission context and broke the frame, so the dome never appeared and foes never stopped. Fixed; reproduced on the old build and checked on the new one.
- **QA bots:** they could not answer the Jewel slot popup, nor the curse popup on tall screens, so most Chapter 2+ night runs stopped half way as “stuck cinematic”. Both handled.
- Horde Rush (200 weak foes, owner design) is the source of 130–260 foes on screen; not changed.
- Test: `tests/perf-83199.test.cjs`.

# Previous delivery: v8.3.198 — Playstyle cards

Owner: power cards mostly add numbers; more cards should change how the player plays. Owner choice: 6 Playstyle cards.

- **When:** once per stage at level 9, pick 1 of 3, from Chapter 2 on (`PLAYSTYLE_LV`, `PLAYSTYLE_FROM`), after the Build Path.
- **Steady Hands:** stand still 1 s = +50% damage, moving = −15%.
- **Hot Laps:** every 400 px run = a blast around the hero (radius 120).
- **Dough Whirl:** Dash pulls foes within 220 px to the start point; Elites half way, bosses and minibosses not at all.
- **Clean Plates:** every 4th foe beaten drops a plate; 3 plates in 5 s = attack speed +40% for 4 s.
- **Big Portions:** attack rate halved; each hit also lands on up to 3 foes within 90 px at full damage. Most hero shots have no area to double, so the wide hit is the same for every hero.
- **Sticky Bomb:** every 8 s a bomb sticks to the hero, blows up after 3 s (radius 150), never hurts the hero.
- **Field items (owner: “picked up Dango Bomb, nothing happened”):** the effect worked, but only a tiny ring showed it. Dango Bomb and Jelly Freeze now send a screen-wide wave plus blasts / ice on the 10 nearest foes (`fieldItemBlast`); frozen foes turn ice blue. The item art was not loaded in Chapter 1 although items drop there since v8.3.161; fixed. Owner: Dango Bomb damage is now 100% of max HP for normal foes, 50% Elites, 25% minibosses, 10% bosses (was 15% / 15% / 3% / 3%).
- Numbers: `PS_NUM` in `src/00-config.js`; logic: `ps*` methods in `src/26-game-cards-attacks.js`. Emoji icons until art order 118. Test: `tests/playstyle-83198.test.cjs`.
