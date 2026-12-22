<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.173 — Stronger early Mint, Strawberry and Taro, lighter Sesame

- Owner 22 Dec, picked from measured numbers (6 heroes in C1-3 Easy, no Gear, waves 1–2, two bot movement styles, about 32 runs per hero): damage per second Mint 14 · Strawberry 15 · Taro 18 · Cocoa 21 · Yuzu 27 · Sesame 81.
- `HERO_EARLY_DMG` (src/00): basic attack damage at run Lv1 Mint ×1.8 · Strawberry ×1.5 · Taro ×1.5, fading in a straight line to the old value at Lv10 (`HERO_EARLY_LV`, `heroEarlyMul`). Lv10 and later are unchanged. Applies to every run, Delve included.
- `HERO_BASIC_DMG.sesame` .47 → .32 at every level.
- `heroBasicMul(ch,lv)` now takes the run level; `castSkill`, the Taro path profile and Glacier Bloom pass it.
- Measured after the change (18–20 runs per hero): Mint 14 → 31 · Strawberry 15 → 24 (noisy) · Taro 18 → 25 · Sesame 81 → 62.
- Test `tests/hero-early-dmg-83173.test.cjs`; `owner-batch-83161` and three Taro tests updated for the new argument.

# Previous delivery: v8.3.172 — Fix getting stuck at the Grandma’s Pot ring edge

- Owner bug 21 Dec (screenshot, Grandma’s Kitchen + Crossfire Alley): stuck at the ring edge, could not move.
- Cause (corrected 22 Dec after an in-engine test): `gpClamp` used `body.reset`, which zeroes velocity on every frame the player pushes past the edge, so sliding along the ring ran at about 1/3 speed (16.5 px vs 49.6 px in 20 frames). Walking back inward always worked. The first note here (float rounding froze the player in every direction) was wrong: 0 of 72 angles froze in v8.3.171.
- Pushing straight outward still stops the player by design (the ring holds the player during the ritual).
- Fix: clamp lands 1 px inside and keeps the inward/tangential velocity (only the outward part is removed). Ring size and rules unchanged.
- Test `tests/gp-clamp.test.cjs`.
