# Game source (v8.3.162 · layout unchanged since v8.3.11)

`game.js` is **generated**: `scripts/build-game.mjs` joins `src/NN-*.js` in file-name order, byte for byte. The files stay plain classic-script code with shared globals, and the order matters.

**Edit the files here, never `game.js`.** Then:

```bash
npm run build:game
```

- `npm run check`, `bash scripts/ci-checks.sh` and the deploy-push hook fail if `game.js` ≠ `src/`.
- `build:game` refuses to overwrite a `game.js` that was edited directly. Move that edit into `src/`, or use `--force` to discard it.
- `game.js` stays committed, so tests, `build-www`, pack scripts and asset scans keep reading one file.
- `scripts/bump-version.mjs` edits `GAME_VERSION` (00) and `CHANGELOG` (01), then rebuilds.

Files 20–29 are **slices of one `class Game extends Phaser.Scene { … }`**. File 20 opens the class and file 29 closes it, so those files are not valid JS on their own. Keep a new `Game` method in the file of its system. To move a method between files, cut and paste the whole method; class method order does not matter.

| File | What is inside |
|---|---|
| 00-config | header, HUD rows, COLORS/BALANCE, run traits, `GAME_VERSION`, C1 wave plan / combat director constants, tuning tables (`HERO_BASIC_DMG`, `GREED_CARDS`, `OATH_CARDS`, `BOSS_BOMB`, `FIELD_ITEMS`) |
| 01-changelog | `CHANGELOG` (player-facing News) |
| 02-audio | `Sfx` (SFX/BGM playback) |
| 03-assets-images | `ASSET_IMAGES` |
| 04-assets-sheets-fx | `ASSET_SHEETS`, `ASSET_FX`, enemy action animations |
| 05-assets-audio-loading | `ASSET_AUDIO`, voice catalogs, loaders, `artClass`/lazy-loading rules |
| 06-boot-scenes | `Boot` and `Opening` scenes |
| 07-heroes-cards-talents | skills, heroes, Build Paths, cards, talents, ranks, Expedition helpers |
| 08-economy-gear-shop | Flavor Recipes, IAP/Cosmetics, hub groups, Gear/affixes, ads, store, daily/login |
| 09-save-stats-cloud-gm | `Save`, `Stats`, `Cloud` (GM mode removed v8.3.246, `gmRetire` restores an old test save) |
| 29-game-gimmicks-boss | Story boss gimmicks C1-3 to C3-5 (`bossGimmick`, `BOSS_GMK`, `GMK`) (v8.3.283) |
| 29-game-key-nav | Menus by keyboard: arrows/WASD move, Enter/Space press, Esc back (`keyNav`) (v8.3.284) |
| 31-qa-mode | `?qa=1` test mode: skips the title, mirrors canvas buttons as HTML buttons, `window.qa` (state/list/press/tap) · no cheats |
| 10-stages-bosses-story | `STAGES`, props, `BOSS_KITS`, Ruby tips, story reactions, motion comics |
| 11-wave-objectives | `WAVE_OBJECTIVES` (missions) |
| 12-dream | Dream Gate numbers, dream list, dream cards, route geometry, `dreamData` (v8.3.246) |
| 13-story-map | Story stage maps: rooms, tunnels, gates, `smapBuild`/`smapShape` (v8.3.255) |
| 20-game-core-hud | `class Game` start: constructor, create, camera, HUD, bars |
| 21-game-menu-hub | lobby/menu navigation, hub, archive, tutorial, rank screens |
| 22-game-menu-heroes-expedition-forge | heroes, Expedition, Gear/Forge, shop screens |
| 23-game-run-waves | run start, stage loading, waves, continuous combat HUD, card deal |
| 24-game-missions | mission logic (Escort, Frozen Pantry, Hunger Crack, …), C1 combat director |
| 25-game-story-clear | boss intros, story voice, stage clear and rewards |
| 26-game-cards-attacks | level-up cards (incl. Greed cards / Cursed Oath), hero basic attacks, Yuzu crew |
| 27-game-hero-skills | hero uniques/skills (Yuzu, Cocoa, Taro, Sesame, …) |
| 28-game-combat-enemies | damage, kills, enemy behaviour, loot / field items, mini-boss wheel |
| 29-game-bosses-vfx-update | boss AI, VFX helpers, `update()`, end of `class Game` |
| 29-game-dream-bosses | v8.3.280 rules and bosses of the three new nightmares, boss material forge and picker |
| 29-game-dream | Dream Gate page and run; methods added to `Game.prototype` after the class closes, so this file is valid JS on its own |
| 29-game-feel | Hit feel: foes knocked flying, explosions, short boss/Unique scenes, wave-end pops, vibration (`FEEL` numbers, `Game.prototype`) |
| 29-game-story-tricks | Chapter 2–3 map tricks (bounce caps, glow caps, bees, season houses, torches, scarecrows, linked holes, glass shields, keys, light seeds) and hidden ambushes (`Game.prototype`, valid JS on its own) |
| 29-game-monster-cards | Monster cards: effects in the run, drops and the Upgrade → Cards page (`MCARD_FX`, `Game.prototype`; card list and wallet are in 11) (v8.3.292) |
| 29-game-support-tricks | Support signature tricks and Duo Unique (`SUPPORT_TRICK` numbers, `Game.prototype`) |
| 29-game-town | Mochi Garden farm town: crops, kitchen, guests, helpers, unlocks per Story stage (`TOWN_*`, `townTick`, `Game.prototype`) (v8.3.294) |
| 29-game-kitchen-monster | Patchwork Monster: parts, assembled figure, moves and family effects, shared by the stage oven and the mission (`Game.prototype`) |
| 29-game-story-map | Story maps in the run: doors, walls, spawn points, arrow, side rooms (`Game.prototype`, valid JS on its own) |
| 30-bootstrap | canvas sizing, Phaser config, `new Phaser.Game` |
