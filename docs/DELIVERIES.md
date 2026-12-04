<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.87 — Art 106 + 107: crownless boss falls, sprout scenes, event icons

- Order 106 (delivered `asset-delivery/art106-107`, 19 files, sha256 verified): 14 crownless Fall scenes + 3 chapter Sprout scenes packed by `scripts/pack-boss-aftermath-106.py` → `assets/art/story/boss106/` (540×960 WebP, 1.54 MB, story-lazy, dropped after playing with the `cs106_` prefix).
- `bossCutscene61`: Fall uses `cs106_bNN_fall` (no stopgap tint) and the last shot uses `cs106_chN_sprout`; missing files fall back to the order-61 images with the tint. C3-5 still uses `cs61_b15_fall` (ending comic follows).
- App size: the 17 superseded order-61 images (`cs61_b01–b14_fall`, `cs61_chN_onward`, 1.7 MB) are no longer registered, so they stop shipping (app was 190.9 MB, limit 190). Files stay in the repo; if a cs106 image fails to load the scene falls back to the older 2-shot version.
- Sad Ruby app-icon layers (1024²) verified but not shipped — native alternate icon stays planned for after the Closed test.
- Order 107 (11 files): `scripts/pack-events-107.py` → `assets/art/events107/` (81 KB, menu-lazy via `loadEventArt`): Event button `ic_side_event`, event header `ev_<id>`, Cookie icon on shop prices, festival snow (12 frames 180×320, 3×3 dilated so the tiny flakes survive the 50% resize) + top garland in the Lobby only during the Winter Festival (`lobbyFestival`). Emoji stay as fallback.
- Test: `tests/art106-107.test.cjs`; `tests/boss-cutscene61-art.test.cjs` now expects the cs106 keys. Headless: 11/11 event art loaded, cs106 scene textures load, no 404s, 0 errors.

# Previous delivery: v8.3.86 — Weekly Events + Cookie Shop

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
