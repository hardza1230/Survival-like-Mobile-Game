<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.181 — Mutation and Evolution cards

- **Owner choice A:** the Mutation recipe book and the Evolution anvil are gone. Both picks now use the themed level-up cards (purple Mutation frame, gold Evolution frame, painted icon, ribbon). Titles: `🧬 MUTATION · pick one · tap twice` / `✨ EVOLUTION · tap twice to evolve`.
- **Full text:** these cards show the whole description (no headline cut mid-sentence, no repeated line, no `Lv 1/1`); the text shrinks to fit a taller card (150 → 190). Fusion partners sit on their own line.
- Removed: `drawRecipeBook`, `drawEvoForge` and 3 pictures (`book80_spread`, `book80_page_glow`, `forge80_anvil`) from the game and from stage loading. Sources stay in `assets/incoming/special_picks80/`.
- **Sound confirmed:** the owner confirmed the ringing sound was Hunter’s Mark, already silent since v8.3.180.
- Unchanged: Mutation / Evolution effects, unlock levels, tap-twice confirm, Relic vault, Build Path cards.
- Code: `src/25` `openLevelUp` / `drawReadableChoiceCard`, `src/26`, `src/03`, `src/04`, `src/20`. Test: `special-picks`, `special-picks80-art`, `card-tutorial-layout`.

# Previous delivery: v8.3.180 — Monster shadows and quieter gear marks

- **Shadows:** monsters drawn by an overlay picture (Juggernaut, Commander, Shield Bearer, Mine Layer, Golden Thief, Fog Wraith, Golem, Hunger Hand foes, hunters…) hide their base sprite, so `drawFoeShadows` skipped them. It now measures the overlay. All foe shadows sit at the feet (.40 → .44 of height), are a little wider (.72 → .80) and darker (.62 → .80 centre), so they are no longer hidden behind the body.
- **Ringing sound:** the gear Mod Hunter’s Mark moves to every new target hit, and each move played `sfx_st_mark` (loud, high bell). Gear marks are now silent; the icon and ring stay. Cocoa’s Titan mark and all other statuses still ring.
- Unchanged: damage, hitboxes, rewards, mark effect, art files, app size.
- Code: `src/29` `drawFoeShadows`, `src/27` `tickStatusArt`. Test: `foe-shadow`, `status62-art`. Owner to confirm on the phone that the sound is the right one.
