<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.140 — Hunger Herald, Ember Chambers and Cinder Maw

Merged the four pilot commits through f1cf969. The Herald uses one timer/count tag. Story Mouth shards and chests advance both the existing Rift colour and the separate Ember wallet. Event entry spends one red stone on successful setup. Delve practice is free. Check both event entries, retry, and the furnace animation on device.

# Previous delivery: v8.3.139 — Training cards, Support journey, Talent lesson and Frozen Pantry jar fixes (merged fix branches)

Merged `fix/ftue-support-83131` and the two bug-fix commits from `fix/talent-lesson-83137` and `fix/frozen-pantry-jar-83138` (cherry-picked alone; the Herald/Mouth/Cinder Maw pilots under them are left for the owner).
- **Training cards:** `relayoutTutorialCards` redraws the first draft after a real resize without re-rolling or awarding another card.
- **Support journey:** the first equipped item points to C1-2 and the first Support hero; a short prompt on the first Support call (`recordFirstSupportCall`, kept next to the order 104 landing art). FTUE events in `docs/telemetry/funnel.sql`.
- **Talent lesson:** `applyTalentLesson` points to Heroes → Talents → Upgrade and scrolls the button into view; spending a point ends it. A missing button never blocks Back or scrolling. The tap-zone tag is now guarded.
- **Frozen Pantry jar:** `fpActive` read `_stack.sig`, but the stack keeps `S`, so Open the Jar did nothing when the Pantry was the stacked mission; it now opens through `stackRun`.
- Older tests updated to the new code; a method-level comment was inlined so method extractors keep working.
