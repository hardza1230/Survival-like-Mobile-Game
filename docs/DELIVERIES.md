<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.83 — One Combat Situation deck with item tiers

- Owner (3 Dec): every Combat Situation sits in one deck and can roll in any Story stage, with tiers like items. Before: 60 fixed stage situations (40% per wave, own stage only), C1 locked to Common, many pool cards gated by `minStage`.
- The 60-entry stage pile (`C1_SITUATIONS`) is folded into 16 cards (one per pattern: Ambush, Fortress, Barrage, Stampede, Pincer, Commander, Hazard Shift, Hunter Pack, Last Stand = Common; Spore Bloom, Splitters, Elite Duo, Sniper Nest, Shield Carrier, Shrinking Arena, Root Lure = Rare). `SIT_POOL` = 46 cards.
- Tiers Common/Rare/Epic/Legend/Mythic, weights 60/25/10/4/1 (`SIT_RARITY_WEIGHT`). Old Weird → Rare, old Rare → Epic, old Mythic → Legend ×3 (Rainbow Stampede, Dimensional Overdrive, Starfall) + Mythic ×2 (Secret Feast, Crown Vault Guard). Bonus Sugar 0/12/22/40/60, EXP ×1/1.25/1.5/2/2.5. Epic keeps the old Rare jackpots; Legend/Mythic keep the old Mythic jackpot.
- Chapter 1 now rolls every tier, Epic and above at half weight (`SIT_C1_HIGH_MUL`). Each stage's own patterns (`SIT_STAGE_THEME`) weigh ×2 inside their tier. `minStage` removed; Root Lure stays in the 4 stages with crown-root stones. C1-1 wave 1 still teaches Ambush. Delve Floor 10+ doubles Legend and Mythic.
- Preview card frames use tier colours drawn in code (the old cs105 frame art only has the 3 old colours).
- Test: `scripts/check-sit-deck-8383.mjs`; phase2/phase3/c1-situations tests updated. Headless probe ran all 46 cards in C1-1: 0 errors.

# Previous delivery: v8.3.82 — Story replays play like the first time

- Owner (3 Dec): replays of cleared Story stages (C1–C3) used the old survival rules from v6.0.31 — fill a kill meter, Bounty missions every 50–70s, miniboss at half, boss when full — made when missions were the main goal. Missions are side missions now, so replays use the same Continuous Combat as a first clear.
- Replay = first play: waves with Combat Situations, side missions on the map, miniboss, boss twists, Gold Wave, wave-based rewards (no more fixed 200 Sugar budget). Run Trait unchanged.
- Kept from old replays: side missions run their full version (not halved: e.g. Hunger’s Mouth 90s with Hand of the Hunger, Frozen Pantry 100s with refreeze) via `_storyReplay`; random events (Treasure Room / Sugar Shrine / Rare Elite / Merchant) every 60–90s (`REPLAY_EV_MIN/MAX`); the pre-boss story panel is skipped.
- Old meter run (`startReplayRun`) only remains behind `?combat83=0`. Delve unchanged.
- Test: `scripts/check-story-replay-8382.mjs`; `tests/c1-situations-8312` updated. Headless probe on C1-2/C1-4/C2-2 replays: 0 errors.
