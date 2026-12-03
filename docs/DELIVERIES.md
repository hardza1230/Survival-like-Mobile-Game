<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.69 — Owner feedback: Main Hero lock, per-hero scalable attack range, Patrol cleanup & Bazaar fixes

- **Main Hero Lock:** Locked the player’s chosen Main Hero after initial selection (`heroMainLocked()`, `d.mainHeroLocked = 1`) across Heroes, Stage Select hero bar, and coach flows so the first choice stays meaningful while other heroes serve as Support.
- **Per-Hero Attack Range & Scaling:** Defined distinct starting attack ranges per hero (`HERO_BASE_RANGE`: Cocoa 150, Mint 270, Yuzu 300, Taro 310, Strawberry 340, Sesame 360) enforced on both targeting and projectile lifetime/length, and added progression scaling via the new `Long Reach` passive card, `Attack Range` (`atkrange`) gear affix, existing `Attack Area` (`reach`) affix, Weave Rank, Hero Level, and Strawberry Support.
- **Removed C1-3 Mochi Patrol unlock:** Removed `patrol: 3` from `FEATURE_OPEN` and `FEATURE_NAME` so only Mochi Garden (`dig: 5`, after Chapter 1) unlocks as intended.
- **Fixed Bazaar Chest multi-open bug:** Set `_chestOpen = true` in `openGachaReveal()`, guarded `openChest()` / `openGachaReveal()` with reset on early return / error / claim, cleared `_gachaBusy` on `buildBazaar()`, and made Back key cleanly close `_chestOpen`.
- **Removed Shop tab in Bazaar:** Removed `['shop','Shop']` from Bazaar tabs (now Chests · Trade · Wardrobe) and redirected legacy shop/buy tab IDs to Chests.
- **Tests:** Added `tests/owner-feedback-8369.test.cjs` and updated affected contracts in `validate-game-content.mjs`, `bazaar-tabs.test.cjs`, `stage-hero-bar-8341.test.cjs`, `progression-polish.test.cjs`, `taro-chain.test.cjs`, and `taro-needle-arc.test.cjs`.

# Previous delivery: v8.3.68 — Visual-safe performance pack + OPPO A94 GPU VRAM fix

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
