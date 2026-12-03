<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.72 — Phase 3: 5 Rare + 5 Very Rare (Mythic) Combat Situations and Jackpot Rewards
- **Full 30-Situation Pool Complete (`SIT_POOL`):**
  - **5 Rare Combat Situations (`💎 Rare`, weight 10, EXP ×1.5, +22 Sugar + Rare rewards):** Golden Caravan (Rare+ Gear box), Blessing Circle (sanctuary haste + heal + Twist Cream), Secret Ingredient Hunt (collect 3 guarded ingredients for Berry Jam + Honey Drop), Elite Triumvirate (3 specialized elites for Rare+ Gear box), and Rift Tear (dimensional rift for Recipe Ink + Hunger Splinters).
  - **5 Very Rare / Mythic Combat Situations (`🌟 Mythic`, weight 4, EXP ×2.0, +40 Sugar + Mythic Jackpot Epic Gear):** Grandma’s Secret Feast (feast ring + Epic box + 35% heal), Rainbow Mochi Stampede (8 rainbow mochis + Sugar fountain + Epic box), Dimensional Overdrive (twin rifts + player overdrive speed + Epic box + 3 Recipe Ink), Crown Vault Guard (Golden Vault Captain + Epic box + Twist Cream ×2), and Starfall Blessing (collect 5 falling stars that trigger AoE star blasts + Epic box + double EXP).
- **Collect Goal & Art Order 105 Drop-in:** Added `goal: 'collect'` support to Combat Situations (progress bar, HUD counter, offscreen arrow to nearest uncollected item) and drop-in hooks for `cs105_blessing_ring`, `cs105_secret_ing`, and `cs105_rift_tear`.
- **Tests:** Added `tests/phase3-rare-mythic-8372.test.cjs` and registered it in `package.json`.

# Previous delivery: v8.3.71 — Phase 2: 15 Common + 5 Weird Combat Situations and Rarity Weight Director
- **Rarity Weight System (`SIT_RARITY_WEIGHT`, `SIT_RARITY_META`, `rollCombatSituation`):**
  - Combat Director now rolls wave situations from `SIT_POOL` using rarity weights (`common: 68`, `weird: 18`, `rare: 10`, `mythic: 4`) with stage gating (`minStage`) and a 6-situation non-repeat window, while preserving C1-1 Wave 0’s signature intro and stage identity.
  - Added rarity-colored HUD bars, banner tags (`🌀 Weird`), +25% EXP and bonus Sugar rewards for Weird situations.
- **15 New Common Combat Situations:**
  - Crossfire Alley, Shield Wall, Vortex Swarm, Sniper Line, Leapfrogs, Twin Flanks, Boiling Floor, Juggernaut Charge, Mortar Rain, Box-In, Relay Runners, Healer Cult, Mirror Squad, Minefield March, and Blitz Rush — each with custom formations and mechanics (floor hazards, healer pulse, ticking mines, relay sprint, armored Juggernaut).
- **5 New Weird Combat Situations:**
  - **Hot Potato** (pass ticking bomb to marked foes for AoE blast), **Syrup Floor** (sticky caramel puddles slowing both player & foes), **Giant & Tiny** (1 giant slow mochi + 6 tiny speedsters), **Red Light, Green Light** (alternating speed-up and freeze + bonus damage), and **Sugar Piñata Parade** (fleeing festive mochis that scatter bonus Sugar).
  - Ready for drop-in Art Order 105 sprites (`cs105_hot_potato`, `cs105_syrup_puddle`) with crisp code-drawn fallbacks.
- **Tests:** Added `tests/phase2-situations-8371.test.cjs` and registered it in `package.json`.
