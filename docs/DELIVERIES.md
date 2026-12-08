<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.128 — Audit picks: smoother stage 3–5 waves, honest C2 notes, less stutter

- **Smoother difficulty in stages 3–5 (owner pick D1 · option A):** monster HP used to be boosted only in waves 1–2, so wave 2 was the hardest and wave 3 suddenly 20% easier. The boost is now spread over every wave (×1.1234), so each wave is a little harder than the last (1.12 → 1.21 → 1.31 → 1.43 → 1.55). Total monster HP across the stage stays the same. Elites and bosses are unchanged.
- **Chapter 2 balance notes (owner pick D2):** the config comment now says plainly that the Chapter 2 HP/damage/speed multipliers only apply to endgame modes, while the monster cap applies to Story too. No gameplay change.
- **Less stutter with crowded screens (owner pick E · audit 2.1):** the per-frame monster loop no longer creates two new lists for every monster each frame.
- Test: `tests/balance-perf-83128.test.cjs`.

# Previous delivery: v8.3.127 — Audit picks: release guard, rapid-tap lock, notch-safe screen

- **Release guard (owner pick A · audit 5.1):** the "Release Signed AAB" build now asks for a track: `testing` (Closed test, test ads allowed) or `production`. Every track stops if the app would still load the game from the website (`server.url`), checked both before and after the Android project is built. `production` also stops if test ads are still on (`ADS_TEST=true`) and warns about `BETA_BUILD` and `HEROES_ALL_OPEN`. The store-like APK is checked too.
- **No double spending from fast taps (owner pick B · audit 4.3):** tapping the same spot again within 0.4 s is ignored, so a fast double tap can no longer buy, upgrade or use an item twice, even when the screen redraws under your finger. Other buttons still respond at once.
- **Notch-safe screen (owner pick C · audit 4.4):** the game now fits inside the phone’s safe area (camera hole, notch, system bars on Android 15 full-screen), so the top HUD and pause button are not hidden. Phones without a notch look the same as before. Phones with one may show a thin background-coloured strip at the top.
- Test: `tests/release-polish-83127.test.cjs`.
