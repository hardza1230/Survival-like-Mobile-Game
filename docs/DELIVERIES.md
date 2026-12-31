<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.291 — Wardrobe Perks

- Owner, Dec 31: Wardrobe pieces may carry small stats, mixed with QoL and utility, and not tied to the slot. NOT live yet. Way back: `c3d0e064` (v8.3.290, live).
- Every piece on sale (166 pieces + 6 skins) has one perk by theme (`COS_PERKS`). Owning is enough, wearing is not needed. Pieces with the same perk add points: skins 4, back 3, pets / pops / dashes 2, the rest 1. 1 / 5 / 12 points = Lv1 / 2 / 3 (`COS_PERK_AT`). Free outfits give none.
- 12 perks: damage 1/2/4%, boss damage 1/2/4%, damage taken -1/2/3%, faster between rooms 10/20/30%, all XP pulled in every 60/45/30 s, +30/60/100% pickup range for 2 s after a Dash, +5/8/12% speed for 2 s when hit, hearts +5/10/15%, Sugar +2/4/6%, extra free quest changes 1/2/3 a day, extra Streak Freezes 1/1/2 a week, Gear Bag +10/25/50.
- Prices about 40% lower: skins 750, back 280, pets and pops 180, dashes 150, hats 120, trails / glasses / neck / shirts / shorts 90, cheeks 50. Pieces already bought give the difference back in Thread once (`COS_PRICE_CUT`); the free Welcome Gift hat does not.
- Wardrobe: perk icon on each card, perk line under the hero while trying a piece on, and a Perks button that lists all 12.
- Money rule 4 changed by the owner: Lollipops may buy these small capped perks. Real money stays off (`IAP_ENABLED=false`).
- Tests: `wardrobe-perks-83291` and the older Wardrobe price tests.

# Previous delivery: v8.3.290 — One Card at a Time

- Owner, Dec 31: nobody could read seven cards at once. Live Dec 31. Way back: `59998d29` (v8.3.289).
- Story stages no longer deal every card at the start. Each room opens its own Combat Situation card when the hero steps in (`sitCardQueue`, `sitCardTick`, `sitCardShow`): it flips face up with its one-line tip, stays 3 s of play time (`SIT_CARD_MS`) and the fight does not stop. Its picture loads during the walk and is freed afterwards. Normal banners wait for the card; danger warnings dim it. Rooms without a card (miniboss, boss) keep their own intro. Delve is unchanged.
- Side missions: three face-down cards float out, the player flips one and then chooses Start or Skip (`sideDeal`, `sideOffer`). Skip does nothing; the next side mission of the stage deals three new cards. The three are different missions already met. C1-2 knows only two, so one repeats; C1-1 knows one, so it keeps the plain popup. How many side missions a stage has, their waves, odds and rewards are unchanged; the Patchwork Monster still asks by itself.
- `sidePool` is split out of `c1SideDeck`.
- Tests: `room-cards-ux7`, `c1-situations-8312`, `card-gacha-83155`, `ecrs-round4-8377`.
