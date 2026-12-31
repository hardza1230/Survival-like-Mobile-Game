<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.285 — Quit Fix for The Last Bite

- One fix, approved by the owner on Dec 31. Way back: `fa50da6b` (v8.3.284).
- Quit stage in a boss-only run (The Last Bite, Boss of the Week) called a helper that only exists inside another method, so the game stopped on the error box. `quitStage` now closes the story layer itself and opens the result.
- The same path would have paid the Sugar of that run twice (`quitStage` and `finishBossRush`); it is paid once.
- Test: `tests/sweep-fixes-83284.test.cjs`.

# Previous delivery: v8.3.284 — Play-Test Fixes and a Smoother Game

- One release, approved by the owner on Dec 31: bugs found by play-testing v8.3.283, the smoothness work and five balance changes. Each item is its own commit, so each can be reverted alone. Previous head: `8a2770d7`.
- Runs that were lost or stuck: walking beside a wall in the first room reloaded the page (`dreamRoute` threw when the room has no paths, 14 stages); the C3-2 boss stayed invincible when Healing Flowers healed it on a phase line; the stage title covered the difficulty popup after a Ruby scene; The Last Bite (Root Hollow) took its free entry or keys and then opened another room. It now starts as soon as it is paid, a second tap does not pay again, and Back on a failed load refunds.
- Boss gimmicks: guns aim at Bomb Mushrooms (`gmkShroomTarget`), Sky Dive says to Dash, Giant Snowball cannot win in its first seconds.
- Runs: side missions stop their clock during a miniboss and between rooms (`missionClock`), the rest after a miniboss is a real rest, Vault Altar opens Take / Risk, Replay after a Root Hollow defeat goes back to the same room, revive no longer pays the same EXP twice.
- Menus: Dream reward and title screens fit 320 px phones, chests show the item, Equip Best selects the new item, the stage list scrolls, keyboard menus (`src/29-game-key-nav.js`), Ruby guide taps, card arrows, Wardrobe pictures, the login calendar needs a newer day than the last claim.
- Smoothness: cheaper Graphics arcs and `game.js` kept on the device per build. `www/` must come from `scripts/build-www.mjs`.
- Balance: Chapter 3 Story bosses grow x1.3 a stage (C3-1 −11% to C3-5 −32% HP; The Last Bite and Dream bosses keep theirs), Hunger Meter from C2-2, Heavy Dough always +30%, Bud and Lullaby Moth hit as hard as the other Dream bosses.
- Tests: `sweep-fixes-83284`, `boss-gimmicks-83283`, `pinnacle-refund`, `stage-cards-83284`, `title-logo-83284`, `dream-result-83284`, `key-nav-83284`, `login-day-83284`, `revive-exp-83284`, `perf-graphics-arcs`, `sw-game-build`.
