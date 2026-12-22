<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.172 — Fix getting stuck at the Grandma’s Pot ring edge

- Owner bug 21 Dec (screenshot, Grandma’s Kitchen + Crossfire Alley): stuck at the ring edge, could not move.
- Cause (corrected 22 Dec after an in-engine test): `gpClamp` used `body.reset`, which zeroes velocity on every frame the player pushes past the edge, so sliding along the ring ran at about 1/3 speed (16.5 px vs 49.6 px in 20 frames). Walking back inward always worked. The first note here (float rounding froze the player in every direction) was wrong: 0 of 72 angles froze in v8.3.171.
- Pushing straight outward still stops the player by design (the ring holds the player during the ritual).
- Fix: clamp lands 1 px inside and keeps the inward/tangential velocity (only the outward part is removed). Ring size and rules unchanged.
- Test `tests/gp-clamp.test.cjs`.

# Previous delivery: v8.3.171 — Side missions spread across the whole stage

- Owner 20 Dec: side missions no longer bunch up at the start. Before, the 3 auto-started missions ran in waves 1, 2 and 4 back to back and the rest of the stage had none.
- `SIDE_SPREAD` + `sideSpreadWaves(st,n)` (src/00) spread them evenly over the combat waves, skipping wave 1 and the miniboss wave: 5 waves → 2, 4, 5 · 6 waves → 2, 5, 6 · 7 waves → 2, 5, 7 · C1-1 (2 missions) → 2, 5.
- `sidePlanWave(d)` (src/24) gates the SIDE_AUTO start: the next mission waits for its planned wave (or later if it was blocked). Known issue (22 Dec test): if a long mission runs into the last planned wave, the next one can be skipped for that stage. Start timing inside the wave is unchanged (4 s delay, ≥25 s left). Delve (empty deck) is unchanged.
- Test `tests/side-spread.test.cjs`.
