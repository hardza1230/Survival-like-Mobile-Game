<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.197 — Clearer hero effects and cleaner floors

Owner: some hero VFX look too weak and some too strong; polish floors and stages too. Owner choices: medium cut, shots +30% with a light tail, floor changes plus Chapter 1 decor.

- **Bugs fixed:** Chapter 1 floors (bg1–bg5) had a visible tile seam (edge step 2–8× the art's own detail) → `scripts/pack-c1-floors197.py` joins the edges along the best path, same art. The death puff sheet was painted purple, so the pale tint of v8.1.144 never showed → neutral sheet. The Sniper scope showed a bright square around the circle → dark corners.
- **Too much → less:** Shotgun aim cone 95% → 45% solid, Sniper release flash .65 → .25, Chocolate Titan paw signs on the nearest 5 foes (was 12), Sesame three-colour blast 35% softer, death puff 40% smaller.
- **Too little → more:** Strawberry, Mint and Taro shot pictures 30% bigger with a short tail in the hero colour (`drawShotTrails`, one Graphics, at most 24 tails, none on lowest VFX or low performance). Hit circle, damage and range unchanged.
- **Floors:** C1-5 pink lines 40% softer, C2-2 floor detail 25% calmer, light under the hero .17 → .24 (.12 → .17 in C2-1–C2-3).
- **Chapter 1 decor:** 2–4 floor pieces per chunk from art already in the game; walk-through.
- Originals in `assets/incoming/c1_floors197/`. Tests: `tests/floors-puff-83197.test.cjs`.

# Previous delivery: v8.3.196 — Better hero attacks

Owner: hero attack animations feel odd, and a Chocolate sheet is still badly cut. Owner choices: short shot pose while running, flash together with the shot, release.

- **Cut art:** the old slicer cut at a fixed cell width, so gloves, bursts, boots and hair ended up in the neighbour frame. `scripts/pack-hero-cuts196.py` puts each piece back (11 sheets: Chocolate basic punch + Chef, Momo attack + dash, Taro + Star, Sesame, Yuzu, Mint attack + gale + Snow run). Nothing redrawn; originals in `assets/incoming/hero_cuts196/`.
- **Feet:** enlarged poses sank 5–12 px on every attack. `BP_FOOT` (made by `scripts/measure-hero-foot.py`) keeps every pose on the running foot line; the hit circle does not move.
- **Size:** Taro and Sesame no longer shrink ~20% in the middle of a cast; Mint gale matches her run size.
- **Facing:** standing heroes turn to their target; Chocolate keeps facing the target during a punch while running.
- **Chocolate:** sheets hold two punches; one is drawn per hit now, alternating hands.
- **Owner choices:** `HERO_SHOT` starts the pose on the flash frame; while running a 0.18 s shot pose, at most once per 0.6 s (Momo, Mint, Taro, Sesame, Yuzu).
- Damage, range and attack speed unchanged. Test: `tests/hero-attack-83196.test.cjs`.
