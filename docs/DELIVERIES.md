<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.73 — Wire Art Order 105 (cs105) painted art & VFX for 30 Combat Situations and Side Missions
- **Art Order 105 Packed & Wired (`scripts/pack-cs105.py` → `assets/art/cs105/*.webp`, 280 KB total · 5.58 MiB decoded · `stage-lazy`):**
  - Converted all 9 delivered PNGs (verified against `MANIFEST.json` SHA256) to WebP with luminance-alpha conversion on black-background Additive VFX (`cs105_blessing_ring`, `cs105_rift_tear`, `cs105_golem_ready`).
  - Registered single-frame images (`cs105_syrup_puddle`, `cs105_mirror_obj`, `cs105_lantern_obj`) in `ASSET_IMAGES` and sprite sheets (`cs105_hot_potato`, `cs105_blessing_ring`, `cs105_secret_ing`, `cs105_rift_tear`, `cs105_rarity_frames`, `cs105_golem_ready`) in `ASSET_FX`, loaded via `stageAssetKeys` (`stage-lazy`).
  - Wired looping animations on Hot Potato, Blessing Circle / Secret Feast, Rift Tear / Overdrive, and Grandma’s Golem oven-ready steam/sparks (`>= 3` parts), and switched Chapter 3 Mirror Path & Last Light map objects to `cs105_mirror_obj` and `cs105_lantern_obj`.
- **Tests:** Added `tests/cs105-art-8373.test.cjs` and registered it in `package.json`.

# Previous delivery: v8.3.72 — Phase 3: 5 Rare + 5 Very Rare (Mythic) Combat Situations and Jackpot Rewards
- **Full 30-Situation Pool Complete (`SIT_POOL`):**
  - **5 Rare Combat Situations (`💎 Rare`, weight 10, EXP ×1.5, +22 Sugar + Rare rewards):** Golden Caravan (Rare+ Gear box), Blessing Circle (sanctuary haste + heal + Twist Cream), Secret Ingredient Hunt (collect 3 guarded ingredients for Berry Jam + Honey Drop), Elite Triumvirate (3 specialized elites for Rare+ Gear box), and Rift Tear (dimensional rift for Recipe Ink + Hunger Splinters).
  - **5 Very Rare / Mythic Combat Situations (`🌟 Mythic`, weight 4, EXP ×2.0, +40 Sugar + Mythic Jackpot Epic Gear):** Grandma’s Secret Feast (feast ring + Epic box + 35% heal), Rainbow Mochi Stampede (8 rainbow mochis + Sugar fountain + Epic box), Dimensional Overdrive (twin rifts + player overdrive speed + Epic box + 3 Recipe Ink), Crown Vault Guard (Golden Vault Captain + Epic box + Twist Cream ×2), and Starfall Blessing (collect 5 falling stars that trigger AoE star blasts + Epic box + double EXP).
- **Collect Goal & Art Order 105 Drop-in:** Added `goal: 'collect'` support to Combat Situations (progress bar, HUD counter, offscreen arrow to nearest uncollected item) and drop-in hooks for `cs105_blessing_ring`, `cs105_secret_ing`, and `cs105_rift_tear`.
- **Tests:** Added `tests/phase3-rare-mythic-8372.test.cjs` and registered it in `package.json`.
