<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.135 — Support action art and new field item / Grandma dish icons

Art orders 104 (13 files) and 108 (12 files) from branch `art/support104-items108` are wired into the game.
- **Pack:** `scripts/pack-support104-items108.py` writes `assets/art/support104/` (13 WebP, 478 KB) and `assets/art/items108/` (12 WebP, 99 KB). Cut-ins are 512×192, action cells 160, dust 128×64 and tornado 160, all ≤ 2× on screen. Dust and tornado get luminance alpha.
- **Loading:** stage-lazy only. The chosen support hero's cut-in, action sheet and dust load with the stage. Item and dish art loads from chapter 2.
- **Support (order 104):**
  - `supportAct` swaps the helper to `sup104_act_<id>` (feet at 0.93, 1.27× the old height so the body matches) and back to `char_<id>` for walking and hitting.
  - Frames 0–2 follow the jump arc, frame 3 holds on landing for 220 ms, 4–9 loop while casting, 10–11 play on release (bot Unique and the old buff path).
  - Landing dust is the `sup104_dust` flipbook (~110 px) instead of 7 code circles.
  - The cut-in band shows `sup104_cutin_<id>` instead of the small badge.
- **Field items and dishes (order 108):**
  - Dropped items show `ic_fi_<k>` (40 px) on the old glow circle; the pickup log uses the same icon.
  - Sugar Tornado is the looping `vfx_fi_tornado` (130 px) following the player; Cocoa Decoy is the `fi_decoy_doll` (72 px) standing at the drop point with the old sway.
  - Grandma's dish plates (46 px) and popup cards (44 px, refreshed on reroll) use `ic_gp_<id>`.
- **Fallbacks:** without the art, every spot keeps the old visual (code-animated sprite, dust circles, badge, emoji).
- No numbers, timings or hitboxes changed. Test: `tests/support104-items108-art.test.cjs`.

# Previous delivery: v8.3.134 — Hunger Rift art: 4 unique bosses, floors, hazard VFX and stone icons

All 14 files of art order 111 (branch `asset-delivery/art111`) are wired into the Hunger Rift.
- **Pack:** `scripts/pack-hunger-rift111.py` writes `assets/art/hunger_rift111/`, 14 WebP files, 548 KB. Every file is already ≤ 2× its on-screen size, so nothing was resized. The black-background VFX get luminance alpha.
- **Loading:**
  - Boss, floor and hazard VFX are stage-lazy: `gateArtLoad` loads only the chosen colour when the Rift starts and pins those textures so they are still there for the boss.
  - Icons and the Rift header are menu-lazy: `loadGateArt` runs on the Event and Rift screens.
- **Boss:** `gateBossSetup` swaps to the `boss_hr_<k>` sheet at ×0.72, with the Delve-style hitbox and no ink system.
  - `gateArtTick` drives the frames: idle 0/1, enraged 6, a hurt flash on 5 (throttled), defeat 7 on `onBossDown`.
  - `bossPose` goes through `gateArtPose`: wind-up 2, strike 3, then recover 4.
  - AI, HP and damage are unchanged.
- **Run visuals:**
  - `gateFloor` swaps the floor art in (tile scale 0.8) instead of the tint.
  - The honey pool is now an image.
  - Lava, ice shard and root flipbooks play when the warning circle detonates, at 2× the hazard radius.
- **Menu:**
  - The Event card shows 4 stone icons with their counts.
  - Each Rift card has a stone badge.
  - The Rift header shows on screens 720 px or taller.
  - The in-run fragment tag stays emoji (it is a text label).
- **Fallbacks:** without the art, every spot keeps the old visual: tinted boss and floor, circle, warnings, emoji.
- Test: `tests/hunger-rift111-art.test.cjs`.
