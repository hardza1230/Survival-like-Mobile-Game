<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.215 — Every Mission Goes Mayhem

Owner request (24 Dec): themed finales for the 9 remaining side missions, the horde of 80 in all of them, half EXP from finale kills.

- **Finales (`mayhemFinale`, src/24):** Hunt: red crosshair. Crack: blows hole by hole. Flavourless: fog pulled in, colour returns. Harvest: 4 season-coloured blasts. Hollow Trees: every tree bursts. Mirror Path: mirrors beam into the crystal (replaces its own blast in Story side missions). Escort: light expands. Nectar: petals push foes away. Vault: gold pillars and coins; no finale on a failed trial.
- **Horde of 80 (`finaleHorde`):** Hunt: last target under half HP. Crack: last hole opens. Flavourless and Nectar: last 6s. Harvest: last season. Trees and mirrors: one left. Escort: the Wisp reaches the last core. Vault: last round, final 6s for timed goals, half done for the others.
- **EXP:** foes killed by the finale blast give ×0.5 EXP in all 14 missions (`FIN_XP`).
- **Unchanged:** 60 / 40 foes on slow devices, no horde in C1-1 or during a boss, Elites −30% HP, bosses and mini bosses spared, mission rewards. Existing art and sounds only.
- **Watch:** Escort, Nectar and Vault are easier to lose with the horde; owner accepted this.
- Tests: `tests/finale-hooks-83215.test.cjs`, `tests/mayhem-finale-83214.test.cjs`.

# Previous delivery: v8.3.214 — Mayhem Finale

Owner request (24 Dec): side missions did not feel exciting or powerful enough for the name Mayhem. Owner picked the 5 Chapter 1 missions first and a horde of 80.

- **Opening:** the mission name slams onto the screen with a shake; the usual banner follows 0.85s later.
- **Last push:** near the end of Hunger Herald, Hunger’s Mouth, Grandma’s Pot, Frozen Pantry and Grandma’s Golem, 80 one-HP foes rush in (2 × 40, half damage, ¼ EXP, 60 / 40 on slow devices). Never in C1-1, never during a boss or mini boss. The Herald cannot empower them.
- **Finale (`mayhemFinale`, src/24):** 0.6s slow motion, then a themed blast. Normal foes on screen fall in 6 waves, Elites lose 30% HP, mini bosses, bosses and the golem are spared. Herald: gates blow one by one. Mouth: foes are sucked in. Pot: boils over before Grandma’s table. Pantry: freezes, then shatters. Golem: 3 shockwaves. A big KO count closes it.
- **Other side missions:** a medium blast, radius 320, no Elite damage. Mirror Path keeps its own.
- **Scope:** side missions in Story only. Mission rewards unchanged; foes killed by the blast still drop their own EXP and items. Only existing art and sounds are used.
- Tests: `tests/mayhem-finale-83214.test.cjs`.
