<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.205 — Everyday Outfit for Everyone

Owner 24 Dec: open the Everyday outfit to all players, free and as the default. Beret and glasses stay closed (GM only). GM Tools stay for testing.

- **Default:** `SKINS` row `momo_plain` has `free:1,def:1`; `Cos.skinSel(hero)` returns the worn row or the default, `Cos.skin` returns null for base art. Players with a bought Strawberry skin keep it.
- **Battle Outfit:** new row `momo_battle` (`base:1`) = the old look, free in Wardrobe > Skins.
- **Colours:** Shirt and Shorts buttons in Wardrobe while wearing Everyday (`Cos.tee`, free), saved with Outfits. `plainDye` repaints from the raw sheet when a colour changes.
- **First hero pick:** always uses the main banners so the six cards match; the subtitle now fits the screen.
- Patrol shows the worn outfit. Story comics, covers and banners still show the Battle Outfit.
- Browser check: new-player tutorial, Lobby, Wardrobe, Heroes and a stage with default, dyed and Battle outfits; no page errors.
- Tests: `tests/plain-outfit-83204.test.cjs` (default, free costume, colours, GM-only gear).

# Previous delivery: v8.3.204 — Strawberry Everyday Outfit (trial)

Order 121 art wired as a GM-only trial. Normal players see no change.

- **Art:** 14 files checked (sha, bytes, frame grid; feet match the old sheets on every frame) and packed to `assets/art/skins121/momo/` (`scripts/pack-plain121.py`, 0.6 MB with masks), menu/stage-lazy.
- **Outfit:** `SKINS` row `momo_plain` with `gm:1`. `Cos.skins()` lists it and `skinOwns` allows it only while GM is on; it cannot be bought. GM off = the normal outfit again.
- **Beret and glasses:** one picture each. `COS_ANCHOR` holds the head centre, tilt and size for all 76 frames (KO hides them); `plainTick` places them before each render, `plainLobby` in the Lobby and Wardrobe.
- **Shirt and shorts colours:** masks per sheet, tinted once with the free dye colours (`plainDye`).
- `lobbyFace` gives the new standing pose its own face and foot point. Skins page fits a third row.
- GM Tools: beret, glasses, shirt colour, shorts colour.
- Not done: no sale, default outfit unchanged, other five heroes not ordered.
- Test: `tests/plain-outfit-83204.test.cjs`.
