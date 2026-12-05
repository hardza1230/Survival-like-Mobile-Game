<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.92 — Side-mission reward boxes & pickup log
- Reward preview at mission start (`missionRewardLine`): Sugar estimate + reward + box colour on the mission card, side-mission banner and stacked mission banner.
- On complete (`missionBox` via `msnGive`): a box drops with a PoE-style beam by tier (`MSN_BOX` white Sugar-only · blue currency · purple Gear box · gold Gold wave / bonus), `box_reveal_*` sound, 0.6 s slow-mo (`msnSlowMo`), loot hidden until the box opens at 0.65 s. Reward numbers unchanged.
- Left-side pickup log (`pickupLog`): Sugar / currency / Gear box pickups slide in from the left, same kind merges, max 5 rows, fades after 2.6 s.
- Test: tests/mission-box-8392.test.cjs.

# Previous delivery: v8.3.91 — Wheel buffs & gambles
- Mini-boss prize wheel: all Sugar slots ×1.5 (`WHEEL_SUGAR_MUL`).
- 4 buff slots (weight 5, 30 s, refresh not stack): Sugar Rush +25% damage · Swift Feet +20% speed · Magnet pulls all EXP · Candy Shield blocks 3 hits.
- 3 penalty slots with compensation (weight 3, `bad:true`): Sticky Feet −20% speed 15 s + Sugar · Ambush 3 elites, kill all → Gear box · Sour Candy −15% HP + Sugar.
- Chapter 1 (`CH1_CALM_UNTIL`) never shows penalty slots.
- Test: tests/wheel-8391.test.cjs.
