<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.126 — Audit fixes: memory, save backup, auto-pause, enemy reset, loader

- **Less memory on long sessions (audit 1.1):** music the game is not playing is now freed from memory (it keeps only the current track, the tracks it needs and the main theme), and this also runs 1.5 s after you return to the hub. This lowers the chance of the app being closed by the phone after many stages.
- **Save backup (audit 1.4):** the game keeps a second copy of your save (updated at most once a minute). If the main save is damaged, it loads the backup and shows a message instead of starting a new save; the damaged copy is kept for support. If the phone is out of storage, you now see a warning instead of losing progress silently.
- **Auto-pause (audit 4.1):** switching apps, locking the screen or minimising during a run now opens the pause menu. Pausing also stops boss and monster moves that slide them (warps, dashes), so they no longer keep moving while paused.
- **Monster reset (audit 2.2):** reused monsters forget their old side-quest paths and states, so they no longer walk to an old target or flee for no reason. Red dash warning lines no longer stay on screen after a wave is cleared.
- **Stage loading (audit 1.9):** when two art loads overlap, the loader now returns to its normal speed correctly afterward.
- Test: `tests/audit-fixes-83126.test.cjs`.

# Previous delivery: v8.3.125 — Owner audit picks: softer boss contact, faster first stage load, Sesame line voiced

- **Boss/miniboss contact (owner pick):** touching a boss or miniboss now gives 1.0 s of safety (was 0.48 s) and pushes you ~94 px away (was ~31 px), so you can no longer be hit again and again while stuck to a boss. Damage per touch and normal monsters are unchanged.
- **Faster first stage entry (owner pick):** stage artwork now loads up to 12 files at once (was 4). In a headless test the first Chapter 2 entry of a session went from ~48 s to ~17 s of art loading.
- **Sesame comic voiced (order A36):** Ruby now reads the last shot of Sesame’s "A Friend Returns" scene, like the other heroes. The s01 line the audit flagged is not needed — that scene is no longer shown anywhere.
- Test: `tests/owner-audit-83125.test.cjs`.
