<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.194 — No more endless invulnerability

- Bug (owner, phone): Yuzu stood on the C1-5 boss and never died. Not Yuzu and not the boss: three Combat Situation hazards (Spore Bloom, thorn wall, Shrinking Arena) passed the map position as the invulnerability seconds, so one hit at x=1500 gave 1,200 s. It also carried into the next stage (owner run: C1-5 boss 244 s and all of C2-1 without a hit). In the code since v8.3.23.
- Reproduced in the real game: one spore hit gave 720 s before, 0.4 s now.
- Fix: the three hazards send .5 s; `hurtPlayer` uses the normal .5 s for anything outside 0–1 s; every stage starts with no leftover invulnerability.
- Same mistake with angles in boss lane/arena attacks (0–2.5 s, or none and repeated hits): now the normal .5 s.
- Placeholder boss / miniboss / Elite art (only when the real art did not load) uses its own hitbox; it was shifted off the body.
- Balance note: runs that felt easy because of this bug will now be harder. Test: `stuck-iframe-83194`.

# Previous delivery: v8.3.193 — Google sign-in returns to the game

- Bug (owner, phone): tapping a Google account kept loading. Server logs showed Google finished in 4 s but the app never received the result: Chrome did not follow the redirect straight into the app.
- Fix: Google now returns to our web page, which opens the app by itself and shows a “Back to Mochi Mayhem” button. Sign-in started in a browser is unchanged.
- A failed sign-in now says so (it could say “Signed in” before), and every result is recorded (`login` event: ok / no_return / error).
- Code: `index.html` (top script), `LOGIN_RETURN_URL`, `Cloud.watchReturn` (src/09), `Cloud._onLoginFail` (src/20). Test: `login-return-83193`.
