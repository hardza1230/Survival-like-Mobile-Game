<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.276 — Tidier Upgrade Page
Owner (29 ธ.ค.): the Upgrade page text was getting cluttered; picked "redo 4 tabs". Prices, stats and rules are unchanged.
- **Shared parts (src/21):** `upgHead` (title + ? button), `helpBtn`, `pageHelp` (popup, tap anywhere to close), `upgSlot` (gear slot as a picture, 3×2), `jewelBall` (code-drawn Gumdrop, `JEWEL_COL`).
- **Gumdrops:** slots show the slot picture and its Gumdrop; only owned Gumdrops are listed (`jewelOwned`, 9 per page); rules and all 10 kinds are in the ? popup.
- **Enchant / Heart Seed:** only owned marks and gems are listed; "Empty" labels and repeated hints removed; rules in ?.
- **Equipment:** short mod text (`MOD_SHORT`, `modShort`), full sentences, color key and level cap in ?; the cost sits on its own line inside the Upgrade and Salvage buttons; the upgrade preview is one 12px line and hides on short screens where it would cover the mods.
- **Weave:** unchanged. **Art:** Gumdrops have no painted art yet.
- **Tests:** new `tests/upgrade-tidy-83276.test.cjs`; `equipment-redesign` and `gear-simple-8333` updated for the new button text.

# Previous delivery: v8.3.275 — Lighter Sesame Spells
Owner (29 ธ.ค.): nerf Sesame a little more; picked spell damage −25% over a longer cooldown.
- **Change:** `SES_SPELL_DMG=.75` (src/07), applied in `sesRuneDamage` to all ten spells and Orb Reprise. The basic attack (`rainbow_flare`), cooldowns, shields and buffs are unchanged.
- **Why:** recorded runs since v8.3.173 (only 5 for Sesame): C2-2 808 damage per second against Mint 657, Taro 595, Cocoa 502; bosses 1,131 against Taro 814. Spells are about 55% of the damage.
- **Expected:** about −14% total damage, −14 to −18% on bosses. Not measured after the change.
- **Tests:** new `tests/sesame-spell-dmg-83275.test.cjs`; `sesame-runes` updated for the new numbers.
