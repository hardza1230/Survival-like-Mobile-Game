<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.127 — Audit picks: release guard, rapid-tap lock, notch-safe screen

- **Release guard (owner pick A · audit 5.1):** the "Release Signed AAB" build now asks for a track: `testing` (Closed test, test ads allowed) or `production`. Every track stops if the app would still load the game from the website (`server.url`), checked both before and after the Android project is built. `production` also stops if test ads are still on (`ADS_TEST=true`) and warns about `BETA_BUILD` and `HEROES_ALL_OPEN`. The store-like APK is checked too.
- **No double spending from fast taps (owner pick B · audit 4.3):** tapping the same spot again within 0.4 s is ignored, so a fast double tap can no longer buy, upgrade or use an item twice, even when the screen redraws under your finger. Other buttons still respond at once.
- **Notch-safe screen (owner pick C · audit 4.4):** the game now fits inside the phone’s safe area (camera hole, notch, system bars on Android 15 full-screen), so the top HUD and pause button are not hidden. Phones without a notch look the same as before. Phones with one may show a thin background-coloured strip at the top.
- Test: `tests/release-polish-83127.test.cjs`.

# Previous delivery: v8.3.126 — Audit fixes: memory, save backup, auto-pause, enemy reset, loader

- **Less memory on long sessions (audit 1.1):** music the game is not playing is now freed from memory (it keeps only the current track, the tracks it needs and the main theme), and this also runs 1.5 s after you return to the hub. This lowers the chance of the app being closed by the phone after many stages.
- **Save backup (audit 1.4):** the game keeps a second copy of your save (updated at most once a minute). If the main save is damaged, it loads the backup and shows a message instead of starting a new save; the damaged copy is kept for support. If the phone is out of storage, you now see a warning instead of losing progress silently.
- **Auto-pause (audit 4.1):** switching apps, locking the screen or minimising during a run now opens the pause menu. Pausing also stops boss and monster moves that slide them (warps, dashes), so they no longer keep moving while paused.
- **Monster reset (audit 2.2):** reused monsters forget their old side-quest paths and states, so they no longer walk to an old target or flee for no reason. Red dash warning lines no longer stay on screen after a wave is cleared.
- **Stage loading (audit 1.9):** when two art loads overlap, the loader now returns to its normal speed correctly afterward.
- Test: `tests/audit-fixes-83126.test.cjs`.
