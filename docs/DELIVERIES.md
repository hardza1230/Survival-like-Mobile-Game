<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.252 — Deeper Dreams
Owner (28 ธ.ค.): open Dream Level 4–8. Choices: steady rewards, and only the two extra card slots as new content.
- **Dream Level 1–8** (`DREAM_LV_MAX`): foes and boss +20% HP and +10% damage per level, compounding (Level 8 = ×3.58 HP, ×1.95 damage).
- **Rewards for 4–8:** first-win Thread 100/130/160/200/250 · Heirloom chance 20/22/24/27/30%.
- **Cards:** slot 2 at Level 4, slot 3 at Level 8.
- **Saves:** a player who already cleared Level 3 gets Level 4 at once.
- **Stats:** a dream run now records its level, zone, cards and filling.

# Previous delivery: v8.3.251 — Thicker Dreams
Owner (28 ธ.ค.): levels come too fast with too few foes; wants juice for nightmares paid with existing currencies. Choices: about 400 foes a run, random mod rows, self-sustaining drops, a loss keeps half.
- **Density** (`DREAM_CROWD`): packs of 16/18/20 (was 5–7), three packs of 6 on bridges per zone, followers 5 per 6 s, pack foes at 60% HP. Spawns are queued (5 per frame), 60 on screen, up to 80 when the pack is close. Far sleeping packs are put away and come back. Awake foes now keep about 46 px apart (`dreamSpread`, dreams only); before, a whole pack stacked on one spot.
- **EXP:** zone budget 530/700/900 (was 740/980/1250), aimed at about Lv 22 at the boss.
- **Dream Filling** (`DREAM_FILL`): up to 3 rows for one run. 20 Twist Cream adds a random row, 1 Crystal Glaze rerolls it, 1 Crown Icing raises it one tier. Rows: Crowded, Parade, Heavy Hands, Thick Skin, Swift Feet.
- **Loss or quit with filling:** half of Sugar, Hero EXP, gear boxes and picked-up currency. Without filling nothing changes.
- **Every win:** 1 Crystal Glaze, 15 Twist Cream, Crown Icing 10% × Dream Level.
- **Numbers picked by the AI:** tier odds 60/30/10% · per-kill loot, Sugar and Hero EXP of normal foes ×0.3 so a run pays about the same as before · nectar per kill 70% → 23% · light per kill 30 → 10 px · darkness starts at 40 s and moves at 32 px/s · side rooms 8–14 foes · bosses ignore Heavy Hands and Thick Skin.
