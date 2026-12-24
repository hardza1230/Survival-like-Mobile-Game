<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.216 — Sugar Chest Smash

Owner report (24 Dec): the Sugar Chest effect did not match the other chests. It still used the old gift-emoji reveal, missed by the v8.3.209 / v8.3.210 chest work.

- **Same scene:** the Sugar Chest now goes through `openChest`: drop, 3 smashes, lock flip, silhouette, light pillar, confetti, rarity sounds, Skip.
- **Look:** the silver chest art tinted pink, in the Bazaar card and in the scene (existing art, no new files).
- **Unchanged:** price, odds (68 / 29 / 3), item level range, refund, daily quest count.
- Tests: `tests/sugar-chest-83216.test.cjs`.

# Previous delivery: v8.3.215 — Every Mission Goes Mayhem

Owner request (24 Dec): themed finales for the 9 remaining side missions, the horde of 80 in all of them, half EXP from finale kills.

- **Finales (`mayhemFinale`, src/24):** Hunt: red crosshair. Crack: blows hole by hole. Flavourless: fog pulled in, colour returns. Harvest: 4 season-coloured blasts. Hollow Trees: every tree bursts. Mirror Path: mirrors beam into the crystal (replaces its own blast in Story side missions). Escort: light expands. Nectar: petals push foes away. Vault: gold pillars and coins; no finale on a failed trial.
- **Horde of 80 (`finaleHorde`):** Hunt: last target under half HP. Crack: last hole opens. Flavourless and Nectar: last 6s. Harvest: last season. Trees and mirrors: one left. Escort: the Wisp reaches the last core. Vault: last round, final 6s for timed goals, half done for the others.
- **EXP:** foes killed by the finale blast give ×0.5 EXP in all 14 missions (`FIN_XP`).
- **Unchanged:** 60 / 40 foes on slow devices, no horde in C1-1 or during a boss, Elites −30% HP, bosses and mini bosses spared, mission rewards. Existing art and sounds only.
- **Watch:** Escort, Nectar and Vault are easier to lose with the horde; owner accepted this.
- Tests: `tests/finale-hooks-83215.test.cjs`, `tests/mayhem-finale-83214.test.cjs`.
