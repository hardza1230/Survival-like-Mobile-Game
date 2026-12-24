<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.201 — New Wardrobe sets, gear Loadouts and painted icons

Owner 24 Dec: art orders 118–120 arrived; quality of life may now be sold (never power): build Ad Skip and gear loadout slots.

- **Wardrobe +15** (order 119): Snow Cake, Ocean Soda and Luk Chup Garden, each wings 450 / pet 300 / trail 150 / dash 250 / pop 300 Thread, the same price as their type. Tabs with more pieces than fit now have ‹ › pages (`wardFit`), so no row hides under the buy bar. New dashes borrow the cream / bubble / confetti sounds.
- **Painted icons** (order 120): Unique button for Strawberry, Mint, Cocoa (+3 Builds) and Yuzu (+3 Builds) via `UNIQUE_ICONS`; the icon itself dims on cooldown (`uqAlpha`). 12 Unique gear icons and 3 Delve shrine cards.
- **Playstyle art** (order 118): 6 cards plus the plate and the sticky bomb on the field (`psProp`).
- **Loadouts:** Equipment → 🎒 Loadout after Chapter 1. 2 free slots, up to 3 more at 60 Lollipops each. Saved gear is skipped by quick salvage, merge fodder and trade-in; single salvage asks first.
- **Ad Skip** (THB 149, once): ad rewards without the ad, same daily limits. Real-money buttons stay hidden while `IAP_ENABLED=false`; GM has a test toggle.
- 49 delivered files checked by sha, ~1.0 MB packed, all lazy, emoji fallbacks kept. The white cut-out line around the Tiny Fruit Trail is cleaned in `scripts/pack-shop118-119-120.py`.

# Previous delivery: v8.3.200 — A longer Grandma’s Pot and a Crown Root on the loose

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
