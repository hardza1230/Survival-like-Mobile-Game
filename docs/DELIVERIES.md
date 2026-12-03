<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.84 — Post-boss scenes follow the story

- Owner (3 Dec): the scene after a boss did not fit the story. Causes found: the Fall image played twice (~5s) showing the boss still standing with its own crown (canon has one Crown, on the First Tree) and its crown-shatter FX was stripped in v8.0.90; Hunger-made bosses (C1-5, C2-1, C2-5) were shown as "freed" victims; the canon payoff (flavor returns → Heart Seed sprouts → townsfolk remember) was missing; C3-5 repeated the ending comic.
- New order (`bossCutscene61`): Fall once, dimmed and shaken (`BOSS_FALL_TINT`, stopgap) → the boss's past on its memory background → last words (freed form for guardians; for `BOSS_HUNGER_ROOT` [4,5,9] no freed form + "The root withers. Every flavor it swallowed runs home.") → onward shot with `BOSS_SPROUT_LINE` + where next. C3-5: 2 shots, then the ending comic s16.
- Existing narration still plays (captions keep the recorded text). The two new lines have no voice yet.
- Art order 106 written: 14 crownless Fall images, 3 chapter Sprout images, sad app icon (character to confirm).
- Test: `tests/boss-cutscene61-art.test.cjs` updated to the new shot order. Headless: b00/b04/b14 scenes play, 0 errors.

# Previous delivery: v8.3.83 — One Combat Situation deck with item tiers

- Owner (3 Dec): every Combat Situation sits in one deck and can roll in any Story stage, with tiers like items. Before: 60 fixed stage situations (40% per wave, own stage only), C1 locked to Common, many pool cards gated by `minStage`.
- The 60-entry stage pile (`C1_SITUATIONS`) is folded into 16 cards (one per pattern: Ambush, Fortress, Barrage, Stampede, Pincer, Commander, Hazard Shift, Hunter Pack, Last Stand = Common; Spore Bloom, Splitters, Elite Duo, Sniper Nest, Shield Carrier, Shrinking Arena, Root Lure = Rare). `SIT_POOL` = 46 cards.
- Tiers Common/Rare/Epic/Legend/Mythic, weights 60/25/10/4/1 (`SIT_RARITY_WEIGHT`). Old Weird → Rare, old Rare → Epic, old Mythic → Legend ×3 (Rainbow Stampede, Dimensional Overdrive, Starfall) + Mythic ×2 (Secret Feast, Crown Vault Guard). Bonus Sugar 0/12/22/40/60, EXP ×1/1.25/1.5/2/2.5. Epic keeps the old Rare jackpots; Legend/Mythic keep the old Mythic jackpot.
- Chapter 1 now rolls every tier, Epic and above at half weight (`SIT_C1_HIGH_MUL`). Each stage's own patterns (`SIT_STAGE_THEME`) weigh ×2 inside their tier. `minStage` removed; Root Lure stays in the 4 stages with crown-root stones. C1-1 wave 1 still teaches Ambush. Delve Floor 10+ doubles Legend and Mythic.
- Preview card frames use tier colours drawn in code (the old cs105 frame art only has the 3 old colours).
- Test: `scripts/check-sit-deck-8383.mjs`; phase2/phase3/c1-situations tests updated. Headless probe ran all 46 cards in C1-1: 0 errors.
