<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.284 — Play-Test Fixes and a Smoother Game

- One release, approved by the owner on Dec 31: bugs found by play-testing v8.3.283, the smoothness work and five balance changes. Each item is its own commit, so each can be reverted alone. Previous head: `8a2770d7`.
- Runs that were lost or stuck: walking beside a wall in the first room reloaded the page (`dreamRoute` threw when the room has no paths, 14 stages); the C3-2 boss stayed invincible when Healing Flowers healed it on a phase line; the stage title covered the difficulty popup after a Ruby scene; The Last Bite (Root Hollow) took its free entry or keys and then opened another room. It now starts as soon as it is paid, a second tap does not pay again, and Back on a failed load refunds.
- Boss gimmicks: guns aim at Bomb Mushrooms (`gmkShroomTarget`), Sky Dive says to Dash, Giant Snowball cannot win in its first seconds.
- Runs: side missions stop their clock during a miniboss and between rooms (`missionClock`), the rest after a miniboss is a real rest, Vault Altar opens Take / Risk, Replay after a Root Hollow defeat goes back to the same room, revive no longer pays the same EXP twice.
- Menus: Dream reward and title screens fit 320 px phones, chests show the item, Equip Best selects the new item, the stage list scrolls, keyboard menus (`src/29-game-key-nav.js`), Ruby guide taps, card arrows, Wardrobe pictures, the login calendar needs a newer day than the last claim.
- Smoothness: cheaper Graphics arcs and `game.js` kept on the device per build. `www/` must come from `scripts/build-www.mjs`.
- Balance: Chapter 3 Story bosses grow x1.3 a stage (C3-1 −11% to C3-5 −32% HP; The Last Bite and Dream bosses keep theirs), Hunger Meter from C2-2, Heavy Dough always +30%, Bud and Lullaby Moth hit as hard as the other Dream bosses.
- Tests: `sweep-fixes-83284`, `boss-gimmicks-83283`, `pinnacle-refund`, `stage-cards-83284`, `title-logo-83284`, `dream-result-83284`, `key-nav-83284`, `login-day-83284`, `revive-exp-83284`, `perf-graphics-arcs`, `sw-game-build`.

# Previous delivery: v8.3.283 — Bosses Learn New Tricks

- Owner approved the 13-gimmick list and "all in one release". New `src/29-game-gimmicks-boss.js` (`bossGimmick`, called first in `bossThink`): one gimmick per big Story boss from C1-3 to C3-4, C3-5 borrows two per phase. Every difficulty. Not in Dream Gate, Root Hollow, Rift or minibosses.
- Timing: first at 8 s, then every 15 s (up to 4 s later if the boss is still far away); the boss stops every other move. Solved = tired 2 s and +25% damage (`queenTired`); failed = one heavy hit. A hint shows the first time in a fight.
- Old moves of big Story bosses: speed ×1.2 / ×1.3 / ×1.4 and minimum hit 7/14%, 8/16%, 10/20% for C1-3 to C1-5 / Chapter 2 / Chapter 3. C1-1 and C1-2 unchanged. Boss HP unchanged.
- Small numbers picked by AI (sizes, warning times, flower heal 0.3% per second each) are in `GMK` and `BOSS_GMK`.
- A foe touching you just before no longer protects you from a gimmick hit (Dash still does).
- C2-5 and C3-5 load the four Chapter 2 boss sheets when the boss appears (about 19 MB of texture memory).
- Hard: boss and miniboss HP stay at ×4.48 of Easy (2.8 × 1.6, owner). Recommended power on Hard ×2 → ×2.5 and the difficulty popup now says bosses ×4.5. No cap on Story boss HP per level (owner).
- Test: `tests/boss-gimmicks-83283.test.cjs`.
