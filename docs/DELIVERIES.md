<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.204 — Strawberry Everyday Outfit (trial)

Order 121 art wired as a GM-only trial. Normal players see no change.

- **Art:** 14 files checked (sha, bytes, frame grid; feet match the old sheets on every frame) and packed to `assets/art/skins121/momo/` (`scripts/pack-plain121.py`, 0.6 MB with masks), menu/stage-lazy.
- **Outfit:** `SKINS` row `momo_plain` with `gm:1`. `Cos.skins()` lists it and `skinOwns` allows it only while GM is on; it cannot be bought. GM off = the normal outfit again.
- **Beret and glasses:** one picture each. `COS_ANCHOR` holds the head centre, tilt and size for all 76 frames (KO hides them); `plainTick` places them before each render, `plainLobby` in the Lobby and Wardrobe.
- **Shirt and shorts colours:** masks per sheet, tinted once with the free dye colours (`plainDye`).
- `lobbyFace` gives the new standing pose its own face and foot point. Skins page fits a third row.
- GM Tools: beret, glasses, shirt colour, shorts colour.
- Not done: no sale, default outfit unchanged, other five heroes not ordered.
- Test: `tests/plain-outfit-83204.test.cjs`.

# Previous delivery: v8.3.203 — Tougher Elites and Sticky Mochi

Owner 24 Dec: Elites and special foes die too fast · merging mochi foes as a random event (approved numbers).

- **Why Elites felt weak:** miniboss HP grows ×159 from C1-1 to C3-5, Elite HP only ×45, so an Elite fell from 17% to 5% of a miniboss.
- **Elite HP (Story):** C1-1 unchanged · C1-2 to C1-5 ×1.3 · Chapter 2 ×2 · Chapter 3 ×2.5 (`ELITE_TOUGH`), plus +2% per level in the stage like bosses (`eliteTough`). Delve is unchanged.
- **Special foes** get the same multiplier (`foeTough`): Golden Mochi, Golem, Fog Wraith, Splitter, Shield Bearer, Shield Carrier, Mine Layer, Giant, Wisp Raider. Golden Thief, Grandma’s Golem, Commander and Juggernaut are Elite bodies and get it there.
- Foes with their own big multiplier (Rare Elite, Feast, Mimic, Warlord, Hand Lord, Gauntlet) are not stacked: `eliteBig` keeps the old value or 1.25× a normal Elite, whichever is higher.
- **Bug fixed:** Juicy Foes, run traits and relics that raise foe HP had no effect on Elites (`eliteStageMul`).
- **Sticky Mochi event:** 15% per wave from C1-3, once per stage, 25 s (`SM_*`, `stickyTick`). Nearby normal foes merge: up to 12 per blob, 3 blobs, HP = what is left ×1.3, slower but hits harder. Pop = EXP ×1.5, and every foe inside counts for KOs and Sugar. A full ×12 blob drops one Gear box per event. Merging waits during missions, Seed Rift and Crown Root. Mission and special foes never merge.
- GM Tools: “Sticky Mochi in every stage”. No new art or sound files.
- Test: `tests/sticky-elite-83203.test.cjs`.
