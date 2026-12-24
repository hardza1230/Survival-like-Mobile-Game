<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.214 — Mayhem Finale

Owner request (24 Dec): side missions did not feel exciting or powerful enough for the name Mayhem. Owner picked the 5 Chapter 1 missions first and a horde of 80.

- **Opening:** the mission name slams onto the screen with a shake; the usual banner follows 0.85s later.
- **Last push:** near the end of Hunger Herald, Hunger’s Mouth, Grandma’s Pot, Frozen Pantry and Grandma’s Golem, 80 one-HP foes rush in (2 × 40, half damage, ¼ EXP, 60 / 40 on slow devices). Never in C1-1, never during a boss or mini boss. The Herald cannot empower them.
- **Finale (`mayhemFinale`, src/24):** 0.6s slow motion, then a themed blast. Normal foes on screen fall in 6 waves, Elites lose 30% HP, mini bosses, bosses and the golem are spared. Herald: gates blow one by one. Mouth: foes are sucked in. Pot: boils over before Grandma’s table. Pantry: freezes, then shatters. Golem: 3 shockwaves. A big KO count closes it.
- **Other side missions:** a medium blast, radius 320, no Elite damage. Mirror Path keeps its own.
- **Scope:** side missions in Story only. Mission rewards unchanged; foes killed by the blast still drop their own EXP and items. Only existing art and sounds are used.
- Tests: `tests/mayhem-finale-83214.test.cjs`.

# Previous delivery: v8.3.213 — Mission Charms

Owner request (24 Dec): every side mission should have its own item. The 8 missions without one now drop pieces that make a charm; the other 5 already had theirs.

- **Pieces:** a finished mission gives 5 / 7 / 10 pieces (Easy / Medium / Hard); 20 make 1 charm. Old rewards are unchanged. Pieces count from the start; the UI opens after C1-5. A failed Vault Altar gives none.
- **Charms (1 per Story stage, spent at stage start):** Herald’s Horn, Elite rate ×1.5 · Spice Jar, 1 random dish (tea, onigiri or stew) · Golem Dough, 2 Rare golem parts (kept if the bag is full) · Bottled Fog, +30% stage Sugar on clear (not saved in the Sweep reference) · Seed Pouch, box drops ×1.5 · Mirror Charm, +1 box on clear · Vault Key, +1 Epic or better box on clear · Nectar Vial, heals 30% once below 25% HP. None adds damage.
- **UI:** a charm bar on the stage page opens the picker. On short screens it takes the place of the Support line. The mission start popup shows the pieces to earn.
- **Save and stats:** `Save.data.charms` {frag, n, pick}; run stats record the charm in `mx.charm`.
- **Art:** emoji for now; order 124 (16 icons) is written.
- Tests: `tests/mission-charms-83213.test.cjs`.
