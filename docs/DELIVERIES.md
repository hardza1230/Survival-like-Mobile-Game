<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.165 — Quick Equip counts every mod, Trade-in in Bazaar, Greed curve, more field items

Owner 15 Dec 2026 (phone play):
- **Quick Equip / Salvage weaker picked the weaker item:** both rank by Power, and 26 rollable conditional mods (Executioner, Opening Bite, Vampiric Bite, Close Quarters, Last Bite, Treasure Aroma…) added 0 Power. `powerExtras` now counts them: offense/play/defense mods at 40% of their value, utility at 10%, Last Crumb (once-per-run save) ×1.15 defense (`POWER_COND_MODS`, `POWER_COND_W`). A mid-tier conditional mod now gives about the same Power as half a flat Damage mod.
- **Gear Trade-in back in the Bazaar** as its own tab (Chests · Trade-in · Wardrobe/Shop); the 🔄 button above the Equipment bag is hidden and Trade-in returns to the Bazaar (`GEAR_TRADE_IN_BAZAAR`).
- **Greed cards:** chance per level-up 25% + 2% per level after Lv2 (Lv10 41%, Lv14 49%); from Lv15 one Greed card is guaranteed once per stage if none has shown yet (`GREED_P_LV`, `GREED_SURE_LV`, `_greedSeen`). Cap stays 3.
- **Field items** (magnet, Dango Bomb, Jelly Freeze…): crate 6% → 10%, elite 20% → 30%, minimum gap 40 s → 25 s (`FIELD_ITEM_DROP`).
- Tests: `tests/owner-batch-83165.test.cjs`; `ecrs-round4-8377`, `items-open-now-83108`, `owner-batch-83161` updated.

# Previous delivery: v8.3.164 — Owner batch: Mint, boss cages, side deck, ting sound

Owner 15 Dec 2026 (phone play):
- **Mint** basic damage `HERO_BASIC_DMG.mint` .38 → .55 (owner picked +45%).
- **Boss cages trap for real:** Wax Cage and Honey Prison walls were visual only (ghost acid pools). New `bossWall` places invisible solid `wall` boss objects (`BOSS_WALL_W/H` 70×44, appear after `BOSS_WALL_DELAY` wax .4 s / prison .9 s); shots pass through, they expire with the cage.
- **Side-mission deck C2–C3** (`c1SideDeck`): C1 missions Herald · Mouth · Pot · Pantry join the deck in full version, normal weight (`SIDE_C1_IN_C2`); their roaming art loads when drawn. Golem stays C1-5/C2 only.
- **Equipment:** ⚡ Auto button removed (`GEAR_AUTO_BTN=false`).
- **"Ting ting" while attacking:** Grandma recipes fire up to 8×/s and each played `sfx_recipe_fire` 140 ms apart → now 600 ms (`SFX_RECIPE_GAP_MS`), volume .32 → .22. Crit sound gap .09 → .2 s (`SFX_CRIT_GAP`). Code-generated fallback tones for both removed (owner audio rule).
- **Fog tutorial spotlight:** the fog layer only followed the camera during play, so panning to a far monster showed its edge. The quest spotlight now redraws the fog with the camera.
- **Clear the Fog renamed Flavourless** (mission name and fade/return banners; Ruby's voiced tip unchanged).
- Docs: art order 116 (special monsters for Commander, Juggernaut, Splitters, Minefield, Fortress, Wisp Raider, Root Crawler, Crack Crawler · 24 files).
- Tests: `tests/owner-batch-83164.test.cjs`; `c1-situations-8312` and `mission-reworks-828` updated.
