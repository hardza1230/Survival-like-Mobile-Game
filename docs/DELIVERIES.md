<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.275 — Lighter Sesame Spells
Owner (29 ธ.ค.): nerf Sesame a little more; picked spell damage −25% over a longer cooldown.
- **Change:** `SES_SPELL_DMG=.75` (src/07), applied in `sesRuneDamage` to all ten spells and Orb Reprise. The basic attack (`rainbow_flare`), cooldowns, shields and buffs are unchanged.
- **Why:** recorded runs since v8.3.173 (only 5 for Sesame): C2-2 808 damage per second against Mint 657, Taro 595, Cocoa 502; bosses 1,131 against Taro 814. Spells are about 55% of the damage.
- **Expected:** about −14% total damage, −14 to −18% on bosses. Not measured after the change.
- **Tests:** new `tests/sesame-spell-dmg-83275.test.cjs`; `sesame-runes` updated for the new numbers.

# Previous delivery: v8.3.274 — Pick Up Every Part
Owner bug (29 ธ.ค.): monster parts could not be picked up on the way to the miniboss.
- **Cause:** the pick-up check lived in the wave tick, so parts lay frozen while walking to the next room and during the miniboss warning, miniboss and boss.
- **Fix:** `partPickTick` runs in every phase for stage parts and for the Patchwork Monster mission parts. Outside the wave the 30 s life of a part stands still.
- **Boss:** its 3 Epic parts go straight into the bag, because the stage ends before they could be picked up.
- **Limit:** Rare and Epic parts now drop even when 10 parts already lie on the ground.
- **Tests:** `tests/patchwork-83273.test.cjs` covers every phase.
