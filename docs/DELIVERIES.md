<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.249 — Boss Music Pool
Owner (28 ธ.ค.): 15 uploaded boss tracks + the old ones in one random pool for bosses and minibosses; the 190 MB app cap is lifted.
- **Pool:** `BOSS_BGM` 36 tracks (15 new, 6 old boss themes, 15 old miniboss themes). `BossBgm` picks per stage; miniboss and boss differ, the last 12 picks are skipped (kept in localStorage), a second miniboss gets a new track.
- **Packing:** `scripts/pack-boss-pool.py` takes a 77–98 s part of each track, loops it on matching sound with a crossfade, evens loudness to about -14 LUFS, MP3 128k. Full tracks would need up to ~150 MB RAM each. Masters: `assets/incoming/boss_pool_dec28`.
- **Loudness:** quieter old tracks are lifted, louder ones lowered (`BossBgm.g`).
- **Memory:** pool tracks are no longer loaded in the background, only the two picked ones.
- **Size:** app 208.5 MB; `check-app-size.mjs` only reports. Check the Play upload size before the next AAB.

# Previous delivery: v8.3.248 — Accessories for Every Outfit
Owner (28 ธ.ค.): hats, cheeks, glasses and neck items must work with outfits. Choices: neck on all 12 outfits, hats go over outfits that already have headwear.
- **Cause:** the Wardrobe model switched to Everyday on every accessory tab, so outfits looked locked. It now keeps the worn outfit; Everyday is used only for shirts and shorts.
- **Neck slot** opened: `wearOk` allows all of `COS_WEAR_SLOTS`. Full-body art reuses `COS_NECK` (faces line up across outfits); the neck texture is cached per outfit.
- **In a stage:** `neckAt` takes the head-to-neck distance of the matching Everyday frame, turned and scaled with the head. No new art.
- **Hats over headwear:** `SKINS.no` removed (Sakura, Snowflake, Pastry Chef, Starlight, Summer, Moon Rabbit). Summer Splash also takes glasses, its sunglasses sit on the hat.
