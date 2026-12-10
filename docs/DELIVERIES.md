<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.139 — Training cards, Support journey, Talent lesson and Frozen Pantry jar fixes (merged fix branches)

Merged `fix/ftue-support-83131` and the two bug-fix commits from `fix/talent-lesson-83137` and `fix/frozen-pantry-jar-83138` (cherry-picked alone; the Herald/Mouth/Cinder Maw pilots under them are left for the owner).
- **Training cards:** `relayoutTutorialCards` redraws the first draft after a real resize without re-rolling or awarding another card.
- **Support journey:** the first equipped item points to C1-2 and the first Support hero; a short prompt on the first Support call (`recordFirstSupportCall`, kept next to the order 104 landing art). FTUE events in `docs/telemetry/funnel.sql`.
- **Talent lesson:** `applyTalentLesson` points to Heroes → Talents → Upgrade and scrolls the button into view; spending a point ends it. A missing button never blocks Back or scrolling. The tap-zone tag is now guarded.
- **Frozen Pantry jar:** `fpActive` read `_stack.sig`, but the stack keeps `S`, so Open the Jar did nothing when the Pantry was the stacked mission; it now opens through `stackRun`.
- Older tests updated to the new code; a method-level comment was inlined so method extractors keep working.

# Previous delivery: v8.3.137 — Side mission outcomes, Trial choice and Frozen Pantry pilot (merged fix branch)

Merged `fix/side-mission-phases-83132` (another session's build of the 9 Dec side-mission plan, `docs/SIDE_MISSION_PHASES.md`) on top of v8.3.136.
- **Outcomes:** missions end as done / cash_out / partial / failed / timeout / death / end. A timeout is no longer a win; a lost Trial or Vault Altar pays half the pot with no clear bonus or Hunger. Telemetry notes: `docs/telemetry/mission_outcomes.md`. Death ends the mission only after revives (`missionEndRun('death')`), and the Hunger Rift loss report moved there too.
- **Trial choice:** after each won round a panel pauses the fight with "Take & leave" or "Risk the next round"; no choice in 8 s takes the pot. The take/risk sounds and the order-78 flash play on the choice.
- **Clarity:** Domain needs a second tap after a stone-cost warning (button keeps "Domain ×N" and the v8.3.131 warning line); Crack finale shows "Final wave x/4 · N left" with the arrow on the nearest tagged foe; fog counts Fog Wraiths.
- **Frozen Pantry pilot (C1-4 only):** role labels and route hints before waking the army.
- **Merge choices:** the main-stage Herald, Hunger's Mouth and Vault keep the owner-approved v8.3.131 right-side tags (the branch's main-bar Herald text is used only for stacked missions). Older tests were moved to the new methods.
