<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.202 — Battle speed, bigger bag, saved outfits and wings that fit

- **Speed button:** Story stages that were cleared before the run show the speed button: ×1 / ×1.5 free, ×2 with a permanent 120 🍭 purchase (`SPEED2_PRICE`, `Save.data.speed2`). Hidden on a first clear, tutorial, Delve, Hunger Rift, Red Mouth and Boss Rush (`speedRunOk`, `speedSteps`, `speedNext` in src/00). GM keeps ×1–×4. `setGameSpeed` now accepts half steps.
- **Gear bag:** +50 slots for 60 🍭, twice (100 → 200) · `Save.gearBagBuy`, `BAG_*`.
- **Outfits:** Wardrobe → 👗 Outfits saves worn items, dyes and the current hero's skin; 1 slot free, 40 🍭 per extra slot, 5 max (`Cos.set*`, `OSET_*`). Shares the popup with Loadouts (`slotPopup`).
- **Shop:** ×2 Speed and Gear Bag cards under Ad Skip, two taps to buy. All 🍭 purchases stay hidden while `IAP_ENABLED=false`.
- **Wings and pets fit each hero:** `COS_FIT` (src/08) holds size and position per hero for Lobby, Wardrobe and stage. Wings are about 40–80% bigger, no longer jump when a pose changes size, and sit behind the Lobby buttons.
- **Fixed:** wings were drawn in front of the hero at the stage start (depth 0 was read as "no depth").
- **Art order 121:** plain normal outfit for Strawberry (12 files), with prompt.

# Previous delivery: v8.3.201 — New Wardrobe sets, gear Loadouts and painted icons

Owner 24 Dec: art orders 118–120 arrived; quality of life may now be sold (never power): build Ad Skip and gear loadout slots.

- **Wardrobe +15** (order 119): Snow Cake, Ocean Soda and Luk Chup Garden, each wings 450 / pet 300 / trail 150 / dash 250 / pop 300 Thread, the same price as their type. Tabs with more pieces than fit now have ‹ › pages (`wardFit`), so no row hides under the buy bar. New dashes borrow the cream / bubble / confetti sounds.
- **Painted icons** (order 120): Unique button for Strawberry, Mint, Cocoa (+3 Builds) and Yuzu (+3 Builds) via `UNIQUE_ICONS`; the icon itself dims on cooldown (`uqAlpha`). 12 Unique gear icons and 3 Delve shrine cards.
- **Playstyle art** (order 118): 6 cards plus the plate and the sticky bomb on the field (`psProp`).
- **Loadouts:** Equipment → 🎒 Loadout after Chapter 1. 2 free slots, up to 3 more at 60 Lollipops each. Saved gear is skipped by quick salvage, merge fodder and trade-in; single salvage asks first.
- **Ad Skip** (THB 149, once): ad rewards without the ad, same daily limits. Real-money buttons stay hidden while `IAP_ENABLED=false`; GM has a test toggle.
- 49 delivered files checked by sha, ~1.0 MB packed, all lazy, emoji fallbacks kept. The white cut-out line around the Tiny Fruit Trail is cleaned in `scripts/pack-shop118-119-120.py`.
