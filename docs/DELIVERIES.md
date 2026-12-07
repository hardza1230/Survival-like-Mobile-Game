<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.121 — Stall audit: Grandma’s Table no longer freezes the screen

- **Audit (owner asked for a stall/crash audit):** ran all 14 side missions as stacked side missions, plus the nightly stage bots with a state-change recorder.
- **Regression from v8.3.120 fixed:** the new "table with no pads means finish" guard also matched while Grandma’s Table popup was open (popup plates have no pad). The mission finished under the popup, `sigClear` tore the popup down without restoring the game state, and the run sat in `cinematic` with nothing to tap (bots hit it about 1 run in 3 at C1-5). The guard now waits for `!S.popup`.
- The popup `cleanup` now restores the game state whenever something else removes it.
- `tickV83Mission` runs only in `play`, so a main-style side mission cannot expire in the same frame a popup opens.
- QA bots: close Grandma’s Oven with Later (`_ovenLater` hook) and tap a curse card in Vault Altar/Trial. These were false "stuck" reports.
- Test: `popup-state-83121`.

# Previous delivery: v8.3.120 — Ritual side-mission soft-lock fixed, Support walk animation, current loading tips

- **Owner bug (screenshot, C1-3):** after a Ritual (Grandma’s Pot) that ran as a **side mission**, closing Grandma’s Table called `gpFinish` outside `stackRun`, so `completeWaveObjective` never reached `stackComplete`. The side mission stayed in its table phase and the wave timer (paused during side missions) sat at "Warm-up 44s". `gpPopup` now remembers `inStack` and finishes through `stackRun`; `gpTick` also ends a leftover popup-table phase at once.
- **Owner bug:** the Support bot did not play its run sheet while walking. The walk state came from "far from target", so following the hero in small hops or being pulled back by the leash looked frozen. It now comes from real movement per frame (>25 px/s, held 0.18 s).
- **Owner:** loading-screen tips rewritten for the current game (15 tips: Support bot, side missions pause the timer, Grandma’s Pot, Build Paths, Weave, Delve, Rewards). Same list in `index.html` and `LOAD_TIPS` (src/05).
- Docs: v8.3.118 rows that v8.3.119 had relabelled are restored, and v8.3.119 rows added.
- Test: `owner-fixes-83120`.
