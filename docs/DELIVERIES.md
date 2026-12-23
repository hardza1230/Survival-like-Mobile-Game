<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.198 — Playstyle cards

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

# Previous delivery: v8.3.197 — Clearer hero effects and cleaner floors

Owner: some hero VFX look too weak and some too strong; polish floors and stages too. Owner choices: medium cut, shots +30% with a light tail, floor changes plus Chapter 1 decor.

- **Bugs fixed:** Chapter 1 floors (bg1–bg5) had a visible tile seam (edge step 2–8× the art's own detail) → `scripts/pack-c1-floors197.py` joins the edges along the best path, same art. The death puff sheet was painted purple, so the pale tint of v8.1.144 never showed → neutral sheet. The Sniper scope showed a bright square around the circle → dark corners.
- **Too much → less:** Shotgun aim cone 95% → 45% solid, Sniper release flash .65 → .25, Chocolate Titan paw signs on the nearest 5 foes (was 12), Sesame three-colour blast 35% softer, death puff 40% smaller.
- **Too little → more:** Strawberry, Mint and Taro shot pictures 30% bigger with a short tail in the hero colour (`drawShotTrails`, one Graphics, at most 24 tails, none on lowest VFX or low performance). Hit circle, damage and range unchanged.
- **Floors:** C1-5 pink lines 40% softer, C2-2 floor detail 25% calmer, light under the hero .17 → .24 (.12 → .17 in C2-1–C2-3).
- **Chapter 1 decor:** 2–4 floor pieces per chunk from art already in the game; walk-through.
- Originals in `assets/incoming/c1_floors197/`. Tests: `tests/floors-puff-83197.test.cjs`.
