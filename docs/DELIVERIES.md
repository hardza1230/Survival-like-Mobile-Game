<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.101 — Elite affixes: 8 kinds of special elites

Owner chose "Elite มีคุณสมบัติ" with all 8 kinds (5 Dec, item #6 of the fresh-play batch).
- **8 affixes** (`ELITE_AFFIXES`, numbers in `ELITE_AFX`, src/00): ⚡ Swift +40% speed · 🛡️ Armored takes −30% damage · 💥 Volatile explodes 0.8 s after death behind a warning ring (15% of the player's max HP) · 🩸 Vampiric heals 15% when it hits you · 🫧 Splitter splits into 2 small foes · 🧊 Frost aura (120 px) slows you 25% · 🔰 Warden gives nearby mobs a 20% shield every 6 s · ☠️ Toxic leaves poison pools.
- **Where:** Story C3 25%, C4+ 40%, Delve 50% (depth 15+ gets 2 affixes). C1–C2 never (no extra load for new players). Only regular wave elites roll; special elites (Rare, Feast, Thief, objectives) stay as they were.
- **Readable:** name tag above the head and a coloured ring under the body, drawn by code (no art needed). Tags clear when the elite dies, at run start and on returning to the menu.
- **Harder = better reward:** +50% XP per affix and elite drop chance ×(1 + affixes).
- Code: `eliteAffixRoll/Apply/Tick/Absorb/OnHit/Death` (src/28), hooks in `damage`, `touchEnemy`, `killEnemy`, `spawnElite`/`spawnEnemy` pool reset, player speed (`_afxSlowT`), `_delveRun.depth`.
- Test: `tests/elite-affix-83101.test.cjs`.

# Previous delivery: v8.3.100 — Fresh-play fixes: stuck Next, story skip, hero reveal, boss music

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
