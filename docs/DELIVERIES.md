<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.293 — A Card for Every Monster

- Owner, Dec 31: every monster has a card. The owner approved the full table (`docs/CARDS_WARDROBE_PLAN.md`, part D). NOT live yet. Way back: `cfa8725f` (v8.3.292, live).
- 124 cards (`MCARDS`): 94 monsters, 15 minibosses, 15 bosses. Monster cards share 20 effects (`MCARD_TX`): the 15 of v8.3.292 plus crit chance +3%, +6% to Elites / minibosses / bosses, max HP +5%, pickup range +12%, hearts +10%. Minibosses have 15 effects of their own.
- Limit is now per effect: two monster cards with the same effect add up, even from two different monsters. Miniboss and boss cards go in once each.
- A monster drops its own card (1 in 6,000, found by its field name, `cardOf`). Minibosses drop 1%, not in Dream, Rift or Pinnacle runs. Foes without a card (mission guests) give a random monster card of the stage. Four monsters that no wave sends out share the kill of a look-alike, half and half (`MCARD_TWIN`).
- Fix: the five Chapter 3 monster cards of v8.3.292 were named after an old monster set that the stages no longer send out. They are now real monsters of those stages. Saved cards keep their id and effect.
- Page: Ch 1 / 2 / 3 tabs and 10 cards per page, names on two lines, name and stage under the effect. The pick-a-card window has the same tabs.
- Portraits: one sheet with 124 cells from art already in the game (568 KB, loaded when the page opens). Art order 140 rewritten: 15 files, 124 pictures.
- Tests: `monster-cards-83292` covers all 124 cards.

# Previous delivery: v8.3.292 — Monster Cards

- Owner, Dec 31: a card system like the classic one, with card slots on gear, in place of the permanent Gumdrops. Live Dec 31. Way back: `c3d0e064` (v8.3.290).
- 30 cards (`MCARDS` in src/11): one monster and one boss per Story stage. Attack cards fit weapon, gloves and ring; Guard cards fit armor, boots and amulet. Every card is an effect with a moment to play for, not a flat stat list. Effects, drops and the page live in the new `src/29-game-monster-cards.js`.
- Slots come from the gear worn there: Rare and Epic 1, Legend 2 (`mcardCap`), at most 12. Two of the same monster card add up, a boss card goes in once. Taking out is free. With weaker gear the extra card stays but sleeps.
- Drops after Chapter 2: any normal monster 1 in 6,000 for its stage card (x0.5 in a Dream), Story boss 1% and sure on the 100th win without it, Hunger Crack and Rift boss 5% for a random monster card. 3 spare copies of a monster card = 1 monster card of choice.
- Old Gumdrops are paid back once, slotted ones too: Lv1 500 Sugar, Lv2 1,500 Sugar, Lv3 one monster card of choice. The Gumdrop slot of the prize wheel is now Sugar. The one-run Crack Gumdrop stays.
- Touch hits now also trigger the Getaway perk of the Wardrobe (it only listened to shots before).
- Portraits are the existing monster and boss art (`mcards.webp`, 172 KB, loaded when the page opens). Art order 140 asks for 30 real card pictures; the Gumdrop part of order 139 is dropped.
- Tests: new `monster-cards-83292`; `gear-jewel-83176` keeps only its audio part.
