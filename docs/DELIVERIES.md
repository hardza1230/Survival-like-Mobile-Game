<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.132 — Mission outcomes and clearer side objectives

- **Phase 1 (outcomes):** report completion, cash-out, failure, timeout, death and partial outcomes distinctly. A failed Delve Trial keeps half of its wager pot, but does not receive the generic clear bonus or Hunger progress. Standing on a former decision pad does not spend a Trial decision.
- **Phase 2 (readability):** mark empowered Herald foes; show Crack's final waves and Nectar's real penalty; show Fog Wraith rewards. Mouth shows the stone recipe, Pot communicates the leftovers tradeoff, and the Oven previews rewards.
- **Phase 3 (pilot):** C1-4 Frozen Pantry labels statue roles and rewards before committing, and shows paint/army progress. It does not change timers or payout thresholds.
- **Candidate only:** not deployed; the FTUE v8.3.131 candidate remains separate. See docs/SIDE_MISSION_PHASES.md for phone checks.

# Previous delivery: v8.3.130 — Fun Audit picks: fairer Pot, clearer rewards, one fewer copycat mission

- **Grandma’s Pot leftovers (owner pick):** in the last "Grandma’s leftovers" course you can now walk out of the ring to dodge. While you are outside the ring the pot loses 1 🍲 flavor per second (like the Siege circle), never below 0. The normal courses still keep you inside the ring. This targets the Pot's 24% death rate (plain waves: 5%).
- **Mission complete card (owner pick):** the gear box / currency reward is now the big line right under the title. The Sugar line moved to the bottom in small text. The numbers did not change.
- **Ultimatum curse pick (owner pick):** the Trial now uses the same time-freeze popup as the Vault Altar to choose a curse, so you can no longer step on a curse stone by accident while dodging. The Take / Risk stones after each round are unchanged for both.
- **Mission deal cards (owner pick):** mission names on the cards are 11 px (were 7–8 px), and the NEW tag is 9 px.
- **Last Light merged into Defend Nectar (owner pick):** both missions had the same rules. C3-5 now uses Defend Nectar as its stage mission and side mission. Last Light is no longer dealt, roamed or shown in the Mission Atlas, and any Atlas points spent on it are refunded. The Storm Lantern relic now boosts Mirror Path and Defend Nectar.
- **Mission stats:** each mission now sends one `mission_end` event (mission, success or not, how it ended, seconds, wave, story/side/bounty/delve, Sugar, reward, gold wave, QA bot flag). This lets the Closed test show which missions are too hard or too slow.
- Test: `tests/audit-picks-83130.test.cjs`.
