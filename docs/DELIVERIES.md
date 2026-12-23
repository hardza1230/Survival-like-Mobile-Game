<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.192 — Rankings fully off

- The Rankings tab has been hidden since v8.2.54, but the lobby still tried to send the player’s name and scores to a table that does not exist. With `RANKING_ON=false` nothing is sent any more.
- Unchanged: Login, Daily and Awards tabs, cloud save, Delete Account.
- To bring Rankings back: create the table (`docs/sql/leaderboard.sql`), add server-side score checks, set `RANKING_ON=true`.
- Code: `Board.submit` (src/09). Test: `leaderboard`.

# Previous delivery: v8.3.191 — Delete Account

- **Settings → Account → Delete Account** (Google Play rule). Tap 3 times, like Reset progress. Signed in: deletes the account, cloud save, play stats and old problem reports of this device. Not signed in: the row reads **Delete My Data** and deletes the device’s stats and progress.
- The server deletes first. If it fails or the phone is offline, nothing is wiped and a message says so.
- `privacy.html`: explains the button, email stays for players without the app, the removed 🐞 button is no longer mentioned.
- Needs the Supabase function in `docs/sql/delete_my_account.sql` **before** going live.
- Unchanged: Sign out, Reset progress, saves and gameplay.
- Code: `Cloud.deleteAccount` (src/09), `deleteAccount` + `buildSettings` (src/21). Test: `delete-account`.
