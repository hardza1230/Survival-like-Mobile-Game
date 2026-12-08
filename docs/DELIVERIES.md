<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.129 — Fun Audit fix: honest first-stage mission tips

- **C1-1 Hunger Herald tip (Fun Audit bug 1):** the learning-path tip told new players to "Hunt the Herald to slam its gates shut", but the Herald can't be hurt and its gates stay open. The tip now says: "The Herald can’t be hurt — beat the glowing monsters it powers up."
- **C1-3 Capture tip (Fun Audit bug 2):** the tip still described the old glowing ring, but this mission is now the Hunger Crack. The tip now says: "Stay close to the crack — it only crawls while you follow it."
- Only the text changed: no rules, numbers or rewards moved. Full review: `SIDE_MECHANIC_FUN_AUDIT.md`.
- Test: `tests/mission-tips-83129.test.cjs`.

# Previous delivery: v8.3.128 — Audit picks: smoother stage 3–5 waves, honest C2 notes, less stutter

- **Smoother difficulty in stages 3–5 (owner pick D1 · option A):** monster HP used to be boosted only in waves 1–2, so wave 2 was the hardest and wave 3 suddenly 20% easier. The boost is now spread over every wave (×1.1234), so each wave is a little harder than the last (1.12 → 1.21 → 1.31 → 1.43 → 1.55). Total monster HP across the stage stays the same. Elites and bosses are unchanged.
- **Chapter 2 balance notes (owner pick D2):** the config comment now says plainly that the Chapter 2 HP/damage/speed multipliers only apply to endgame modes, while the monster cap applies to Story too. No gameplay change.
- **Less stutter with crowded screens (owner pick E · audit 2.1):** the per-frame monster loop no longer creates two new lists for every monster each frame.
- Test: `tests/balance-perf-83128.test.cjs`.
