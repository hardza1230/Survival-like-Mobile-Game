<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.251 — Thicker Dreams
Owner (28 ธ.ค.): levels come too fast with too few foes; wants juice for nightmares paid with existing currencies. Choices: about 400 foes a run, random mod rows, self-sustaining drops, a loss keeps half.
- **Density** (`DREAM_CROWD`): packs of 16/18/20 (was 5–7), three packs of 6 on bridges per zone, followers 5 per 6 s, pack foes at 60% HP. Spawns are queued (5 per frame), 60 on screen, up to 80 when the pack is close. Far sleeping packs are put away and come back. Awake foes now keep about 46 px apart (`dreamSpread`, dreams only); before, a whole pack stacked on one spot.
- **EXP:** zone budget 530/700/900 (was 740/980/1250), aimed at about Lv 22 at the boss.
- **Dream Filling** (`DREAM_FILL`): up to 3 rows for one run. 20 Twist Cream adds a random row, 1 Crystal Glaze rerolls it, 1 Crown Icing raises it one tier. Rows: Crowded, Parade, Heavy Hands, Thick Skin, Swift Feet.
- **Loss or quit with filling:** half of Sugar, Hero EXP, gear boxes and picked-up currency. Without filling nothing changes.
- **Every win:** 1 Crystal Glaze, 15 Twist Cream, Crown Icing 10% × Dream Level.
- **Numbers picked by the AI:** tier odds 60/30/10% · per-kill loot, Sugar and Hero EXP of normal foes ×0.3 so a run pays about the same as before · nectar per kill 70% → 23% · light per kill 30 → 10 px · darkness starts at 40 s and moves at 32 px/s · side rooms 8–14 foes · bosses ignore Heavy Hands and Thick Skin.

# Previous delivery: v8.3.250 — Five Dreams
Owner (28 ธ.ค.): keep the code-drawn map look and build the next nightmares from existing stage art. Choices: the four rules as proposed, bosses use their Story moves in sets, all four in one release.
- **New dreams:** Rootmother’s Bud (C2-1), Mycelium Behemoth (C2-2), Chronobloom Orchid (C2-4), The True Rootmother (C2-5). Hornet Queen unchanged. `DREAM_LOOK` gives each its own floor, wall, rim, hanging roots or vines, props and sky.
- **Rules** (`DREAM_RULES`): Regrowth 25% seeds, 6 s, hatch at half HP · Fading Light 420 → 170 px in 30 s, foes outside +25% speed · Echo 3 s behind, 8% HP · All at Once = Regrowth, Fading Light, Echo, then Starving at the boss.
- **Boss sets:** `BOSS_SETS` + `comboMove`: 3 moves, tired 2 s, +25% damage. Only inside Dream Gate; the four bosses are unchanged in Story.
- **Same difficulty:** foe HP, foe damage, boss HP and boss damage are matched across the five dreams (`DREAM_BASE`).
- **Numbers picked by the AI:** seed EXP 50% of a foe · light +30 px per kill, +120 Elite, +60 nectar · Echo at most once per 1.5 s and never lethal · nectar outside Starving only from Elites, side rooms and every 8 s at the boss.
- **Fix:** the safe bubble and sweep gap of boss moves always land on the island.
- **Story outline (not built):** `docs/STORY_ROUTE_OUTLINE.md`.
