<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.88 — Tap to call your Support hero

- Owner (5 Dec): the Support hero no longer jumps in by itself. A round button with the Support's face sits left of Dash (mirrored in left-hand mode, PC key Q); tap it when the ring is full to call them in. No Auto mode.
- Gauge (`SUPPORT_MANUAL=true, SUPPORT_KILL_SEC=.15`): fills in `SUPPORT_CD` (25 s, 15 s with the Delve Overdrive shrine); each KO banks +0.15 s, drained at most 1 s per second, so charging is at most 2× faster. No banking while full; charge is kept while waiting.
- Tapping early = error buzz; no enemy in range (and not Yuzu) = "No enemies nearby" and the charge is kept. The button hides with the HUD, in the tutorial and when no Support is set. Icon = `sup100_badge_<id>` (emoji fallback); ring + TAP hint glow when ready.
- Heroes screen text now says "tap to call (25s charge)". Other Support ideas (level-up cards, rescue, duo skills) logged in `docs/IDEAS.md`.
- Test: `tests/support-tap-8388.test.cjs` (charge math, kill bank cap, overdrive, tap/joystick guards, layout). Headless: button shows Mint's badge left of Dash, early tap ignored, tap with an enemy near casts and resets, no-target keeps charge, HUD hide/show and left-hand layout OK, 0 errors.

# Previous delivery: v8.3.87 — Art 106 + 107: crownless boss falls, sprout scenes, event icons

- Order 106 (delivered `asset-delivery/art106-107`, 19 files, sha256 verified): 14 crownless Fall scenes + 3 chapter Sprout scenes packed by `scripts/pack-boss-aftermath-106.py` → `assets/art/story/boss106/` (540×960 WebP, 1.54 MB, story-lazy, dropped after playing with the `cs106_` prefix).
- `bossCutscene61`: Fall uses `cs106_bNN_fall` (no stopgap tint) and the last shot uses `cs106_chN_sprout`; missing files fall back to the order-61 images with the tint. C3-5 still uses `cs61_b15_fall` (ending comic follows).
- App size: the 17 superseded order-61 images (`cs61_b01–b14_fall`, `cs61_chN_onward`, 1.7 MB) are no longer registered, so they stop shipping (app was 190.9 MB, limit 190). Files stay in the repo; if a cs106 image fails to load the scene falls back to the older 2-shot version.
- Sad Ruby app-icon layers (1024²) verified but not shipped — native alternate icon stays planned for after the Closed test.
- Order 107 (11 files): `scripts/pack-events-107.py` → `assets/art/events107/` (81 KB, menu-lazy via `loadEventArt`): Event button `ic_side_event`, event header `ev_<id>`, Cookie icon on shop prices, festival snow (12 frames 180×320, 3×3 dilated so the tiny flakes survive the 50% resize) + top garland in the Lobby only during the Winter Festival (`lobbyFestival`). Emoji stay as fallback.
- Test: `tests/art106-107.test.cjs`; `tests/boss-cutscene61-art.test.cjs` now expects the cs106 keys. Headless: 11/11 event art loaded, cs106 scene textures load, no 404s, 0 errors.
