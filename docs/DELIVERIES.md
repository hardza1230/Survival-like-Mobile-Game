<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.131 — Side mission clarity: right-side counters and clearer tells
- Small counter tag on the right under the mission bar: Herald 💜 x/12, Hunger's Mouth 🔮 x/100, Vault/Trial round + pot, overtime "⏰ EXP ✕"
- Hunger Crack shows "Final wave k/4"; the Domain button warns the stone is spent even if you fall; Trial says no choice in 8 s = Take
- Frozen Pantry statues show 🛡️/🏹 role icons; fading mirrors flash and shake; hive trees have bees circling
- Golem part carriers get edge-of-screen markers; the mission card lists your active Atlas nodes
- Plan doc for the Rift side-mission rework from the owner's notes: docs/SIDE_MISSION_REWORK_PLAN.md

# Previous delivery: v8.3.130 — Fun Audit picks: fairer Pot, clearer rewards, one fewer copycat mission

- **Grandma’s Pot leftovers (owner pick):** in the last "Grandma’s leftovers" course you can now walk out of the ring to dodge. While you are outside the ring the pot loses 1 🍲 flavor per second (like the Siege circle), never below 0. The normal courses still keep you inside the ring. This targets the Pot's 24% death rate (plain waves: 5%).
- **Mission complete card (owner pick):** the gear box / currency reward is now the big line right under the title. The Sugar line moved to the bottom in small text. The numbers did not change.
- **Ultimatum curse pick (owner pick):** the Trial now uses the same time-freeze popup as the Vault Altar to choose a curse, so you can no longer step on a curse stone by accident while dodging. The Take / Risk stones after each round are unchanged for both.
- **Mission deal cards (owner pick):** mission names on the cards are 11 px (were 7–8 px), and the NEW tag is 9 px.
- **Last Light merged into Defend Nectar (owner pick):** both missions had the same rules. C3-5 now uses Defend Nectar as its stage mission and side mission. Last Light is no longer dealt, roamed or shown in the Mission Atlas, and any Atlas points spent on it are refunded. The Storm Lantern relic now boosts Mirror Path and Defend Nectar.
- **Mission stats:** each mission now sends one `mission_end` event (mission, success or not, how it ended, seconds, wave, story/side/bounty/delve, Sugar, reward, gold wave, QA bot flag). This lets the Closed test show which missions are too hard or too slow.
- Test: `tests/audit-picks-83130.test.cjs`.
