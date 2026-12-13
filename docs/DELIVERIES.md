<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.152 — Side mission art on theme (order 112)

Art order 112 wired: the side-mission art that v8.3.146–148 drew in code (SVG) is replaced by painted art that matches the candy kitchen style. Keys and paths unchanged.

- **Packed** `scripts/pack-side112.py` from `assets/incoming/side112/` (19 PNG, MANIFEST sha/bytes verified · round-2 floors luma 63/74/74): 1.27 MB WebP, decoded 29 MiB, loaded per mission (stage/menu class, never boot).
  - `side_a_icons` 480 → 240 (40 px cells, `frame:40` kept) · cell 27 = dashed candy-wrapper empty slot drawn in the pack script.
  - `side_a_board`, 3 gate bosses + Soul Keeper (`side_b_*`), 7 cookie hunters, 3 floors + plate (`side_c_*`) same sizes.
  - `sc_purify` / `sc_portal` black background → luminance alpha (NORMAL blend in `sideCFx`).
- **Group F (code-drawn SVG)** `scripts/pack-side-c.cjs`: soul mote has no eyes (pink/yellow/mint flavor drop), aura orbits sugar crystals, enchant orbits syrup drops; socket unchanged. The script no longer writes painted files. `pack-side-a.cjs` / `pack-side-b.cjs` retired.
- Fallbacks unchanged. Test `tests/side112-art.test.cjs`.

# Previous delivery: v8.3.151 — Story monsters without extra caps

Owner (13 Dec): "let it be natural" — remove the extra Story monster limits; keep only the anti-lag ceiling.

- **Story on-screen cap removed:** Story used its own live cap (18–34 + chapter×4, ×0.8 on mission waves) plus a shooter cap (2–4) and hunt −1. Story now uses the same stage `maxLive` as other modes (88–115 × `PERF_LIVE_MUL` 0.8, auto −15% per lag level, +24 overflow, pools). Early stages stay close to before (~20–30); Chapter 2–3 waves get much denser (~70).
- **Mini-boss / boss phases:** caps 8/10/12 (mini) and 4/6/8 (boss) removed, boss-add quota 8/12/16 ignored — adds keep flowing up to `maxLive`.
- **Swarm every Story wave:** the 14 s swarm surge was only in timed survive waves; now in every Story wave.
- **EXP:** Overtime no longer stops EXP drops (all modes) and the `⏰ EXP ✕` tag is gone; the banner now says hunt targets stop fleeing. Herald gate spawns give full EXP (was ¼).
- Flag `STORY_LIVE_CAP_OFF=true` in src/00 (false = old behaviour). Test `tests/story-live-cap-off-83151.test.cjs`.
