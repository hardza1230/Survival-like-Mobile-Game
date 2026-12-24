<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.200 — A longer Grandma’s Pot and a Crown Root on the loose

Owner: make Lure the Crown Root an environment event like the sucking hole (Seed Rift), and Grandma’s Pot ends far too fast (4.4 / 7.6 / 8.4 s on real phones). Numbers picked by the owner 24 Dec.

- **Crown Root = random stage event** (`crownRootEventTick`, `CR_EVENT_*`): Chapter 2+ 15% per wave, C2-5 35%, never together with a Seed Rift. 1.5 s rumble, then the root hunts the hero for 20 s: burrow, .9 s crack, strike. It hurts the hero (10 + stage×1.6) and crushes monsters within 120 px (Sugar per kill, Perfect dodge +3). No goal, no wave change.
- **Removed:** the mission (`MISSION_CUT`, `MISSION_HOME`, Delve), 3 anchor stones, root split, stuck crown head, and the Root Lure situation card (46 → 45). Atlas stars and Focus slots spent on them come back. C2-5 now draws from the shared mission pool like C2-3.
- **Root Pact relic** follows the event: +20% damage while a root hunts, roots 25% faster, +1 Recipe Ink per root outlasted.
- **Grandma’s Pot is timed:** round 1 always lasts 30 s (`GP_SEC`), kills raise the pot level (`GP_LV`: C1 10/25/45 → 8/14/20 Flavor, full 25/60/100 → 10/18/28), then Serve or cook on 20 s (`GP_COOK`: C1 25 kills +12, full 60 kills +14, × Salty 1.3 / Spicy 1.5, too few = −30%). Max 2 rounds in C1, 3 later.
- **Bugs:** a level-up on the same frame could skip the Serve / Salty / Spicy popup; a Seed Rift could stay on screen when the miniboss arrived.
- Four unused Crown Root sheets (~0.3 MB) no longer ship; the event loads 3 small sheets in Chapter 2+.
- **Pre-stage cards, 3 per row** (`missionDealLayout`, owner 24 Dec): 104×128 px on a 360 px phone (was 49×69, six in one row), names 13 px (`DEAL_NAME_PX`) and shrunk to fit by `dealNameFit` (min 9). Short screens scale the whole set. Order, timing, sounds and rewards unchanged. Test: `tests/deal-grid-83200.test.cjs`.
- The Grandma’s Pot loading tip described the old ring; it now matches the pot that follows you.
- Checked in a real browser run: C1-3, C2-3, C2-5, C3-1, no errors. Tests: `tests/crown-root-8281.test.cjs`, `tests/pot-popup-83187.test.cjs`.

# Previous delivery: v8.3.199 — Smoother fights and a Frozen Pantry fix

Owner: check performance again and hunt for bugs. Real runs on the owner's OPPO (8.3.192) showed 52–313 low-FPS seconds per Chapter 2 stage.

- **HUD text:** Phaser redraws a text and uploads it to the GPU on every `setColor` / `setMaxLines` / `setWordWrapWidth` call, even with the same value, and the HUD calls them every frame. `textStyleSkipSame` (src/30) skips same-value calls for every text in the game.
- **Reduced-motion check:** `hubMotionAllowed` built a new media query per monster per frame; it now keeps one.
- **Off-screen drawing:** EXP orbs with their shadows (up to ~840 pieces late in a stage) and floor decor (~210 pieces in C2-4) are hidden while outside the camera (`orbCull`, `tickDecor`). Pickup range, magnets and EXP values unchanged.
- **Measured (headless, game update per frame):** C1-2 1.02 → 0.54 ms, C2-4 0.86 → 0.56 ms, C1-4 0.74 → 0.51 ms. Phone FPS still needs the owner's check.
- **Bug, Frozen Pantry:** as a side mission (always the case in Story) the “TIME STANDS STILL” timer ran outside the mission context and broke the frame, so the dome never appeared and foes never stopped. Fixed; reproduced on the old build and checked on the new one.
- **QA bots:** they could not answer the Jewel slot popup, nor the curse popup on tall screens, so most Chapter 2+ night runs stopped half way as “stuck cinematic”. Both handled.
- Horde Rush (200 weak foes, owner design) is the source of 130–260 foes on screen; not changed.
- Test: `tests/perf-83199.test.cjs`.
