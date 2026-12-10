<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.137 — Side mission outcomes, Trial choice and Frozen Pantry pilot (merged fix branch)

Merged `fix/side-mission-phases-83132` (another session's build of the 9 Dec side-mission plan, `docs/SIDE_MISSION_PHASES.md`) on top of v8.3.136.
- **Outcomes:** missions end as done / cash_out / partial / failed / timeout / death / end. A timeout is no longer a win; a lost Trial or Vault Altar pays half the pot with no clear bonus or Hunger. Telemetry notes: `docs/telemetry/mission_outcomes.md`. Death ends the mission only after revives (`missionEndRun('death')`), and the Hunger Rift loss report moved there too.
- **Trial choice:** after each won round a panel pauses the fight with "Take & leave" or "Risk the next round"; no choice in 8 s takes the pot. The take/risk sounds and the order-78 flash play on the choice.
- **Clarity:** Domain needs a second tap after a stone-cost warning (button keeps "Domain ×N" and the v8.3.131 warning line); Crack finale shows "Final wave x/4 · N left" with the arrow on the nearest tagged foe; fog counts Fog Wraiths.
- **Frozen Pantry pilot (C1-4 only):** role labels and route hints before waking the army.
- **Merge choices:** the main-stage Herald, Hunger's Mouth and Vault keep the owner-approved v8.3.131 right-side tags (the branch's main-bar Herald text is used only for stacked missions). Older tests were moved to the new methods.

# Previous delivery: v8.3.136 — Legacy voice lines re-recorded at natural speed (Eleven v4)

The audio delivery branch `asset-delivery/legacy-voice-v4` (2 Dec) is wired: 28 voice lines from orders A08/A11/A18/A20/A22/A25/A27 that had been sped up or had pauses trimmed to fit old length caps, re-recorded with Eleven v4 using the same text and voice IDs at natural tempo.
- **Pack:** `scripts/pack-audio-legacy-v4.py` writes each master over the runtime file it replaces (same keys and paths), matched to the old file's loudness, true peak ≤ −1 dB, 32k mono 24 kHz. Total 321 KB.
- **Catalog:** 25 `A07_CATALOG` durations updated (subtitles and the duo-voice lock follow them). Three lines without a catalog row (`vo_ruby_react_golden`, `vo_a25_sup_cocoa/sesame`) play by file length.
- **Effect:** Unique shouts go from ~1.25 s to 1.4–2.4 s; Ruby's tutorial welcome and star guide run ~8 s.
- **Tests:** `assets/incoming/audio_legacy_v4/PACKED.json` maps each new file to the delivery it supersedes, so older order tests keep passing through `tests/_packed.cjs`. The duo-voice test waits for the longer line. New `tests/legacy-voice-v4.test.cjs`.
