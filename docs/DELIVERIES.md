<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.89 — Owner bug batch: skill bar, Support cast, art eviction, change Main Hero

- Bottom skill-icon bar (hidden since v8.1.88) came back whenever the HUD was re-shown (`hudVisible(true)` after cutscenes/missions). It now always stays hidden.
- Support cast was cancelled by any level-up/roll during its ~2 s jump + cast, and the charge was lost — the reason it "never fired". The cast now carries on through level-up cards, rolls and pause; if it is still cancelled the gauge is refunded.
- Long sessions showing fallback art: memory relief/`texBudget` could evict the current hero's own VFX/sheets (and endgame art) mid-run when they were briefly off screen, with no reload until the next stage. `texEvict` now skips the playing hero's art and active endgame art while in play/level-up/loading. Play Stats' Graphics memory line also shows `freed` / `relief` counters for the next report.
- Main Hero can be changed again: Heroes → tap another hero → "★ Set as Main" (if that hero was the Support, the old Main becomes the Support); the stage hero bar switches too.
- Tests: `tests/owner-batch-8389.test.cjs`; updated 8369/8377/8341 hero-lock expectations.

# Previous delivery: v8.3.88 — Tap to call your Support hero

- Owner (5 Dec): the Support hero no longer jumps in by itself. A round button with the Support's face sits left of Dash (mirrored in left-hand mode, PC key Q); tap it when the ring is full to call them in. No Auto mode.
- Gauge (`SUPPORT_MANUAL=true, SUPPORT_KILL_SEC=.15`): fills in `SUPPORT_CD` (25 s, 15 s with the Delve Overdrive shrine); each KO banks +0.15 s, drained at most 1 s per second, so charging is at most 2× faster. No banking while full; charge is kept while waiting.
- Tapping early = error buzz; no enemy in range (and not Yuzu) = "No enemies nearby" and the charge is kept. The button hides with the HUD, in the tutorial and when no Support is set. Icon = `sup100_badge_<id>` (emoji fallback); ring + TAP hint glow when ready.
- Heroes screen text now says "tap to call (25s charge)". Other Support ideas (level-up cards, rescue, duo skills) logged in `docs/IDEAS.md`.
- Test: `tests/support-tap-8388.test.cjs` (charge math, kill bank cap, overdrive, tap/joystick guards, layout). Headless: button shows Mint's badge left of Dash, early tap ignored, tap with an enemy near casts and resets, no-target keeps charge, HUD hide/show and left-hand layout OK, 0 errors.
