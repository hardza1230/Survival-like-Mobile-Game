<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.289 — Clearer Fights

- Owner, Dec 31: 26 UX and VFX items plus the Pause stats bug. NOT live yet; ships together with v8.3.287 and v8.3.288 once the owner says so. Way back: `592cac6f` (v8.3.286).
- Bug: the Pause page left out most of what changes regen, guard and crit. Regen missed Sesame recipes, Titan, Cocoa Unique, the Support buff, heal cuts and the boss heal limit; guard missed armor. `pauseStats` now uses the fight’s own formulas; the Heroes Stats regen also counts regen %.
- Field: red means danger only (`WARN_RED`), Unique ring in the hero’s colours (`UQ_STAGE`), paler debris, white ring under the hero, white flash limited to 3 monsters per 0.1 s (`whiteFlashOk`), C3-5 boss line under the HP bar.
- Messages wait for each other, at most 5 s (`MSG_WAIT_MS`); danger warnings cut in for 0.9 s.
- Pages: level cards drop up to 190 px toward the thumb, one Sugar icon, 1 to 4 grade dots, best item bigger on the win page, buttons coloured by meaning (`BTN`: gold go, green pay or confirm, purple other, red leave), ad button no longer wobbles.
- Pace: first C1-1 run has no side missions, 12 monsters rush in after the Build pick, repeat boss farewells take 1.2 s without voice, Sniper gets a hold tip once.
- Slow phones: decorations go first, then monsters −15% / −30% (`PERF.mob`). Mid effects = half the sparks and no shot trails (`vfxMid`).
- Tests: 20 files `*-ux7`.

# Previous delivery: v8.3.288 — Real Duo Moves

- Owner, Dec 31. Ships together with v8.3.287, which was never live. Way back: `592cac6f` (v8.3.286).
- Duo: using your Unique while a Support is out now ends in one of six moves, by Support (`DUO_MOVES`, `supportDuoMove`). It starts after the DUO bands leave (1.18 s), hits every foe on screen once for 4 s of the main hero’s damage per second, bosses and minibosses half (`SUPPORT_DUO`). Before, the Support’s normal Unique played under the bands at x1.5.
- The Support stays and fights until its time is up after a Duo, and does not cast its own Unique again.
- Story bosses C1-3 to C3-5 aim ahead of the player 60% of the time (`BOSS_LEAD`), warn 0.96 / 0.80 / 0.70 s by chapter, and their rings are 25% bigger. Damage is unchanged.
- Strawberry Ricochet no longer fires 25% faster. Yuzu’s Minions deal x4 damage.
- Fix: buttons inside Gumdrops, Enchant and Heart Seed redrew the page without the bottom bar and stretched the background (`buildGate` was missing from `NAV_WRAP`). These pages now share the background of the other Upgrade tabs. Event, Garden, Expedition and Boss Rush got the same guard.
- Fix: Grandma’s Pot as a side mission froze when the final boss was announced, because `tickStage` stopped ticking side missions in `bossWarning`. The round now closes without burning and the table opens before the boss; other side missions end there with their usual partial reward.
- Cinder Maw (red Hunger’s Mouth) has x20 HP, a flat number (`HM_RED_HP`). It had C1-2 HP and the owner’s hero won it in about one second.
- Tests: `duo-moves-83288`, `boss-lead-83287`, `support-tricks-83278`, `strawberry-builds`.
