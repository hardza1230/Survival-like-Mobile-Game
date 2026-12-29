<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.271 — Eighty Fresh Finds
Owner (29 ธ.ค.): wire the 80 new Equipment pieces (order 135); same power as old gear, theme decides the passive line; Wings tab becomes Back.
- **Equipment (order 135, 5 sheets, all 80 cells):** 16 pieces each for gloves, armor, boots, amulet and ring = 5 Chapter themes × Common / Rare / Epic + 1 Legend (`GEAR135`). `scripts/pack-equipment135.py` → `assets/gear/eq135/` (80 files, 0.96 MB).
- **Power:** same system as old gear (slot base stats + one passive line + mods). The passive line is drawn from the theme (`GEAR_THEME`), with the existing value ranges; below the line's minimum item level the piece gets the lowest value of its theme. Legends draw from the normal pool. No set bonus.
- **Drops:** a themed piece drops only at its Chapter's item level; non-weapon slots split old / new half and half (`gearHalf`, `gearPick`), weapon share unchanged. Same rule in stages, chests, the Bazaar, Expeditions, Jackpot and pinnacle rewards.
- **Icons:** loaded only for owned pieces and what the Bazaar sells (`eqArtIds`, `eqArtNeed`, `eqArt`).
- **Wardrobe:** the Wings tab is now named Back (slot id `wings` unchanged).
- **Tests:** new `tests/equipment135-83271.test.cjs`.

# Previous delivery: v8.3.270 — Seventy-Two Little Things
Owner (29 ธ.ค.): the new art arrived. Order 136 (72 wardrobe items) is in the shop.
- **Wardrobe (order 136, 6 sheets, all 72 cells):** 24 back items in the Wings tab (bags, capes, tails, small wings), 12 hats, 6 glasses, 6 neck items, 12 pets, 12 trails. Prices equal the items already sold per type: back 450, pet 300, hat 200, glasses / neck / trail 150 Thread. Looks only, no power.
- **Packing:** `scripts/pack-wardrobe136.py` cuts the sheets into `assets/art/wardrobe136/` (97 files, 0.98 MB, menu-lazy, loaded per worn or tried item) and prints the code rows. Back / pet / trail use one-frame `_motion` keys; icons share `cos_icons136`.
- **Code:** back items sit smaller than wings (`COS_BACK_K` 0.6 lobby, 0.72 in a stage) and only the winged ones flap (`cosFlap`); neck items have their own collar fit (`COS_NECK_FIT`).
- **Tests:** new `tests/wardrobe136-83270.test.cjs`; `wardrobe` and `wear-83223` counts updated.
