# 112 — Prompt สำหรับสั่ง Codex (imagegen) · คัดลอกทั้งกล่องข้างล่างไปวาง

> ใช้คู่กับ `docs/art_orders/112_SIDE_MISSIONS_THEME_REDO.md` · Codex ทำเฉพาะอาร์ตจริง 19 ไฟล์ (กลุ่ม A–E) · กลุ่ม F (SVG) ไม่ต้องทำ

```text
You are the art side for Mochi Mayhem (repo: hardza1230/Survival-like-Mobile-Game).
Task: produce art order 112 with the latest image generation model. Deliver 19 PNG files. Do not edit any code.

READ FIRST (in this order, fully):
1. docs/art_orders/112_SIDE_MISSIONS_THEME_REDO.md   <- the contract: keys, sizes, frame grids, what each image shows, bans
2. docs/art_orders/00_STYLE_GUIDE.md                 <- world, 3/4 top-down view, outlines, technical rules, "theme guard" section
3. Style references (look at them, match their painted glossy candy look, NOT flat vector):
   - assets/incoming/hunger_rift111/boss_hr_*_sheet.png and hr_floor_*.png (bosses + floors from order 111)
   - assets/art/mouth_red/mouth_red_boss_anim.webp (Cinder Maw, painted boss sheet)
   - assets/art/ch2_canopy/c21_vine_hunter_sheet.webp (painted enemy sheet)
   - assets/art/vfx78/vfx78_breach_open.webp (Hunger breach look, for the portal)
   The current files in assets/art/side_a, side_b, side_c are the OFF-THEME placeholders being replaced. Use them only for layout/frame order, never for style.

WHAT TO MAKE (only groups A, B, C, D, E of order 112 — skip group F, the code side draws those):
A  side_a_icons.png  480x480, 6x6 cells of 80x80, 35 icons, cell 27 left fully transparent
   side_a_board.png  600x320, Heart Seed soil altar, 16 seed holes centered at x=75,225,375,525 / y=40,120,200,280
B  sb_seed.png, sb_pantry.png, sb_hunt.png   8 frames each, 320x320 per frame, 4x2 grid (1280x640)
   sb_soul.png                               16 frames, 208x208 per frame, 4x4 grid (832x832)
C  sb_hunter_r/o/y/g/b/p/k.png               16 frames each, 160x160 per frame, 4x4 grid (640x640)
D  sc_seed.png, sc_pantry.png, sc_hunt.png   384x384 seamless tiles (opaque) ; sc_plate.png 160x96 transparent, empty plate
E  sc_purify.png, sc_portal.png              12 frames each, 192x192 per frame, 4x3 grid (768x576), on SOLID BLACK #000
Frame order for every sheet is written in the order file. Follow it exactly.

THEME (the reason for this order — do not drift):
- Everything is made of candy, fruit, kitchen and garden things. Gems = candy crystals / jelly / rock sugar, never cut jewels.
- Hunger = dull purple smoke, hollow mouths, withered roots, purple cracks. What escapes Hunger = glowing pastel flavor motes.
- Bosses and hunters are kitchen/candy things possessed by Hunger: glowing purple eyes, grumpy funny faces, never scary.
- BANNED: crowns on any boss/enemy, skulls, skeletons, reapers, demon horns, blood, circus/top hats/clowns/cats,
  real cut gemstones, real steel swords or guns, flat vector style, any text/numbers/logos/watermarks,
  playable heroes or Ruby, hunters that look like round mochi heroes, enemies as bright/saturated as heroes,
  grid lines / paths / slow lanes / magic circles baked into floors.

HOW TO WORK (keeps characters on model and sheets clean):
1. For each character, first generate ONE clean master pose (frame 0) at 2x the frame size, transparent background.
   Get it right before animating.
2. Make every other frame as an image EDIT of that master (pass the master as reference/input image),
   changing only the pose described for that frame. Same silhouette, same colours, same size, same feet position.
   Small changes between frames — no redrawing the whole character per frame (that makes it "boil").
3. Downscale each frame to the exact frame size, place it in the grid left->right, top->bottom, no gaps, no borders.
   Ground line = bottom-centre of the frame with ~8% bottom margin. No shadow under characters (the game draws one).
   Nothing may touch the frame edges (keep 4 px clear).
4. Transparent PNG32 with real alpha (no checkerboard, no white halo). Exceptions: floors are opaque; group E is on solid #000.
5. Looping sequences must loop seamlessly (boss idle 0/1/7/1, hunter walk 7->0, portal 12->1).
6. Floors: generate, then make them truly seamless (offset by half and fix seams), check by tiling 3x3.
7. Icons: draw each at 80x80 inside its cell with 6 px margin; check every icon still reads at 20x20.
   Each candy gem must differ by SHAPE, not only colour. Use the hex colours listed in the order.
8. Board: check the 16 hole centres land within 2 px of the coordinates above.

DELIVERY:
- Folder: assets/incoming/side112/  — files named exactly <key>.png as in the order tables (sb_*, sc_*, side_a_*).
- MANIFEST.json: a JSON list, one row per file, same fields as assets/incoming/hunger_rift111/MANIFEST.json:
  key, file, bytes, sha256, width, height, frameWidth, frameHeight, frameCount, columns, loop, anchor, background
  (background = "transparent" / "black" / "opaque").
- PROMPTS.json: the exact prompts used for every master and every frame edit.
- QA_REPORT.json: per file — size check, grid check, alpha check (no opaque pixels at frame edges for sprites,
  no near-black fringe on transparent files), seamless check for floors, hole-position check for the board,
  and a one-line self review against the BANNED list.
- Also save a preview contact sheet docs/art_orders/side112_preview.png (all characters + floors side by side) for the owner.
- Fill the "ส่งมอบ" section at the bottom of 112_SIDE_MISSIONS_THEME_REDO.md (date, file count, notes). Thai is fine there.
- Commit only those files on a new branch asset-delivery/side112 and push it. Do not touch src/, game.js, assets/art/, package.json or tests.
- If a file cannot meet a rule, still deliver it but say so clearly in QA_REPORT.json and in the commit message.

Base prompt to start every image (then add the subject from the order table):
"cute pastel confectionery fantasy game asset, mobile game, 3/4 top-down view, soft dark outline, glossy candy highlights,
clean silhouette, centered, painted (not flat vector), no text, no watermark"
Bosses/hunters add: "possessed by dull purple Hunger smoke, glowing purple eyes, grumpy funny face, no crown, no skull,
isolated on transparent background"
Icons add: "candy crystal, readable at 20px, isolated on transparent background"
Floors add: "top-down seamless tileable ground texture, muted and darker than the characters, no grid lines"
VFX add: "glowing effect on pure black background, no characters"
```

## รอบ 2 — แก้พื้น 3 แผ่น (คัดลอกกล่องนี้)

```text
Art order 112, round 2. Your first delivery on branch asset-delivery/side112 was accepted EXCEPT the three floor tiles.
Redo only sc_seed.png, sc_pantry.png and sc_hunt.png. Do not change any other file. Do not edit code.

Read the section "แก้รอบ 2 — พื้น 3 แผ่น" at the end of docs/art_orders/112_SIDE_MISSIONS_THEME_REDO.md (on the deploy branch
claude/vampire-survival-mobile-game-yo9e8w) and docs/art_orders/00_STYLE_GUIDE.md. Reference the brightness of
assets/art/hunger_rift111/hr_floor_*.webp (mean luminance 49-83 out of 255).

Rules for all three: 384x384, opaque, truly seamless on all 4 sides (check by tiling 3x3), painted glossy candy style
(not flat vector), top-down, muted and darker than the characters, low contrast, no grid lines, no paths, no lanes,
no magic circles, no text.

sc_seed.png  - Mochi Garden soil at night: crumbly chocolate soil with a dull green tint, 3-5 thin light-brown roots
               crawling across, 4-6 fallen green leaves, 2-3 faint glowing pink seeds. Mean luminance 55-75.
sc_pantry.png- cold-storage floor under the kitchen: dark grey-blue tiles, large (2x2 tiles per image), dark grout lines
               with frost on the grout edges, thin patchy white frost. Mean luminance 70-85. NOT pale or bright.
sc_hunt.png  - arena of stained sugar glass: LARGE panes, only 3-4 panes across each edge, muted purple, muted teal,
               muted pink. NO brown, orange or red (those are the hunters' colours). Thin dark chocolate grout.
               Mean luminance 65-85, low contrast.

Check before delivering and write the results into QA_REPORT.json: mean luminance of each tile, 3x3 seam check,
and a readability check: place frame 0 of sb_hunter_r.png scaled to 96 px on each tile tiled 2x2; the hunter must stand
out clearly. Save that test image as docs/art_orders/side112_floors_check.png.

Delivery: overwrite the three files in assets/incoming/side112/ on the same branch asset-delivery/side112, update their
MANIFEST.json rows (bytes, sha256), append the checks to QA_REPORT.json and PROMPTS.json, add one line to the "ส่งมอบ"
section of 112_SIDE_MISSIONS_THEME_REDO.md on that branch, commit and push.
```
