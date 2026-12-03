<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.82 — Story replays play like the first time

- Owner (3 Dec): replays of cleared Story stages (C1–C3) used the old survival rules from v6.0.31 — fill a kill meter, Bounty missions every 50–70s, miniboss at half, boss when full — made when missions were the main goal. Missions are side missions now, so replays use the same Continuous Combat as a first clear.
- Replay = first play: waves with Combat Situations, side missions on the map, miniboss, boss twists, Gold Wave, wave-based rewards (no more fixed 200 Sugar budget). Run Trait unchanged.
- Kept from old replays: side missions run their full version (not halved: e.g. Hunger’s Mouth 90s with Hand of the Hunger, Frozen Pantry 100s with refreeze) via `_storyReplay`; random events (Treasure Room / Sugar Shrine / Rare Elite / Merchant) every 60–90s (`REPLAY_EV_MIN/MAX`); the pre-boss story panel is skipped.
- Old meter run (`startReplayRun`) only remains behind `?combat83=0`. Delve unchanged.
- Test: `scripts/check-story-replay-8382.mjs`; `tests/c1-situations-8312` updated. Headless probe on C1-2/C1-4/C2-2 replays: 0 errors.

# Previous delivery: v8.3.81 — Delve as fun as Story: Situations, Streak, Risk, Shrine, special nodes, Pinnacle Guardian

- Owner's 6-point Delve plan (3 Dec). Delve used to switch off Combat Situations, Gold Waves and Boss Twists (`recipeMode`) — now on:
  - Combat Situations start at 20/45/70% of the Hunger meter (`DELVE_SIT_AT`), all rarities allowed, Mythic weight ×2 from Floor 10 (`DELVE_MYTHIC_DEPTH`); no side objects or random patterns in Delve.
  - Boss Twists run on the Delve boss (shallow floors borrow the Chapter 2 set). Gold Wave rolls once per node (5%); Delve mission Sugar ×2 while golden.
- 🔥 Delve Streak (`Save.data.delveStreak`): +1 per node cleared in a row, +15% per step up to 5 (+75%) to Sugar, Glaze/Icing drop chance and a gear tier-up chance. Dying or leaving a node resets it (`delveLive` flag also catches app kills).
- Risk Modifiers (Delve panel, toggle 0–3, saved): 💨 Frenzy (foes +25% speed → +30% Sugar & Glaze) · 👥 Twin Elites (elites spawn in pairs → +40% Epic/Legend chance) · 💔 Glass Cannon (−25% HP, +20% damage → +35% Thread & EXP).
- ⛩️ Delve Shrine: after the Starting Relic, pick 1 of 3 for the node — Support Overdrive (support CD −40%), Chain Detonation (slain foes burst for 35% of their HP), Hyper Reach (+45% range, +20% move).
- 4 special nodes (rolled from part of the old "normal" range; other room types unchanged): 🔷 Glaze Vein (foes +30% HP · 💎×2 👑×1), ⚔️ Boss Gauntlet (no swarms · 3 champions then the boss · Rare + Epic gear), 🌫️ Deep Delirium (the fog mission re-arms all node long), 🎰 Golden Vault (rare, Floor 6+ · golden foes, Piñata/Caravan situations · Sugar 150+20×floor + 3 gear).
- ✦ Pinnacle Guardian on every floor divisible by 5 (Pinnacle art, HP ×1.8); Boss Floors 10/20/… keep their own bosses. Each clear: 👑×1 + Epic (Legend from Floor 10) gear; first clear gives a 🏅 badge (count shown in the Delve panel).
- Test: `scripts/check-delve-plus-8381.mjs` · nightly bots now also play the 4 new rooms.
