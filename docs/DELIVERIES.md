<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.68 — Visual-safe performance pack + OPPO A94 GPU VRAM fix

- **OPPO A94 / Android GPU VRAM fix (webglcontextlost):**
  - Capped Android/Capacitor GPU texture budget to 340 MB (even on 8 GB RAM phones like OPPO A94 / PowerVR GM9446 where Android WebView GL memory hits limits well below 520 MB) and menu soft cap to 240 MB, while keeping desktop 8 GB at 520 / 300 MB.
  - Fixed `texEvict()` 20-second anti-thrash shield so it only applies to soft budget trims — explicit `texFreeForRun()` / `texFreeStages()` (`budgetMB === null`) and `texMemRelief()` (`force = true`) now free unused menu/other-stage textures immediately instead of holding ~250 MB in VRAM when entering a stage within 20s.
  - Updated `buildMenuScreen()` to evict finished `stage` textures first (with `force = true`) before trimming `menu` textures when over cap.
  - Disabled 4x MSAA (`antialiasGL`) on Android Auto/Low and low-memory devices while keeping `antialias: true` (100% crisp hand-painted art), saving ~30-40 MB framebuffer VRAM.
- **Visual-safe performance optimizations:**
  - Disabled Arcade Physics bodies on EXP `orbs` and moved pulled orbs via direct coordinates in `update()` (eliminating up to 300 physics bodies from the quadtree).
  - Pre-baked `mm_dmg_font` BitmapFont once for `popDmg()` (zero per-hit CanvasTexture upload, with clean `add.text` fallback).
  - Replaced CSS `filter: blur(28px)` on `#load-fog i` with smooth multi-stop `radial-gradient`.
  - Guarded Memory Jam mark tracking (`_memMarks`), guarded `bossHpTxt.setText()` on string change, and quantized `setDepth` Y-sorting to integer pixels with change checks.
- **Regression test:** Added `tests/perf-vram-8368.test.cjs` and registered in `package.json`.

# Previous delivery: v8.3.67 — Urgent bugpack: protect Unique gear, fix Equipment layout & 6-mod view, Set Bonus compare, Garden Daily Quest, Power tips, Support stats
- **Unique Gear protection** (`src/09-save-stats-cloud-gm.js`, `src/22-game-menu-heroes-expedition-forge.js`): excluded `b.unique` items from `Save.mergeFodder` (`⚡ Auto-Merge` & manual fodder), `gearWorseItems` (`♻ Salvage weaker`), and marked them protected in `Save.receiveGearInstance` so rare Delve boss Uniques are never consumed or salvaged by accident.
- **Equipment layout & 5–6 mod access** (`src/22-game-menu-heroes-expedition-forge.js`, `src/27-game-hero-skills.js`): reserved `28px` (`_upBar`) above action buttons so the `×5 / Max` upgrade bar never overlaps `MODS` or set-compare text, tightened compact row height to `20–24px`, and added `‹ / ›` pagination on `MODS` so Mythic/Ancient/Divine rows 5–6 stay visible and tappable for `💎 Crystal Glaze` / `👑 Crown Icing`.
- **Set Bonus comparison** (`src/08-economy-gear-shop.js`): `gearSetCounts()` now reads `Save.equippedGearItem(slot)` before `Save.data.gear[slot]`, so simulated swaps in `gearPowerDelta`, `gearADDelta`, `▲/▼`, `⚡ Equip Best`, and `♻ Salvage weaker` include 2pc/3pc/5pc Set Bonuses.
- **Daily Quest for Mochi Garden** (`src/08-economy-gear-shop.js`, `src/22-game-menu-heroes-expedition-forge.js`): updated `m_dig` under `GARDEN_ON` to *"Send or collect a Mochi Garden trip"* (`target: 1`) and hooked `advanceDaily('dig', 1)` into `gardenStart` and `gardenCollect`.
- **Power advisor & Support Hero stats** (`src/21-game-menu-hub.js`, `src/10-stages-bosses-story.js`): `powerTips()` now evaluates safe `Upgrade Gear` under `GEAR_SIMPLE` even after `enhDone = 1`, and `computeHeroStats()` mirrors `applyMeta()`'s `+5%` Support Hero passive so `Power`, `ATK / DEF`, and `Stats` reflect the equipped Support Hero.
- **Tests:** added `tests/urgent-bugpack-8367.test.cjs` to `package.json`; updated `tests/power-hub-layout.test.cjs` hash and `tests/forge-simple.test.cjs`.
