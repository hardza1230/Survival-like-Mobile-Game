<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.183 — Cleaner menus

- **Layout bugs only** (every menu page checked at 360×740 and the Codex, Heroes and News pages at 320×568).
- **Codex:** the Recipe Book tabs covered the Recipes / Bestiary / Story tabs, and Bestiary text ran over them and off the screen. All three pages now start below the tabs.
- **Story:** long titles wrap inside their card; the `Story so far` line is visible again.
- **News:** long titles stop before the date. **Page titles** stop before the Sugar chip.
- **Heroes:** the Difficulty line is no longer cut by the panel. **Rank Rewards:** full reward names, short hint line. **Garden:** the estimate no longer touches the hour buttons.
- **Reward Inbox and Settings:** readable text over the background; setting hints fit without `…`.
- Unchanged: page structure, buttons, prices, rewards, gameplay.
- Code: `src/21`, `src/22`, `src/23`. Test: `menu-overlap-83183`.

# Previous delivery: v8.3.182 — One more stage

- **Owner picked pack 1** of the "one more run" ideas; numbers as approved.
- **Next Stage button:** after a Story win the main button is `Next Stage · C1-x ›`; `Lobby` is the second button and the ×2 Sugar ad stays. Shown only when the next stage is open. After C1-1 to C1-3, while Lobby lessons (gear, Support) are still waiting, the old `Back to Lobby` button stays so no lesson is lost.
- **Defeat line:** `So close! Boss had 12% HP left`, `You reached the boss!` or `Reached Wave 4 of 5`.
- **Golden Mochi:** no level-up for 30 s in a wave or miniboss fight → one gold mob with normal monster HP appears near the player. Popping it gives exactly one level of EXP. Max 3 per Story stage, one at a time, never during the boss.
- **Unique crowd refund:** a Unique that hits 10 or more different foes within 3 s gives back 25% of its cooldown, once per cast. Phantom Rush’s 40% cap and Cocoa’s minimum gap still apply; Mint Gale counts foes pushed by the gust.
- **Cards count down:** Basic cards show `2 more → 🧬 Mutation`, `1 more → ✨ Evolution` or `is next!` when the pick gets close.
- **Bug fixed:** late menu art no longer wipes the difficulty popup.
- Unchanged: hero damage, boss HP, EXP curve, card rates, rewards, app size.
- Code: `src/25` `showStageSummary` / `summaryNextStage`, `src/28` `deathNear`, `src/21` `tickGoldMochi`, `src/20` `uqCrowdHit`, `src/26` `cardNextTier`, constants in `src/00`. Test: `one-more-run182`.
