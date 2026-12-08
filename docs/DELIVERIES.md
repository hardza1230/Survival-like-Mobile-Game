<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.125 — Owner audit picks: softer boss contact, faster first stage load, Sesame line voiced

- **Boss/miniboss contact (owner pick):** touching a boss or miniboss now gives 1.0 s of safety (was 0.48 s) and pushes you ~94 px away (was ~31 px), so you can no longer be hit again and again while stuck to a boss. Damage per touch and normal monsters are unchanged.
- **Faster first stage entry (owner pick):** stage artwork now loads up to 12 files at once (was 4). In a headless test the first Chapter 2 entry of a session went from ~48 s to ~17 s of art loading.
- **Sesame comic voiced (order A36):** Ruby now reads the last shot of Sesame’s "A Friend Returns" scene, like the other heroes. The s01 line the audit flagged is not needed — that scene is no longer shown anywhere.
- Test: `tests/owner-audit-83125.test.cjs`.

# Previous delivery: v8.3.124 — Audit fixes: post-boss music, entry sounds on slow loads

- **Post-boss music:** after a post-boss story scene, the game no longer brings the boss battle track back for ~3 s over "Boss Down!" — it returns straight to the stage track.
- **Entry sounds warm up early:** the opening scene, first stage-entry curtain and login sounds (19 small files, ~200 KB) start loading 0.6 s after the title screen appears, so their first play is not silent on a slow connection.
- **Audit (headless, bug-finding only):** no missing files (3,731 checked), no 404s, no code-made sounds, every menu screen shows real art, comic music and voices match their scenes. Open owner decisions are listed in `docs/STATUS.md` (boss contact damage, 2 missing voice lines, first stage entry load speed).
- Test: `tests/av-audit-83124.test.cjs`.
