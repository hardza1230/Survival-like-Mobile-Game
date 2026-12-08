<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.130 — Fun Audit picks: fairer Pot, clearer rewards, one fewer copycat mission

- **Grandma’s Pot leftovers (owner pick):** in the last "Grandma’s leftovers" course you can now walk out of the ring to dodge. While you are outside the ring the pot loses 1 🍲 flavor per second (like the Siege circle), never below 0. The normal courses still keep you inside the ring. This targets the Pot's 24% death rate (plain waves: 5%).
- **Mission complete card (owner pick):** the gear box / currency reward is now the big line right under the title. The Sugar line moved to the bottom in small text. The numbers did not change.
- **Ultimatum curse pick (owner pick):** the Trial now uses the same time-freeze popup as the Vault Altar to choose a curse, so you can no longer step on a curse stone by accident while dodging. The Take / Risk stones after each round are unchanged for both.
- **Mission deal cards (owner pick):** mission names on the cards are 11 px (were 7–8 px), and the NEW tag is 9 px.
- **Last Light merged into Defend Nectar (owner pick):** both missions had the same rules. C3-5 now uses Defend Nectar as its stage mission and side mission. Last Light is no longer dealt, roamed or shown in the Mission Atlas, and any Atlas points spent on it are refunded. The Storm Lantern relic now boosts Mirror Path and Defend Nectar.
- **Mission stats:** each mission now sends one `mission_end` event (mission, success or not, how it ended, seconds, wave, story/side/bounty/delve, Sugar, reward, gold wave, QA bot flag). This lets the Closed test show which missions are too hard or too slow.
- Test: `tests/audit-picks-83130.test.cjs`.

# Previous delivery: v8.3.129 — Fun Audit fix: honest first-stage mission tips

- **C1-1 Hunger Herald tip (Fun Audit bug 1):** the learning-path tip told new players to "Hunt the Herald to slam its gates shut", but the Herald can't be hurt and its gates stay open. The tip now says: "The Herald can’t be hurt — beat the glowing monsters it powers up."
- **C1-3 Capture tip (Fun Audit bug 2):** the tip still described the old glowing ring, but this mission is now the Hunger Crack. The tip now says: "Stay close to the crack — it only crawls while you follow it."
- Only the text changed: no rules, numbers or rewards moved. Full review: `SIDE_MECHANIC_FUN_AUDIT.md`.
- Test: `tests/mission-tips-83129.test.cjs`.
