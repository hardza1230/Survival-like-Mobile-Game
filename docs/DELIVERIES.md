<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.286 — Fairer Fights and Safer Rewards

- Next round after v8.3.285 (`969d9d1b`), one commit per item. The owner asked for the release on Dec 31. Way back: `969d9d1b` (v8.3.285).
- Owner picks of Dec 31: Sky Dive tires the boss only when all three dives are dodged, C1-1 gives 0.4 s of safety after a hit (`HURT_SAFE_C11`), Hunger’s Mouth pays by kills (`hmKillMul`, x0.5 to x1.5), enemy shots use their orange art, the Vault Altar clock keeps running.
- Rewards and saves: Dream Gate and Story bosses pay on the killing blow, a phone that dies mid-run pays like Quit, two tabs no longer overwrite a newer save, gift chests wait for room in the bag, Quit needs a second tap, the login calendar recovers from a wrong clock.
- Balance: Root Hollow 13 to 20 (better Gear Lv, foes and bosses with moves to beat), two boss tricks on Hard, half of the Medium Elites carry a mod, Dream Gate Elite mods and Legend chance by level, Healing Flowers can be cut, a full Hunger Meter calls the Ravenous One, C2-2 and C2-3 grow it slowly on Easy, C1-1 first pack from one side.
- Art: 12 pieces of battle art are on every stage list, boss art loads first and a late boss sheet replaces the stand-in.
- Also: Boss of the Week always fights the weekly boss, Space no longer picks cards or the revive, Ruby scrolls to the button she points at.
- `www/` must come from `scripts/build-www.mjs`.

# Previous delivery: v8.3.285 — Quit Fix for The Last Bite

- One fix, approved by the owner on Dec 31. Way back: `fa50da6b` (v8.3.284).
- Quit stage in a boss-only run (The Last Bite, Boss of the Week) called a helper that only exists inside another method, so the game stopped on the error box. `quitStage` now closes the story layer itself and opens the result.
- The same path would have paid the Sugar of that run twice (`quitStage` and `finishBossRush`); it is paid once.
- Test: `tests/sweep-fixes-83284.test.cjs`.
