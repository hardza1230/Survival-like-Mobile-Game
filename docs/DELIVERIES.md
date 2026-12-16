<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.166 — Creeping Roots removed, free graphics memory during play

Owner 16 Dec 2026:
- **Creeping Roots removed from the game:** added to `MISSION_CUT`, taken out of `MISSION_HOME`, `LEAGUE_MISSIONS`, the C2–C3 side deck and C2-3 Nectar Hive (now hunt/purge/capture with no lead mission). `crSetup`/`crTick` stay in code, never called. Art order 116 drops Root Crawler (21 files).
- **"Graphic ran out of memory" during play:** measured with bots on a 4 GB-phone budget. C2-5 and C3-3 hold about 530 MB of decoded textures (Android budget 340 MB), and nothing was freed during a run (only in menus or after a failed load). New `texRunTick`: every 10 s in play it marks on-screen textures as recently used, and when over `TEX_BUDGET_MB` frees textures that are not on screen, not pinned to the stage and not hub art, down to 90% (`TEX_RUN_EVERY`, `TEX_RUN_TARGET`); new loads keep the 20 s shield. Bots: 46 textures freed per run, no errors. The stage-pinned set itself is about 450 MB, so phase 2 needs the owner's choice.
- Tests: `owner-batch-83165` extended; `special-picks`, `sig-missions` updated.

# Previous delivery: v8.3.165 — Quick Equip counts every mod, Trade-in in Bazaar, Greed curve, more field items

Owner 15 Dec 2026 (phone play):
- **Quick Equip / Salvage weaker picked the weaker item:** both rank by Power, and 26 rollable conditional mods (Executioner, Opening Bite, Vampiric Bite, Close Quarters, Last Bite, Treasure Aroma…) added 0 Power. `powerExtras` now counts them: offense/play/defense mods at 40% of their value, utility at 10%, Last Crumb (once-per-run save) ×1.15 defense (`POWER_COND_MODS`, `POWER_COND_W`). A mid-tier conditional mod now gives about the same Power as half a flat Damage mod.
- **Gear Trade-in back in the Bazaar** as its own tab (Chests · Trade-in · Wardrobe/Shop); the 🔄 button above the Equipment bag is hidden and Trade-in returns to the Bazaar (`GEAR_TRADE_IN_BAZAAR`).
- **Greed cards:** chance per level-up 25% + 2% per level after Lv2 (Lv10 41%, Lv14 49%); from Lv15 one Greed card is guaranteed once per stage if none has shown yet (`GREED_P_LV`, `GREED_SURE_LV`, `_greedSeen`). Cap stays 3.
- **Field items** (magnet, Dango Bomb, Jelly Freeze…): crate 6% → 10%, elite 20% → 30%, minimum gap 40 s → 25 s (`FIELD_ITEM_DROP`).
- Tests: `tests/owner-batch-83165.test.cjs`; `ecrs-round4-8377`, `items-open-now-83108`, `owner-batch-83161` updated.
