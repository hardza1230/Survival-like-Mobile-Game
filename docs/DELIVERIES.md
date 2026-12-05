<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.93 — Clear the Fog becomes fog weather
- `CLEANAIR_V3`: Clear the Fog is now Delirium-like weather instead of Lost Wisps darkness. Light pale fog over the whole screen for 45 s (`FOG_SEC`), no darkness, no dark intro, no shade spawns.
- All non-boss monsters HP +25%, damage +15% (`fogWxBuff`, damage restored on cleanup).
- Fog Wraith every 6 s (`fogWraith`: existing enemy tinted fog-colour, HP ×3, max 4 alive; art order later).
- Survive 45 s = pass; each Wraith slain = +10% mission reward (`o._fogMul` scales Sugar and currency, max +100%). Star bonus = take 8 hits or fewer. Delve Delirium node uses the same weather.
- Ruby is silent for this mission until audio order A30 (new tip text).
- Test: tests/fog-weather-8393.test.cjs.

# Previous delivery: v8.3.92 — Side-mission reward boxes & pickup log
- Reward preview at mission start (`missionRewardLine`): Sugar estimate + reward + box colour on the mission card, side-mission banner and stacked mission banner.
- On complete (`missionBox` via `msnGive`): a box drops with a PoE-style beam by tier (`MSN_BOX` white Sugar-only · blue currency · purple Gear box · gold Gold wave / bonus), `box_reveal_*` sound, 0.6 s slow-mo (`msnSlowMo`), loot hidden until the box opens at 0.65 s. Reward numbers unchanged.
- Left-side pickup log (`pickupLog`): Sugar / currency / Gear box pickups slide in from the left, same kind merges, max 5 rows, fades after 2.6 s.
- Test: tests/mission-box-8392.test.cjs.
