<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.273 — Patchwork Monster
Owner (29 ธ.ค.): art orders 137 + 138 delivered; approved the whole monster design, the higher part drops and the weapon plan.
- **Patchwork Monster** (`src/29-game-kitchen-monster.js`) replaces the golem in the stage oven and in the Grandma’s Golem mission: 6 spots (head, body, arms, legs, back, heart) × 7 families (Ant, Drain, Chili, Frost, Oven, Garden, Ash). The baked parts are the picture of the monster; Grandma fills empty spots with a plain part of the stage family (no extra reward).
- **Spot = move, family = effect.** Head 5-shot spray, arms slam, legs charge, back shot ring with a gap, body HP +20%, heart 2 helpers every 6 s. Ant acid puddle 3 s, Drain slow 2 s, Chili fire pool, Frost 6 shards, Oven area +30%, Garden sprouts a foe, Ash repeats after 0.5 s. One move at a time, every 2.5 s.
- **Drops:** 70% stage family; mobs 5% (was 3%), miniboss 2, boss 3, bag 18. Points = sum of tiers ÷ 2, so the best bake pays the same as before. The panel opens at 4 different spots or a full bag. Old bag parts keep family and tier and get a spot.
- **16 weapons** (order 138): three per Chapter plus Legend Heart Seed Staff. Same base power as old weapons of the tier, one passive line by theme, total weapon chance unchanged.
- **Icons and trees** (order 137): 6 dish icons, bomb / candy / great tree. Soda Float is now **Honey Spoon** (same effect; the delivered icon is honey).
- **Voice A48:** 2 Ruby lines re-recorded (monster, not golem). Old golem sheets are no longer shipped.
- **Tests:** new `tests/patchwork-83273.test.cjs`; 14 older tests updated.

# Previous delivery: v8.3.272 — Every Place Has a Level
Owner (29 ธ.ค.): base item level on the area level of each place; approved the full table, the shop / Trade-in rule and the "Gear Lv" label.
- **Area Level** (`storyAreaLevel`, `endgameArea`, `areaLevel()`): Story C1-1 to C3-5 = 4 to 60 (+4 per stage), Medium +3, Hard +6 (C3-5 Hard = 66, the old cap of 60 is gone); Dream Level 1–8 = 66 to 94 (+4 each, Glutton Boss card still +5). Delve and other modes start from 66 and keep their depth cap of +24.
- **Drops** (`rollAreaItem`): normal box Area −2 to 0; elite, miniboss and side mission +1; boss and dream Heirloom +3. A box remembers its source (`'epic+3'`, `loot._up`, `_lootUp`).
- **Theme:** Story by Chapter; endgame up to Area 80 = Frost, above = Hunger (was a coin flip).
- **Shop and menu rewards** (`clearedArea`, `shopLvRange`): highest cleared Area −4 to 0, at most 60; the price band follows it. **Trade-in** stops at the highest cleared Area, never below the weakest piece traded.
- **Fixed on the way:** Story boxes opened on the result screen used the highest unlocked stage at Easy instead of the stage and difficulty just played.
- **UI:** "Gear Lv 22–27" on stage cards, the difficulty popup and the Dream Gate; the repeated stage name that overlapped the description on stage cards is hidden.
- **Unchanged:** items already owned, power formulas, monster HP and damage.
- **Tests:** new `tests/area-level-83272.test.cjs`; `items-open-now` updated.
