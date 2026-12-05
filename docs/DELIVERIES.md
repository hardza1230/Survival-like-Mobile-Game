<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.100 — Fresh-play fixes: stuck Next, story skip, hero reveal, boss music

Owner restarted the game (5 Dec) and reported 9 items. This release fixes 5, writes 1 audio order, answers 1; 2 wait for the owner.
- **#8 Stuck "Next" after C1-2:** the "new app version" popup opened at the same time as Ruby's notification question. It took the tap zones but was hidden under Ruby, so Next did nothing. Now only one shows at a time: the APK popup waits while Ruby or the Login calendar is open (`showApkUpdate` busy check, `storeShowLoop`), Ruby waits while the APK popup is open (`rubyGuide`), the Login calendar waits too (`loginPopup`), and the notification question is not marked as asked while it waits (`lobbyNotifyAsk`).
- **#1 Story skipped by fast tapping:** each story page must stay 1.2 s before a tap moves on (`CINE_TAP_MIN_MS`, `cs.shownAt`). The Skip button still works.
- **#2 Hero reveal looked like a placeholder:** after picking the first hero, the reveal now shows the hero card art (`card_<hero>`, already loaded by the pick screen); the code silhouette stays only as a fallback.
- **#9 Rewards at C1-1:** Daily Quests, Achievements and the Login calendar open after C1-1 (`FEATURE_OPEN` rewards/daily/achievements 2 → 1).
- **#7 Boss music quality:** the 5 boss themes (Gates of the Calamity, Skyfall Sprint, Skyfire Pursuit, Endgame boss, Expedition boss) are restored to their original delivered files (~80–85 kbps stereo instead of 48 kbps; +1.8 MB) and are exempt from recompression (`KEEP_HQ` in `scripts/compress-assets.py`).
- **#3 Audio order A31:** new Strawberry shot / bounce and a cute level-up sound (`docs/audio_orders/A31_MOMO_SHOT_LEVELUP.md`, 7 files).
- **#4** Changing the Main hero already exists (Heroes → tap a hero → ★ Set as Main, v8.3.89).
- Waiting for the owner: #5 (which moving circle) and #6 (which kind of extra monster mods).
- Test: `tests/batch-83100.test.cjs`; `journey-8396` and `rewards-hub` updated for Rewards at C1-1.

# Previous delivery: v8.3.99 — Game feel: Unique nudge and punch, clearer boss warnings

Owner picked 3 game-feel items from the in-stage review (5 Dec). Real Story data: the Unique sat ready but unused ~108 s per cleared stage; bosses cause most deaths (C1-1 boss hits take up to ~45% HP).
- **Unique ready:** brighter ready ring (3 px). After 10 s ready and unused, the button bounces, a ring bursts out and a soft cue plays; at most once per 20 s (`UQ_NUDGE_*`, `uniqueNudge`). Not in the tutorial or while paused.
- **Unique cast punch:** every cast gets a 60 ms hit-stop, a light shake and a 6% zoom-in for ~0.35 s (`uniquePunch`, `_uqZoom` in `applyMainZoom`). At most once per 3 s; low VFX / reduced motion skips the zoom; the shake follows the Shake setting.
- **Boss warnings (Story only):** AoE circles (`spawnHazard`) and charge lanes (`chargeTelegraph`) wait 0.2 s longer (`STORY_TELE_ADD_MS`, `teleMs`); Delve / Rift / Boss Rush / Pinnacle are unchanged. Circles are darker with a thicker rim; charge lanes start brighter. Boss HP and damage are unchanged.
- Test: `tests/feel-8399.test.cjs`.
