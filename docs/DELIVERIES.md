<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.288 — Real Duo Moves

- Owner, Dec 31. Ships together with v8.3.287, which was never live. Way back: `592cac6f` (v8.3.286).
- Duo: using your Unique while a Support is out now ends in one of six moves, by Support (`DUO_MOVES`, `supportDuoMove`). It starts after the DUO bands leave (1.18 s), hits every foe on screen once for 4 s of the main hero’s damage per second, bosses and minibosses half (`SUPPORT_DUO`). Before, the Support’s normal Unique played under the bands at x1.5.
- The Support stays and fights until its time is up after a Duo, and does not cast its own Unique again.
- Story bosses C1-3 to C3-5 aim ahead of the player 60% of the time (`BOSS_LEAD`), warn 0.96 / 0.80 / 0.70 s by chapter, and their rings are 25% bigger. Damage is unchanged.
- Strawberry Ricochet no longer fires 25% faster. Yuzu’s Minions deal x4 damage.
- Fix: buttons inside Gumdrops, Enchant and Heart Seed redrew the page without the bottom bar and stretched the background (`buildGate` was missing from `NAV_WRAP`). These pages now share the background of the other Upgrade tabs. Event, Garden, Expedition and Boss Rush got the same guard.
- Fix: Grandma’s Pot as a side mission froze when the final boss was announced, because `tickStage` stopped ticking side missions in `bossWarning`. The round now closes without burning and the table opens before the boss; other side missions end there with their usual partial reward.
- Cinder Maw (red Hunger’s Mouth) has x20 HP, a flat number (`HM_RED_HP`). It had C1-2 HP and the owner’s hero won it in about one second.
- Tests: `duo-moves-83288`, `boss-lead-83287`, `support-tricks-83278`, `strawberry-builds`.

# Previous delivery: v8.3.287 — A Bigger Pot for Grandma

- Owner, Dec 31. Way back: `592cac6f` (v8.3.286).
- Grandma’s Pot ends a round the moment it is full (`gpFull`), in the first round and in Cook on; before, it always waited for 30 s / 20 s.
- The first round holds three times as much, in 7 levels (`GP_LV`): C1 10/25/45/65/90/110/135 kills give 8/14/20/26/32/38/44 Flavor; the full pot 25/60/100/150/200/250/300 kills give 10/18/28/36/44/52/60. Levels 1 to 3 are unchanged.
- Prices at Grandma’s table are x1.5 (`gpMenu`, Legend Box 53); things that cost 6 or less keep their price. The short C1 pot keeps its 35% discount. Cook on (25 / 60 foes, +12 / +14) and the 30 Flavor kept for next time are unchanged.
- Tests: `pot-popup-83187`, `ritual-reroll-83107`, `wisp-lanterns-83268`, `security-bugfixes-83119`.
