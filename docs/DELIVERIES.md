<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.85 — Reminders from Ruby + Daily Streak

- Owner (4 Dec, Duolingo-style): phone reminders and a daily streak.
- `Notify` (src/09, `@capacitor/local-notifications` 8.3.1, no server): re-planned every time the app goes to the background — garden trip done (exact time, ids 7100–7103), daily quests tomorrow 19:00 (`NOTIFY_HOUR`, so it only fires on days the game was not opened), away 48 h, away 7 days, then silent. Ruby's lines get more dramatic the longer you are away (`NOTIFY_LINES`); the daily one mentions a live streak.
- Permission: asked once after C1-2 is cleared, with Ruby explaining first (`lobbyNotifyAsk`). Settings ⏰ Reminders (Allow / On / Off).
- `Streak` 🔥: +1 per day with at least one stage or Delve node cleared; 1 Streak Freeze per week covers one missed day (refills Monday); milestones 7/30/100 days pay Sugar 500/2000/6000 + Thread 10/40/120. Chip under the Lobby profile; banner on clear.
- Ruby greets you after 2+ days away (`lobbyRubyReturn`, waits for the login popup); a live streak gets a proud toast.
- Sad app icon: art order 106 C (character to confirm), native switch planned after Closed test.
- Test: `scripts/check-notify-streak-8385.mjs`. Headless: lobby chip, Ruby return line, streak tick — 0 errors.

# Previous delivery: v8.3.84 — Post-boss scenes follow the story

- Owner (3 Dec): the scene after a boss did not fit the story. Causes found: the Fall image played twice (~5s) showing the boss still standing with its own crown (canon has one Crown, on the First Tree) and its crown-shatter FX was stripped in v8.0.90; Hunger-made bosses (C1-5, C2-1, C2-5) were shown as "freed" victims; the canon payoff (flavor returns → Heart Seed sprouts → townsfolk remember) was missing; C3-5 repeated the ending comic.
- New order (`bossCutscene61`): Fall once, dimmed and shaken (`BOSS_FALL_TINT`, stopgap) → the boss's past on its memory background → last words (freed form for guardians; for `BOSS_HUNGER_ROOT` [4,5,9] no freed form + "The root withers. Every flavor it swallowed runs home.") → onward shot with `BOSS_SPROUT_LINE` + where next. C3-5: 2 shots, then the ending comic s16.
- Existing narration still plays (captions keep the recorded text). The two new lines have no voice yet.
- Art order 106 written: 14 crownless Fall images, 3 chapter Sprout images, sad app icon (character to confirm).
- Test: `tests/boss-cutscene61-art.test.cjs` updated to the new shot order. Headless: b00/b04/b14 scenes play, 0 errors.
