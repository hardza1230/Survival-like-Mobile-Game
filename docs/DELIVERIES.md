<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.292 — Monster Cards

- Owner, Dec 31: a card system like the classic one, with card slots on gear, in place of the permanent Gumdrops. NOT live yet. Way back: `c3d0e064` (v8.3.290, live).
- 30 cards (`MCARDS` in src/11): one monster and one boss per Story stage. Attack cards fit weapon, gloves and ring; Guard cards fit armor, boots and amulet. Every card is an effect with a moment to play for, not a flat stat list. Effects, drops and the page live in the new `src/29-game-monster-cards.js`.
- Slots come from the gear worn there: Rare and Epic 1, Legend 2 (`mcardCap`), at most 12. Two of the same monster card add up, a boss card goes in once. Taking out is free. With weaker gear the extra card stays but sleeps.
- Drops after Chapter 2: any normal monster 1 in 6,000 for its stage card (x0.5 in a Dream), Story boss 1% and sure on the 100th win without it, Hunger Crack and Rift boss 5% for a random monster card. 3 spare copies of a monster card = 1 monster card of choice.
- Old Gumdrops are paid back once, slotted ones too: Lv1 500 Sugar, Lv2 1,500 Sugar, Lv3 one monster card of choice. The Gumdrop slot of the prize wheel is now Sugar. The one-run Crack Gumdrop stays.
- Touch hits now also trigger the Getaway perk of the Wardrobe (it only listened to shots before).
- Portraits are the existing monster and boss art (`mcards.webp`, 172 KB, loaded when the page opens). Art order 140 asks for 30 real card pictures; the Gumdrop part of order 139 is dropped.
- Tests: new `monster-cards-83292`; `gear-jewel-83176` keeps only its audio part.

# Previous delivery: v8.3.291 — Wardrobe Perks

- Owner, Dec 31: Wardrobe pieces may carry small stats, mixed with QoL and utility, and not tied to the slot. NOT live yet. Way back: `c3d0e064` (v8.3.290, live).
- Every piece on sale (166 pieces + 6 skins) has one perk by theme (`COS_PERKS`). Owning is enough, wearing is not needed. Pieces with the same perk add points: skins 4, back 3, pets / pops / dashes 2, the rest 1. 1 / 5 / 12 points = Lv1 / 2 / 3 (`COS_PERK_AT`). Free outfits give none.
- 12 perks: damage 1/2/4%, boss damage 1/2/4%, damage taken -1/2/3%, faster between rooms 10/20/30%, all XP pulled in every 60/45/30 s, +30/60/100% pickup range for 2 s after a Dash, +5/8/12% speed for 2 s when hit, hearts +5/10/15%, Sugar +2/4/6%, extra free quest changes 1/2/3 a day, extra Streak Freezes 1/1/2 a week, Gear Bag +10/25/50.
- Prices about 40% lower: skins 750, back 280, pets and pops 180, dashes 150, hats 120, trails / glasses / neck / shirts / shorts 90, cheeks 50. Pieces already bought give the difference back in Thread once (`COS_PRICE_CUT`); the free Welcome Gift hat does not.
- Wardrobe: perk icon on each card, perk line under the hero while trying a piece on, and a Perks button that lists all 12.
- Money rule 4 changed by the owner: Lollipops may buy these small capped perks. Real money stays off (`IAP_ENABLED=false`).
- Tests: `wardrobe-perks-83291` and the older Wardrobe price tests.
