<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.235 — Smooth Loading

Owner request (26 Dec): the five fixes on the AI side from the full review. Bug fixing and clean-up only: no balance numbers and no page structure changed.

- **Stage loading stall:** root cause in `sw.js`: a request that went silent stayed in `assetPending` forever, so every retry waited for the same dead request. `liveFetch` drops a request after 10 s without any data and asks again (3 tries). `ensureGroup` (strict) also drops hung files after 8 quiet seconds (3 times), does not count time spent outside the game, and shows the error only after 32 quiet seconds (was 20). Browser check with 30 hung requests: error screen before, stage entered by itself in 33 s now.
- **Mochi Delve map:** flavour labels stay inside their own zone (shrunk to 75% at most, otherwise left out); a small backing plate under "Floor 30 opens the Pinnacle" keeps the path line off the text.
- **Flavourless (`cleanAir`) and Escort (`purge`):** both finish correctly. The bot forced them before wave 1 (Escort) or gave up after 95 real seconds. Real problem found: the fog was redrawn at full size every frame; it is now drawn at quarter size (`FOG_RES=4`) about 15 times a second (`FOG_REDRAW_MS=66`). Test machine: 4 → 17 FPS, same look and same rules.
- **QA bots:** past half of the time limit a bot goes straight to the final boss and wears its HP down to 2%, so all phases, the death and the reward screens are played; mission runs use 130 game seconds; the nightly report has a Boss section.
- **QA list:** `docs/QA_PENDING.md` = 20 important checks; the 363 old lines are in `docs/QA_ARCHIVE.md`; `bump-version` keeps only the 5 newest version lines.
- **Tests:** new `tests/stall-fog-bots-83235.test.cjs`; `asset-cache`, `stage-art-ready836` and `fog-puff-alpha-83163` updated.

# Previous delivery: v8.3.234 — Welcome Gift

Owner request (25 Dec): add a Welcome Gift, a THB 19 First Purchase and more ways to earn 🧶 Thread. Numbers chosen by the owner.

- **Welcome Gift (free, once):** pops in the Lobby after clearing C1-1, before Daily Login: Kitty Ears + 50 Thread + 300 Sugar. Existing players get it too. The hat goes on at once if no hat is worn. Already own it: its price (200 Thread) is given instead.
- **First Pack THB 19 (once per person, hidden with `IAP_ENABLED=false`):** 80 Lollipops + Sugar Crown. No Gear, Sugar or Thread. Already own the crown: the next hat you do not have. Granting twice pays nothing.
- **Thread sources:** first win of the day +30 (Story or Delve, shown with the streak) · Story clear +2 / +4 / +10 on Easy / Medium / Hard (Hard unchanged) · full Daily week +100 on top of the Gold Chest · Cookie Shop 5 → 15 per item (still 3 a week for 15 cookies each).
- **Tests:** `tests/welcome-thread-83234.test.cjs`; `tests/owner-batch-83160.test.cjs` follows the new clear reward.
