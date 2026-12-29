<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.274 — Pick Up Every Part
Owner bug (29 ธ.ค.): monster parts could not be picked up on the way to the miniboss.
- **Cause:** the pick-up check lived in the wave tick, so parts lay frozen while walking to the next room and during the miniboss warning, miniboss and boss.
- **Fix:** `partPickTick` runs in every phase for stage parts and for the Patchwork Monster mission parts. Outside the wave the 30 s life of a part stands still.
- **Boss:** its 3 Epic parts go straight into the bag, because the stage ends before they could be picked up.
- **Limit:** Rare and Epic parts now drop even when 10 parts already lie on the ground.
- **Tests:** `tests/patchwork-83273.test.cjs` covers every phase.

# Previous delivery: v8.3.273 — Patchwork Monster
Owner (29 ธ.ค.): art orders 137 + 138 delivered; approved the whole monster design, the higher part drops and the weapon plan.
- **Patchwork Monster** (`src/29-game-kitchen-monster.js`) replaces the golem in the stage oven and in the Grandma’s Golem mission: 6 spots (head, body, arms, legs, back, heart) × 7 families (Ant, Drain, Chili, Frost, Oven, Garden, Ash). The baked parts are the picture of the monster; Grandma fills empty spots with a plain part of the stage family (no extra reward).
- **Spot = move, family = effect.** Head 5-shot spray, arms slam, legs charge, back shot ring with a gap, body HP +20%, heart 2 helpers every 6 s. Ant acid puddle 3 s, Drain slow 2 s, Chili fire pool, Frost 6 shards, Oven area +30%, Garden sprouts a foe, Ash repeats after 0.5 s. One move at a time, every 2.5 s.
- **Drops:** 70% stage family; mobs 5% (was 3%), miniboss 2, boss 3, bag 18. Points = sum of tiers ÷ 2, so the best bake pays the same as before. The panel opens at 4 different spots or a full bag. Old bag parts keep family and tier and get a spot.
- **16 weapons** (order 138): three per Chapter plus Legend Heart Seed Staff. Same base power as old weapons of the tier, one passive line by theme, total weapon chance unchanged.
- **Icons and trees** (order 137): 6 dish icons, bomb / candy / great tree. Soda Float is now **Honey Spoon** (same effect; the delivered icon is honey).
- **Voice A48:** 2 Ruby lines re-recorded (monster, not golem). Old golem sheets are no longer shipped.
- **Tests:** new `tests/patchwork-83273.test.cjs`; 14 older tests updated.
