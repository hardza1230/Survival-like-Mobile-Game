<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.257 — Satisfying Hits
Owner (28 ธ.ค.): make hits, explosions and boss kills feel satisfying (A to E), visual only, with new ElevenLabs sounds.
- **Knock-out flight:** foes killed by a critical hit, an explosion or a Unique fly 140–260 px, bounce off walls up to twice and burst (at most 12 at once, 6 on a slow phone).
- **Explosions:** a 60 ms pull-in, a white flash, then a push of 40 px on small foes (never Elites, minibosses or bosses). Chained explosions rise in pitch.
- **Short scenes:** story boss about 2 s, miniboss a quarter second hold and a burst, and a 0.9 s full-screen hero on the first Unique of each stage. Tap skips. Settings › Short Scenes turns them off.
- **Wave end:** ordinary foes that are left pop from near to far within 0.8 s and the next way bursts open. They give no kills, EXP or loot. Elites, minibosses and mission foes stay.
- **Vibration:** critical hits on Elites, minibosses and bosses 15 ms, miniboss kill 40 ms, boss kill pattern. Settings › Vibration. The installed app needs a new APK for the permission.
- **Sounds:** order A45, 13 files, `eleven_text_to_sound_v3`.
- **Numbers picked by the AI:** flight time, slow-phone caps, chain window 0.45 s, 0.25 s gap between crit vibrations, volumes.

# Previous delivery: v8.3.256 — One Room per Wave
Owner (28 ธ.ค.): themed maps for C1-3 to C1-5, one room per wave, the finished order 129 monsters, Taro sparks that bounce off the stage, one shared side mission pile, and no Shrine Blessing.
- **Stage maps C1-3, C1-4, C1-5:** L-shaped factory with a moving belt (30% faster only when walking with it) and a chili room · straight ice prison with four cells and ice doors that shatter · a path that circles into the oven in the middle.
- **One wave, one room (C1-1 to C1-5):** every map now has 6 rooms: wave 1, wave 2, miniboss, wave 4, wave 5, boss (was 4). Finishing a part opens the next way. Wave time, foe counts and stats are unchanged.
- **Order 129 complete (41 of 41 sheets):** C3-5 has its own six monsters and eleven C2-3/C2-4 monsters have new art and names. Size, hitbox and stats are unchanged. Memory Book kills and Codex levels stay (`BEST_OLD_SLUG`).
- **Taro Spark:** sparks bounce off the walls of the map, or the edge of an open arena, instead of the screen edge (`taroBounceShape`).
- **Side missions:** one shared pile with equal odds (home stage ×2 and stage-only cards are gone, so Escort and Vault can appear later too). A stage that has not been cleared yet always deals its own new missions, then they join the pile. Atlas ranks still raise a card's odds.
- **Removed:** the Sugar Shrine and its Shrine Blessing buff, both the stage visit in wave 2 and the random event on replays and in Delve. Hollow Shrine (pick 1 of 3 in Delve) is a different feature and stays.
- **Numbers picked by the AI:** room sizes and positions, belt speed, 3 guards per foe cell, cell contents, room names.
