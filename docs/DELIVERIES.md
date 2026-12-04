<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.86 — Weekly Events + Cookie Shop

- Owner (4 Dec): weekly rotating events with a 3-step goal, opening after C1; owner picked Lucky Situations, Gold Rush, Boss Rush Week, Deep Delve Week, Cookie shop, Boss of the Week, Invasion Week and a calendar festival.
- `Events` (src/09): changes every Monday, 6-week cycle from `EVENT_EPOCH` 2026-01-05 (`WEEK_EVENTS`). Opens after C1 (`FEATURE_OPEN.event=5`). Deep Delve Week shows Lucky instead until Delve is open.
- Goal `EVENT_GOAL` 3/8/15 points (stage or Delve node clear = 1, full Boss Rush = 3, Boss of the Week win = 2). Rewards `EVENT_REWARD`: 300 Sugar + Rare + 10 Cookies / 800 + Epic + 20 / 1500 + Legend + 30.
- 🍪 Cookies: 2 per point, shop `EVENT_SHOP` with weekly limits (500 Sugar, 5 Thread, Epic, Legend, title “Cookie Collector”). Earned only by playing.
- Lucky: Epic+ situation weight ×3 (Story + Delve). Gold Rush: Gold Wave 20%. Deep Delve: Streak +30% per step, first death each day keeps the streak. Boss Rush Week: opens the hidden Boss Rush screen.
- Boss of the Week (`startBotw`): one cleared boss on Hard through the usual prep screen; best time pays Cookies (≤1:30 = 30, ≤2:30 = 20, win = 10, only the improvement).
- Invasion Week: a golden Thief elite appears 40 s into each Story stage, flees from you for 20 s; catching it pays 120+20×stage Sugar and 5 Cookies.
- ❄️ Winter Mochi Festival 15 Dec–5 Jan replaces the week: Cookies ×2, Gold Wave 10%, title “Snow Mochi” for all 3 steps.
- Lobby: Event button under Codex/Mail with a red dot when a step is claimable; Event screen `buildEvent`. Art order 107 (icons + festival snow) written.
- Fixed a flaky check in the v8.3.85 notification test. Test: `scripts/check-weekly-events-8386.mjs`. Headless: Event screen for all 7 events, claims, shop, Boss Rush Week screen, Boss of the Week full run, thief caught + escaped — 0 errors.

# Previous delivery: v8.3.85 — Reminders from Ruby + Daily Streak

- Owner (4 Dec, Duolingo-style): phone reminders and a daily streak.
- `Notify` (src/09, `@capacitor/local-notifications` 8.3.1, no server): re-planned every time the app goes to the background — garden trip done (exact time, ids 7100–7103), daily quests tomorrow 19:00 (`NOTIFY_HOUR`, so it only fires on days the game was not opened), away 48 h, away 7 days, then silent. Ruby's lines get more dramatic the longer you are away (`NOTIFY_LINES`); the daily one mentions a live streak.
- Permission: asked once after C1-2 is cleared, with Ruby explaining first (`lobbyNotifyAsk`). Settings ⏰ Reminders (Allow / On / Off).
- `Streak` 🔥: +1 per day with at least one stage or Delve node cleared; 1 Streak Freeze per week covers one missed day (refills Monday); milestones 7/30/100 days pay Sugar 500/2000/6000 + Thread 10/40/120. Chip under the Lobby profile; banner on clear.
- Ruby greets you after 2+ days away (`lobbyRubyReturn`, waits for the login popup); a live streak gets a proud toast.
- Sad app icon: art order 106 C (character to confirm), native switch planned after Closed test.
- Test: `scripts/check-notify-streak-8385.mjs`. Headless: lobby chip, Ruby return line, streak tick — 0 errors.
