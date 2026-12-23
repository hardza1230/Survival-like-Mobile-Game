<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.193 — Google sign-in returns to the game

- Bug (owner, phone): tapping a Google account kept loading. Server logs showed Google finished in 4 s but the app never received the result: Chrome did not follow the redirect straight into the app.
- Fix: Google now returns to our web page, which opens the app by itself and shows a “Back to Mochi Mayhem” button. Sign-in started in a browser is unchanged.
- A failed sign-in now says so (it could say “Signed in” before), and every result is recorded (`login` event: ok / no_return / error).
- Code: `index.html` (top script), `LOGIN_RETURN_URL`, `Cloud.watchReturn` (src/09), `Cloud._onLoginFail` (src/20). Test: `login-return-83193`.

# Previous delivery: v8.3.192 — Rankings fully off

- The Rankings tab has been hidden since v8.2.54, but the lobby still tried to send the player’s name and scores to a table that does not exist. With `RANKING_ON=false` nothing is sent any more.
- Unchanged: Login, Daily and Awards tabs, cloud save, Delete Account.
- To bring Rankings back: create the table (`docs/sql/leaderboard.sql`), add server-side score checks, set `RANKING_ON=true`.
- Code: `Board.submit` (src/09). Test: `leaderboard`.
