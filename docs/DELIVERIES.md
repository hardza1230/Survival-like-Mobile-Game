<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.191 — Delete Account

- **Settings → Account → Delete Account** (Google Play rule). Tap 3 times, like Reset progress. Signed in: deletes the account, cloud save, play stats and old problem reports of this device. Not signed in: the row reads **Delete My Data** and deletes the device’s stats and progress.
- The server deletes first. If it fails or the phone is offline, nothing is wiped and a message says so.
- `privacy.html`: explains the button, email stays for players without the app, the removed 🐞 button is no longer mentioned.
- Needs the Supabase function in `docs/sql/delete_my_account.sql` **before** going live.
- Unchanged: Sign out, Reset progress, saves and gameplay.
- Code: `Cloud.deleteAccount` (src/09), `deleteAccount` + `buildSettings` (src/21). Test: `delete-account`.

# Previous delivery: v8.3.190 — Ruby’s new mission lines

- **Audio order A42** made with ElevenLabs (same Ruby voice, `eleven_v4`, 3 takes per line): the Grandma’s Pot tip and short reminder, and the Hunger’s Mouth tip. They were silent since v8.3.187.
- Every take was checked with speech-to-text (all words match). Shipped takes: Pot tip 1, Pot short 3, Mouth 2 · 32k mono 24 kHz, about −20.4 LUFS like the A30 lines. The three old files are overwritten.
- Unchanged: all text, other voices and gameplay.
- Code: `scripts/generate-audio-a42.py`, `scripts/pack-audio-a42.py`, `src/05` `A07_CATALOG`. Test: `ruby-a09-voice`.
