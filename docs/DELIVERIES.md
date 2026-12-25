<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.234 — Welcome Gift

Owner request (25 Dec): add a Welcome Gift, a THB 19 First Purchase and more ways to earn 🧶 Thread. Numbers chosen by the owner.

- **Welcome Gift (free, once):** pops in the Lobby after clearing C1-1, before Daily Login: Kitty Ears + 50 Thread + 300 Sugar. Existing players get it too. The hat goes on at once if no hat is worn. Already own it: its price (200 Thread) is given instead.
- **First Pack THB 19 (once per person, hidden with `IAP_ENABLED=false`):** 80 Lollipops + Sugar Crown. No Gear, Sugar or Thread. Already own the crown: the next hat you do not have. Granting twice pays nothing.
- **Thread sources:** first win of the day +30 (Story or Delve, shown with the streak) · Story clear +2 / +4 / +10 on Easy / Medium / Hard (Hard unchanged) · full Daily week +100 on top of the Gold Chest · Cookie Shop 5 → 15 per item (still 3 a week for 15 cookies each).
- **Tests:** `tests/welcome-thread-83234.test.cjs`; `tests/owner-batch-83160.test.cjs` follows the new clear reward.

# Previous delivery: v8.3.233 — Snug Scarves

Owner report (25 Dec, phone screenshot): the Knit Scarf floats on Sesame. The cause was shared by all 6 neck items on all 6 heroes.

- **Cause:** neck items were pasted over the chin, left of the real neck, with the back of the ring in front of the throat and no shadow.
- **Fix (Lobby and Wardrobe figure):** `neckTex` draws each item once per hero: the chin and neck cover its back part, it is centred on the collar (`COS_NECK`, `COS_NECK_FIT`), the chin shades it and it drops a soft shadow on the shirt. The scarf is tucked right under the chin.
- **No new files.** If the canvas cannot be made, the old placement stays as the fallback.
- **In a stage:** unchanged (the item is about 10 px there).
- **Tests:** `tests/wear-83223.test.cjs` checks chin, collar and size for every hero and neck item.
