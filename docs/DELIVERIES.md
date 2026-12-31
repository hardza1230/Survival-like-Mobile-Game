<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.287 — A Bigger Pot for Grandma

- Owner, Dec 31. Way back: `592cac6f` (v8.3.286).
- Grandma’s Pot ends a round the moment it is full (`gpFull`), in the first round and in Cook on; before, it always waited for 30 s / 20 s.
- The first round holds three times as much, in 7 levels (`GP_LV`): C1 10/25/45/65/90/110/135 kills give 8/14/20/26/32/38/44 Flavor; the full pot 25/60/100/150/200/250/300 kills give 10/18/28/36/44/52/60. Levels 1 to 3 are unchanged.
- Prices at Grandma’s table are x1.5 (`gpMenu`, Legend Box 53); things that cost 6 or less keep their price. The short C1 pot keeps its 35% discount. Cook on (25 / 60 foes, +12 / +14) and the 30 Flavor kept for next time are unchanged.
- Tests: `pot-popup-83187`, `ritual-reroll-83107`, `wisp-lanterns-83268`, `security-bugfixes-83119`.

# Previous delivery: v8.3.286 — Fairer Fights and Safer Rewards

- Next round after v8.3.285 (`969d9d1b`), one commit per item. The owner asked for the release on Dec 31. Way back: `969d9d1b` (v8.3.285).
- Owner picks of Dec 31: Sky Dive tires the boss only when all three dives are dodged, C1-1 gives 0.4 s of safety after a hit (`HURT_SAFE_C11`), Hunger’s Mouth pays by kills (`hmKillMul`, x0.5 to x1.5), enemy shots use their orange art, the Vault Altar clock keeps running.
- Rewards and saves: Dream Gate and Story bosses pay on the killing blow, a phone that dies mid-run pays like Quit, two tabs no longer overwrite a newer save, gift chests wait for room in the bag, Quit needs a second tap, the login calendar recovers from a wrong clock.
- Balance: Root Hollow 13 to 20 (better Gear Lv, foes and bosses with moves to beat), two boss tricks on Hard, half of the Medium Elites carry a mod, Dream Gate Elite mods and Legend chance by level, Healing Flowers can be cut, a full Hunger Meter calls the Ravenous One, C2-2 and C2-3 grow it slowly on Easy, C1-1 first pack from one side.
- Art: 12 pieces of battle art are on every stage list, boss art loads first and a late boss sheet replaces the stand-in.
- Also: Boss of the Week always fights the weekly boss, Space no longer picks cards or the revive, Ruby scrolls to the button she points at.
- `www/` must come from `scripts/build-www.mjs`.
