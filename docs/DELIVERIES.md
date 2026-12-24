<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.207 — Smoother, Smarter Support

Owner approved sets 1 and 2 of the Support plan (24 Dec). Total damage per second is the same as before.

- **Smooth:** each sheet stands on its own feet line (`SUPPORT_FOOT`), run speed follows real movement, steps are slow while attacking, no run/attack flicker between hits, landing pose plays out, and the Support jumps away instead of fading.
- **Combo:** three beats in 1.5 s (`SUPPORT_CHAIN` 25/25/50%). Damage and shots leave on the strike frame, the third beat has a bigger shot and hit effect. If the target dies during the wind-up, a neighbour takes the hit. Shots follow a moving target.
- **AI (`SUPPORT_ROLE`):** Strawberry and Sesame go for bosses, then Elites; Mint and Taro for the thickest group; Cocoa for the foe closest to you; Yuzu for the lowest HP. Targets are kept for at least 1 s. Foes that cannot be hurt are skipped.
- Measured in short browser runs before and after: sheet changes 3.5–3.7 to 1.5–2.1 per second, left/right flips 1.8–3.2 to 0.3–1.3 per second.
- Unchanged: 10 s stay, 250 px leash, Unique, buffs, charge time, main hero attacks. Tests: `tests/support-smooth-83207.test.cjs`.

# Previous delivery: v8.3.206 — Everyday Outfits for All Six Heroes

Art orders 122 (64 files) and 123 (18 files) arrived complete and are wired.

- **Outfits:** `SKINS` rows `<hero>_plain` (`free:1,def:1`) and `<hero>_battle` (`base:1`) for Mint, Cocoa, Taro, Yuzu and Sesame. Everyday is the free default; the old look is the free Battle Outfit. A bought skin that is worn stays on.
- **Colours:** shirt and shorts colours work on every hero (`PLAIN_MASK`, masks from `scripts/pack-plain122.py`). One shared colour choice for all heroes (`Cos.tee`).
- **Support:** `supArt` uses the Everyday cut-in, action sheet, badge, run and attack sheets when that hero wears Everyday, only when the full set has loaded.
- **Wardrobe > Skins:** one hero per row, 18 outfits over three pages; Battle Outfit icons now show the face.
- **Art fixes in the pack step (sources untouched):** white glow or checkerboard behind four cut-ins removed, Mint gale frames set to one body size, second half of Cocoa attack put back on the ground line. `poseFootY` uses the base foot values for Everyday.
- Not included: beret and glasses anchors for the five heroes (still GM only on Strawberry).
- Browser check: Lobby, Wardrobe and a stage with a Support for five heroes; no page errors. Tests: `tests/plain-outfit-83206.test.cjs`.
