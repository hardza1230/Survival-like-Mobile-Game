<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.206 — Everyday Outfits for All Six Heroes

Art orders 122 (64 files) and 123 (18 files) arrived complete and are wired.

- **Outfits:** `SKINS` rows `<hero>_plain` (`free:1,def:1`) and `<hero>_battle` (`base:1`) for Mint, Cocoa, Taro, Yuzu and Sesame. Everyday is the free default; the old look is the free Battle Outfit. A bought skin that is worn stays on.
- **Colours:** shirt and shorts colours work on every hero (`PLAIN_MASK`, masks from `scripts/pack-plain122.py`). One shared colour choice for all heroes (`Cos.tee`).
- **Support:** `supArt` uses the Everyday cut-in, action sheet, badge, run and attack sheets when that hero wears Everyday, only when the full set has loaded.
- **Wardrobe > Skins:** one hero per row, 18 outfits over three pages; Battle Outfit icons now show the face.
- **Art fixes in the pack step (sources untouched):** white glow or checkerboard behind four cut-ins removed, Mint gale frames set to one body size, second half of Cocoa attack put back on the ground line. `poseFootY` uses the base foot values for Everyday.
- Not included: beret and glasses anchors for the five heroes (still GM only on Strawberry).
- Browser check: Lobby, Wardrobe and a stage with a Support for five heroes; no page errors. Tests: `tests/plain-outfit-83206.test.cjs`.

# Previous delivery: v8.3.205 — Everyday Outfit for Everyone

Owner 24 Dec: open the Everyday outfit to all players, free and as the default. Beret and glasses stay closed (GM only). GM Tools stay for testing.

- **Default:** `SKINS` row `momo_plain` has `free:1,def:1`; `Cos.skinSel(hero)` returns the worn row or the default, `Cos.skin` returns null for base art. Players with a bought Strawberry skin keep it.
- **Battle Outfit:** new row `momo_battle` (`base:1`) = the old look, free in Wardrobe > Skins.
- **Colours:** Shirt and Shorts buttons in Wardrobe while wearing Everyday (`Cos.tee`, free), saved with Outfits. `plainDye` repaints from the raw sheet when a colour changes.
- **First hero pick:** always uses the main banners so the six cards match; the subtitle now fits the screen.
- Patrol shows the worn outfit. Story comics, covers and banners still show the Battle Outfit.
- Browser check: new-player tutorial, Lobby, Wardrobe, Heroes and a stage with default, dyed and Battle outfits; no page errors.
- Tests: `tests/plain-outfit-83204.test.cjs` (default, free costume, colours, GM-only gear).
