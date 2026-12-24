<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.203 — Tougher Elites and Sticky Mochi

Owner 24 Dec: Elites and special foes die too fast · merging mochi foes as a random event (approved numbers).

- **Why Elites felt weak:** miniboss HP grows ×159 from C1-1 to C3-5, Elite HP only ×45, so an Elite fell from 17% to 5% of a miniboss.
- **Elite HP (Story):** C1-1 unchanged · C1-2 to C1-5 ×1.3 · Chapter 2 ×2 · Chapter 3 ×2.5 (`ELITE_TOUGH`), plus +2% per level in the stage like bosses (`eliteTough`). Delve is unchanged.
- **Special foes** get the same multiplier (`foeTough`): Golden Mochi, Golem, Fog Wraith, Splitter, Shield Bearer, Shield Carrier, Mine Layer, Giant, Wisp Raider. Golden Thief, Grandma’s Golem, Commander and Juggernaut are Elite bodies and get it there.
- Foes with their own big multiplier (Rare Elite, Feast, Mimic, Warlord, Hand Lord, Gauntlet) are not stacked: `eliteBig` keeps the old value or 1.25× a normal Elite, whichever is higher.
- **Bug fixed:** Juicy Foes, run traits and relics that raise foe HP had no effect on Elites (`eliteStageMul`).
- **Sticky Mochi event:** 15% per wave from C1-3, once per stage, 25 s (`SM_*`, `stickyTick`). Nearby normal foes merge: up to 12 per blob, 3 blobs, HP = what is left ×1.3, slower but hits harder. Pop = EXP ×1.5, and every foe inside counts for KOs and Sugar. A full ×12 blob drops one Gear box per event. Merging waits during missions, Seed Rift and Crown Root. Mission and special foes never merge.
- GM Tools: “Sticky Mochi in every stage”. No new art or sound files.
- Test: `tests/sticky-elite-83203.test.cjs`.

# Previous delivery: v8.3.202 — Battle speed, bigger bag, saved outfits and wings that fit

- **Speed button:** Story stages that were cleared before the run show the speed button: ×1 / ×1.5 free, ×2 with a permanent 120 🍭 purchase (`SPEED2_PRICE`, `Save.data.speed2`). Hidden on a first clear, tutorial, Delve, Hunger Rift, Red Mouth and Boss Rush (`speedRunOk`, `speedSteps`, `speedNext` in src/00). GM keeps ×1–×4. `setGameSpeed` now accepts half steps.
- **Gear bag:** +50 slots for 60 🍭, twice (100 → 200) · `Save.gearBagBuy`, `BAG_*`.
- **Outfits:** Wardrobe → 👗 Outfits saves worn items, dyes and the current hero's skin; 1 slot free, 40 🍭 per extra slot, 5 max (`Cos.set*`, `OSET_*`). Shares the popup with Loadouts (`slotPopup`).
- **Shop:** ×2 Speed and Gear Bag cards under Ad Skip, two taps to buy. All 🍭 purchases stay hidden while `IAP_ENABLED=false`.
- **Wings and pets fit each hero:** `COS_FIT` (src/08) holds size and position per hero for Lobby, Wardrobe and stage. Wings are about 40–80% bigger, no longer jump when a pose changes size, and sit behind the Lobby buttons.
- **Fixed:** wings were drawn in front of the hero at the stage start (depth 0 was read as "no depth").
- **Art order 121:** plain normal outfit for Strawberry (12 files), with prompt.
