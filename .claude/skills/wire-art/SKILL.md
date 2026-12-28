---
name: wire-art
description: >
  Integrate a delivered Mochi Mayhem art batch (assets/incoming/<batch>/ from an art order in
  docs/art_orders/) into the runtime: verify files against MANIFEST, write a
  scripts/pack-<batch>.py that packs WebP into assets/art/<batch>/, register keys
  (ASSET_IMAGES / ASSET_SHEETS / ASSET_FX / TEMPLE_UI), choose lazy loading (stage / menu /
  hero, never boot), hook the art into the game with the old visuals kept as fallback, add a
  regression test, then release. Use when the user says art arrived / was delivered / "อาร์ตมาแล้ว",
  "ผูกอาร์ต", "wire art order N", "ใส่รูปเข้าเกม", or asks whether a batch has arrived.
---

# Wire a delivered art batch

Art arrives as source PNG32 in `assets/incoming/<batch>/` with `MANIFEST.json` (key, file,
bytes, sha256, frame size/count/columns, loop, anchor, background, nineSlice…), usually
`PROMPTS.json`, `QA_REPORT.json`, `DELIVERY_README.md`. The order that requested it is
`docs/art_orders/NN_*.md` and its last section has the code notes (which function, which key,
how big on screen). Read both fully before touching code. Read the MANIFEST's real field
names — they differ between batches (array vs `{assets:[…]}`, `file` vs `source`).

Owner rules: owner checks visuals/FPS on the phone (no screenshots to judge looks, no
headless balance runs); English in-game text; talk in Thai. Sesame is finished (owner 22 Nov 2026).

## 1. Check the delivery

- Every MANIFEST row has its file; bytes + sha256 match. Report missing/mismatched files to
  the owner instead of packing partial work (unless the order says rows are optional).
- Compare against the order's table: count, keys, frame grids. Note anything the delivery
  notes flag (e.g. "key X is already used by …").

## 2. Pack script `scripts/pack-<batch>.py`

Copy the closest existing script and keep its style (short, asserts first):

| Kind | Copy from | Pipeline |
|---|---|---|
| UI pieces / icons / panels with alpha | `pack-chest-shop.py`, `pack-lobby-ui.py` | sha/bytes assert → resize to ≤2× on-screen size → WebP q80 (see 2b) |
| VFX on black background | `pack-boss-vfx-c3.py`, `pack-hero-vfx-gaps.py` | luminance alpha (max channel ×1.35, unpremultiply, <8 → transparent), NORMAL blend in game; prints ready `ASSET_FX` lines incl. `fill` bbox |
| Frame sheets / character motion | `pack-lobby-hero-motion.py`, `pack-ruby-comic.py` | per-frame resize, one row or the source grid, WebP q80 (see 2b) |
| Card / talent icons | `pack-card-icons-2.py`, `pack-talent-icons.py` | 256 → 128 WebP q80 |
| Already-WebP candidates delivered | `pack-book-opening-plus.py` | copy after bytes/sha check |

- Keep `.webp` keys = MANIFEST keys; output `assets/art/<batch>/<key>.webp`.
- Print size per file and the total; mention decoded size (w·h·4) for big sheets.
- Run it with `python3 scripts/pack-<batch>.py` (Pillow is installed). Never edit the
  incoming sources.

## 2b. Packing standard (owner 13 Nov 2026 · app must stay under the Google Play 200 MB base limit)

Art and audio AIs deliver big masters (PNG32 / WAV / high-bitrate MP3) — keep doing that; they never ship.
The pack step decides the shipped size, so every pack script follows these numbers:

| Kind | Rule |
|---|---|
| Still / sheet / UI WebP | lossy `quality=80` (`75` if the output is still > 150 KB), `alpha_quality=85`, `method=6`; output still ≥ 60 KB → `quality=65`, `alpha_quality=80` (v8.3.94 ECRS). Lossless only for tiny pixel-exact UI (< 20 KB). |
| Resolution | at most **2× the real on-screen size** from the order's "แสดงจริง" column at 360×780 (e.g. shown 110 px → 220 px wide). Frame sheets: per frame. |
| Black-bg VFX | luminance alpha as before, then the same WebP quality rule. |
| Music / story music | MP3 80 kbps (v8.3.105 owner; was 48k in v8.3.94; channels kept; boss themes original). |
| Voice / acting | MP3 32 kbps **mono** 24 kHz (v8.3.94 ECRS). |
| SFX | MP3 64 kbps **mono**. |
| New PNG/JPG in the game | avoid — pack to WebP. |

- Print the shipped total of the batch and the decoded size; keep one batch ≲ 2–3 MB WebP unless the order says otherwise.
- After packing run `python3 scripts/compress-assets.py --dry` to see the whole game total; the shipped app (www/ without `*-review.*`) has no cap since v8.3.249 (owner), but keep batches small and report the total.
- `scripts/compress-assets.py` re-applies the WebP/MP3 rules in place to everything game.js references (keeps a file only if ≥ 10% smaller).

## 3. Register keys in game.js

> v8.3.11: game code lives in `src/NN-*.js` (`src/README.md`). Edit the src part, e.g. `src/03-assets-images.js` (`ASSET_IMAGES`) / `src/04-assets-sheets-fx.js` (`ASSET_SHEETS`, `ASSET_FX`) / `src/05-assets-audio-loading.js` (`ASSET_AUDIO`, `artClass`), then `npm run build:game`. Never edit `game.js` directly.

- `ASSET_IMAGES.key:'assets/art/<batch>/key.webp'` for stills; `ASSET_SHEETS` for square
  character sheets (`{url,frame,anim}`); `ASSET_FX` for flipbooks
  (`{url,fw,fh,frames,rate,anchor[,loop,fill]}`); `TEMPLE_UI.key:[cellW,cellH,cols,nineSlice]`
  for 9-slice/cell UI used by `tuPanel/tuImg/tuFrames`.
- **URLs must be literal `'assets/…'` strings** — `scripts/build-www.mjs` only ships assets
  it finds quoted in game.js. Built strings like `'assets/'+k` don't get copied.

## 4. Loading class (never boot)

Boot GPU is full (~300 MB). New art must be lazy (`artClass` decides):

- **Stage art** (enemies, boss VFX, in-run FX): push keys into `STAGE_SHEETS[i]` (or the
  existing loops at the `vfx_bNN_` / `counter_cCN_` line), or a per-hero `bpx_<hero>_` prefix.
- **Menu art**: add the folder to `LAZY_MENU_ART_RE` and load on demand like
  `loadChestArt` (`CHEST_KEYS` + `realTex` check + `ensureGroup(...,{all:true,quiet:true})` →
  rebuild the screen when done; clear the busy flag in the callback so it reloads after
  `texEvict`). One-shot heavy art (e.g. book opening) can be removed after use.
- Do not touch `bootKeep` unless the owner asks; check `tests/gpu-memory-budget.test.cjs`.

## 5. Hook it in

- Find the hook named in the order's code notes; use existing helpers: `heroFx`,
  `spawnFxAnim`, `fxBurst`, `bossKit/kitSize/kitLane/bossSig`, `tuPanel/tuImg/tuFrames`,
  `menuRasterPanel`, `realTex(k)`.
- **Always keep the old visual as fallback**: `if(this.realTex(k)){ …new art… } else { …old code… }`
  (or the helper's own missing-texture return). Missing art must never crash or blank a screen.
- Don't change damage, hitboxes, radii, timings or rewards — art is a visual overlay. Match
  on-screen size to the old visual (ground ovals: `size = radius*2/.9`).
- Throttle/pool anything that can spawn per hit (existing caps like ≤N per 100ms); clean up
  sprites/tweens on stage end, menu rebuild and `_artEpoch` change.
- Remove/hide loaded heavy textures if the order or memory budget says so.

## 6. Test

Add `tests/<batch>-art.test.cjs` and append it to the `"check:tests"` chain in package.json (`npm run check` runs that chain quietly). Copy the
pattern of `tests/winter-art.test.cjs` / `tests/ruby-comic.test.cjs`:
- MANIFEST sha/bytes of sources + packed files exist (WebP RIFF header).
- Keys/URLs present in game.js, loading class is stage/menu (not boot).
- Hook uses the art when loaded and the fallback when not (method-extract into a vm context
  with stubs; globals used by extracted methods need `typeof X!=='undefined'` fallbacks).

## 7. Docs

- `docs/art_orders/README.md` status row → wired in vX.
- The order file: mark integrated + any deviations (skipped rows, size changes).
- CLAUDE.md "ถัดไป" line for that order → "ผูกแล้ว vX · รอ QA มือถือ".
- Delivery block in the release (what was packed, bytes, loading class, hooks, fallbacks).

## Gotchas (things that went wrong before — check these)

- **Check what the game actually draws before ordering or rescaling.** Minibosses/bosses are
  drawn with the outlined `boss_ink816_*` sheets and the Elite oven sentinel with its
  `_animated` sheet — order 84 was written from the base sheets, and a rescale added for them
  had to be removed. grep the texture key used at spawn time, not only `ASSET_SHEETS`.
- **Pose scale lives in two tables:** `BP_POSE_SCALE` (base outfit) and `BP_POSE_SCALE_SKIN`
  (`key__skinTag`, looked up first). A fixed skin sheet can need a different multiplier from
  the base outfit; `_skinTag` resets at stage start.
- **Same key, same path:** fix batches (`replaces`) overwrite the shipped file at the old path,
  so keys stay stable — compare size/grid against the original before packing.
- **Black-background rings/VFX** need luminance alpha, or they ship with a black square.
- **Lazy regexes** (`lazyArt`, `LAZY_MENU_ART_RE`, hero-lazy) must match the new folder, or the
  art silently never loads and the fallback shows — the art test should assert the class.
- **Fallback stays.** Keep the old visual when `realTex(k)` is false; dev builds load over the web.

## 8. Release

Use the `release` skill (version bump, CHANGELOG, CI checks, deploy). In the Thai report tell
the owner exactly where to look on the phone to see each new piece, and what to watch (FPS,
size, timing).
