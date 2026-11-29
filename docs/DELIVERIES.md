<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.56 — Faster mission cards, side-object arrow, banner art on first pick

- Owner: mission cards before a stage no longer lift to the centre one by one. They deal, then flip in the row one after another (`DEAL_FLIP_MS=200` per card). Boss and miniboss cards get a pulsing red frame + small shake.
- Owner: C1 side-mission objects were hard to spot. The blue side arrow now points to the nearest side object you have not started (`c1SideObjTarget`), when no side mission is running.
- Owner: the first Seedbearer pick uses the Heroes-page banner art (`roster_<id>`), lazy-loaded; old face crop stays as fallback.
- Test: `tests/deal-side-arrow-8356.test.cjs` (+ old deal tests updated).

# Previous delivery: v8.3.55 — Sesame tutorial kit fix

- Bug: picking Sesame for the tutorial gave the old Mirror Beam kit. The tutorial now uses Sesame's real rune invoker kit (Rainbow Flare + rune orbs), same as in stages.
- Test: `tests/sesame-tutorial-8355.test.cjs`.
