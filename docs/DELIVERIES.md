<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.153 — Horde Rush card

Owner (13 Dec): a screen-filling swarm like other games, low EXP, as a random card in the mission deck, from C1-3, ~100 monsters, ¼ EXP.

- **New deck card `horde` — "Horde Rush" 🌊:** in the mission deck pool from stage index 2 (C1-3). Plays as a survive wave (`o.horde=true`). 10 s in: banner "Horde incoming!" and boss-warn sound, 2 s later 100 weak monsters flood in, 25 per second from all sides.
- **Horde monsters:** basic/fast only, HP 1 (one hit), contact damage ×0.5, never shoot, scale ×0.85, EXP ×¼ (`_xpMul`).
- **Cap:** the on-screen cap is lifted to `maxLive+100` only while horde batches spawn; FPS-lag level lowers the count 25% per level (min 20).
- **Bug fix:** pooled enemy sprites kept `_xpMul` (Herald ¼ / beehive ½) into later spawns — `resetEnemyRuntime` now clears it.
- Constants `HORDE_*` in src/11. Test `tests/horde-rush-83153.test.cjs`.

# Previous delivery: v8.3.152 — Side mission art on theme (order 112)

Art order 112 wired: the side-mission art that v8.3.146–148 drew in code (SVG) is replaced by painted art that matches the candy kitchen style. Keys and paths unchanged.

- **Packed** `scripts/pack-side112.py` from `assets/incoming/side112/` (19 PNG, MANIFEST sha/bytes verified · round-2 floors luma 63/74/74): 1.27 MB WebP, decoded 29 MiB, loaded per mission (stage/menu class, never boot).
  - `side_a_icons` 480 → 240 (40 px cells, `frame:40` kept) · cell 27 = dashed candy-wrapper empty slot drawn in the pack script.
  - `side_a_board`, 3 gate bosses + Soul Keeper (`side_b_*`), 7 cookie hunters, 3 floors + plate (`side_c_*`) same sizes.
  - `sc_purify` / `sc_portal` black background → luminance alpha (NORMAL blend in `sideCFx`).
- **Group F (code-drawn SVG)** `scripts/pack-side-c.cjs`: soul mote has no eyes (pink/yellow/mint flavor drop), aura orbits sugar crystals, enchant orbits syrup drops; socket unchanged. The script no longer writes painted files. `pack-side-a.cjs` / `pack-side-b.cjs` retired.
- Fallbacks unchanged. Test `tests/side112-art.test.cjs`.
