<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.272 — Every Place Has a Level
Owner (29 ธ.ค.): base item level on the area level of each place; approved the full table, the shop / Trade-in rule and the "Gear Lv" label.
- **Area Level** (`storyAreaLevel`, `endgameArea`, `areaLevel()`): Story C1-1 to C3-5 = 4 to 60 (+4 per stage), Medium +3, Hard +6 (C3-5 Hard = 66, the old cap of 60 is gone); Dream Level 1–8 = 66 to 94 (+4 each, Glutton Boss card still +5). Delve and other modes start from 66 and keep their depth cap of +24.
- **Drops** (`rollAreaItem`): normal box Area −2 to 0; elite, miniboss and side mission +1; boss and dream Heirloom +3. A box remembers its source (`'epic+3'`, `loot._up`, `_lootUp`).
- **Theme:** Story by Chapter; endgame up to Area 80 = Frost, above = Hunger (was a coin flip).
- **Shop and menu rewards** (`clearedArea`, `shopLvRange`): highest cleared Area −4 to 0, at most 60; the price band follows it. **Trade-in** stops at the highest cleared Area, never below the weakest piece traded.
- **Fixed on the way:** Story boxes opened on the result screen used the highest unlocked stage at Easy instead of the stage and difficulty just played.
- **UI:** "Gear Lv 22–27" on stage cards, the difficulty popup and the Dream Gate; the repeated stage name that overlapped the description on stage cards is hidden.
- **Unchanged:** items already owned, power formulas, monster HP and damage.
- **Tests:** new `tests/area-level-83272.test.cjs`; `items-open-now` updated.

# Previous delivery: v8.3.271 — Eighty Fresh Finds
Owner (29 ธ.ค.): wire the 80 new Equipment pieces (order 135); same power as old gear, theme decides the passive line; Wings tab becomes Back.
- **Equipment (order 135, 5 sheets, all 80 cells):** 16 pieces each for gloves, armor, boots, amulet and ring = 5 Chapter themes × Common / Rare / Epic + 1 Legend (`GEAR135`). `scripts/pack-equipment135.py` → `assets/gear/eq135/` (80 files, 0.96 MB).
- **Power:** same system as old gear (slot base stats + one passive line + mods). The passive line is drawn from the theme (`GEAR_THEME`), with the existing value ranges; below the line's minimum item level the piece gets the lowest value of its theme. Legends draw from the normal pool. No set bonus.
- **Drops:** a themed piece drops only at its Chapter's item level; non-weapon slots split old / new half and half (`gearHalf`, `gearPick`), weapon share unchanged. Same rule in stages, chests, the Bazaar, Expeditions, Jackpot and pinnacle rewards.
- **Icons:** loaded only for owned pieces and what the Bazaar sells (`eqArtIds`, `eqArtNeed`, `eqArt`).
- **Wardrobe:** the Wings tab is now named Back (slot id `wings` unchanged).
- **Tests:** new `tests/equipment135-83271.test.cjs`.
