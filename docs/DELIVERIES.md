<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.169 — Situation cards get their own faces (art order 117)

- Delivery `asset-delivery/sitcards117` merged: 3 sheets, 50 cells (46 `SIT_POOL` situations + 4 `SITU_SPECIAL`), MANIFEST sha/bytes match. `scripts/pack-sitcards117.py` cuts cells 256 → 192 (≤2× the ~115 px enlarged card) · 531 KB WebP · 7.0 MiB decoded. Stage-lazy (`sc117_` → stage), never boot.
- `SIT_CARD_ART` / `sitCardArt(id)` (src/11) map each card id to [sheet, cell] in MANIFEST `cells` order.
- Pre-stage deal (`c1PreviewDeal` labels → `missionDealShow` face): the card face shows the art at the size of the old mission faces; no art = the old emoji.
- `sitCardPrep` loads only the sheets the deal uses and waits for them (max `SIT_CARD_WAIT_MS` 1.5 s, then the emoji shows); sheets are pinned during the deal and freed after it (`sitCardFree`) since nothing in combat uses them.
- Mission Atlas: card rows and the card detail show the art (`maCardInfo().art`; `maArtLoad` also loads `sc117_` sheets).
- Test: `tests/sitcards117-art.test.cjs` (every card id has a cell, MANIFEST order, hooks, fallback, load-once).

# Previous delivery: v8.3.168 — Art orders 113–116: special monsters, death poses, Greed and Oath art

- Delivery `asset-delivery/orders114-116-113-115` merged (55 files, all MANIFEST sha/bytes match). Packed WebP: `scripts/pack-deaths113.py` (13 · 630 KB), `pack-special114.py` (9 · 464 KB), `pack-foes116.py` (22 · 1.06 MB), `pack-greed115.py` (11 · 306 KB; icons 128, HUD 36, VFX luminance alpha). Stage-lazy (`sp114_`/`fo116_`/`gr115_` → stage), never boot.
- Order 114: Fog Wraith (`fogWraith` · 72 px), Golden Thief (`tickThief` · 100 px, plays `sp114_gold_thief_escape` instead of death when it gets away), Shadow Twin (`bossTwistShadows` · 100 px, shadow aura kept).
- Order 116: Commander, Juggernaut (130 px), Splitters + split minis, Mine Layer + sugar-mine sprite (speeds up and reddens in the last 0.8 s), Fortress tanks as Shield Bearers, Escort-the-Wisp raiders, Hunger Crack crawlers (not the Abyss Brute).
- New `specialFoeArt(e,key,px,ok)`: overlay with `artFollow` when the texture is loaded, otherwise loads it and dresses the foe if it is still the same spawn; no art = old tint. Hitbox, HP, speed and rewards unchanged.
- Order 113: 13 death sheets registered as `<walk key>_death`; `artFollowWant` loads missing attack/death sheets when an overlay is attached (retry after 10 s).
- Order 115: Greed and Oath cards use `iconKey` art; HUD "Greed ×N" gets a small icon; taking Greed plays `gr115_fx_greed_take`; an Oath plays the seal and keeps an aura on the player until the run ends (`oathAura` / `oathAuraClear`). Greed icons load with stages from C1-2; Oath art once the Oath is unlocked.
- Not done yet (code-only items in order 113): Hunt tutorial hunter art and the rest of the Abyss Brute poses.
- Docs: order 117 (situation card faces, 50 cells) written earlier today. Test: `tests/art-113-116.test.cjs`.
