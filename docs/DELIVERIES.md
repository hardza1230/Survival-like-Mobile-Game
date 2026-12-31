<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.290 — One Card at a Time

- Owner, Dec 31: nobody could read seven cards at once. NOT live yet. Way back: `59998d29` (v8.3.289).
- Story stages no longer deal every card at the start. Each room opens its own Combat Situation card when the hero steps in (`sitCardQueue`, `sitCardTick`, `sitCardShow`): it flips face up with its one-line tip, stays 3 s of play time (`SIT_CARD_MS`) and the fight does not stop. Its picture loads during the walk and is freed afterwards. Normal banners wait for the card; danger warnings dim it. Rooms without a card (miniboss, boss) keep their own intro. Delve is unchanged.
- Side missions: three face-down cards float out, the player flips one and then chooses Start or Skip (`sideDeal`, `sideOffer`). Skip does nothing; the next side mission of the stage deals three new cards. The three are different missions already met. C1-2 knows only two, so one repeats; C1-1 knows one, so it keeps the plain popup. How many side missions a stage has, their waves, odds and rewards are unchanged; the Patchwork Monster still asks by itself.
- `sidePool` is split out of `c1SideDeck`.
- Tests: `room-cards-ux7`, `c1-situations-8312`, `card-gacha-83155`, `ecrs-round4-8377`.

# Previous delivery: v8.3.289 — Clearer Fights

- Owner, Dec 31: 26 UX and VFX items plus the Pause stats bug. Live Dec 31 together with v8.3.287 and v8.3.288. Way back: `592cac6f` (v8.3.286).
- Bug: the Pause page left out most of what changes regen, guard and crit. Regen missed Sesame recipes, Titan, Cocoa Unique, the Support buff, heal cuts and the boss heal limit; guard missed armor. `pauseStats` now uses the fight’s own formulas; the Heroes Stats regen also counts regen %.
- Field: red means danger only (`WARN_RED`), Unique ring in the hero’s colours (`UQ_STAGE`), paler debris, white ring under the hero, white flash limited to 3 monsters per 0.1 s (`whiteFlashOk`), C3-5 boss line under the HP bar.
- Messages wait for each other, at most 5 s (`MSG_WAIT_MS`); danger warnings cut in for 0.9 s.
- Pages: level cards drop up to 190 px toward the thumb, one Sugar icon, 1 to 4 grade dots, best item bigger on the win page, buttons coloured by meaning (`BTN`: gold go, green pay or confirm, purple other, red leave), ad button no longer wobbles.
- Pace: first C1-1 run has no side missions, 12 monsters rush in after the Build pick, repeat boss farewells take 1.2 s without voice, Sniper gets a hold tip once.
- Slow phones: decorations go first, then monsters −15% / −30% (`PERF.mob`). Mid effects = half the sparks and no shot trails (`vfxMid`).
- Tests: 20 files `*-ux7`.
