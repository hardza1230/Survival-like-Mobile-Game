<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.182 — One more stage

- **Owner picked pack 1** of the "one more run" ideas; numbers as approved.
- **Next Stage button:** after a Story win the main button is `Next Stage · C1-x ›`; `Lobby` is the second button and the ×2 Sugar ad stays. Shown only when the next stage is open. After C1-1 to C1-3, while Lobby lessons (gear, Support) are still waiting, the old `Back to Lobby` button stays so no lesson is lost.
- **Defeat line:** `So close! Boss had 12% HP left`, `You reached the boss!` or `Reached Wave 4 of 5`.
- **Golden Mochi:** no level-up for 30 s in a wave or miniboss fight → one gold mob with normal monster HP appears near the player. Popping it gives exactly one level of EXP. Max 3 per Story stage, one at a time, never during the boss.
- **Unique crowd refund:** a Unique that hits 10 or more different foes within 3 s gives back 25% of its cooldown, once per cast. Phantom Rush’s 40% cap and Cocoa’s minimum gap still apply; Mint Gale counts foes pushed by the gust.
- **Cards count down:** Basic cards show `2 more → 🧬 Mutation`, `1 more → ✨ Evolution` or `is next!` when the pick gets close.
- **Bug fixed:** late menu art no longer wipes the difficulty popup.
- Unchanged: hero damage, boss HP, EXP curve, card rates, rewards, app size.
- Code: `src/25` `showStageSummary` / `summaryNextStage`, `src/28` `deathNear`, `src/21` `tickGoldMochi`, `src/20` `uqCrowdHit`, `src/26` `cardNextTier`, constants in `src/00`. Test: `one-more-run182`.

# Previous delivery: v8.3.181 — Mutation and Evolution cards

- **Owner choice A:** the Mutation recipe book and the Evolution anvil are gone. Both picks now use the themed level-up cards (purple Mutation frame, gold Evolution frame, painted icon, ribbon). Titles: `🧬 MUTATION · pick one · tap twice` / `✨ EVOLUTION · tap twice to evolve`.
- **Full text:** these cards show the whole description (no headline cut mid-sentence, no repeated line, no `Lv 1/1`); the text shrinks to fit a taller card (150 → 190). Fusion partners sit on their own line.
- Removed: `drawRecipeBook`, `drawEvoForge` and 3 pictures (`book80_spread`, `book80_page_glow`, `forge80_anvil`) from the game and from stage loading. Sources stay in `assets/incoming/special_picks80/`.
- **Sound confirmed:** the owner confirmed the ringing sound was Hunter’s Mark, already silent since v8.3.180.
- Unchanged: Mutation / Evolution effects, unlock levels, tap-twice confirm, Relic vault, Build Path cards.
- Code: `src/25` `openLevelUp` / `drawReadableChoiceCard`, `src/26`, `src/03`, `src/04`, `src/20`. Test: `special-picks`, `special-picks80-art`, `card-tutorial-layout`.
