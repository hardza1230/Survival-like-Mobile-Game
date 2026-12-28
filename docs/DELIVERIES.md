<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.250 — Five Dreams
Owner (28 ธ.ค.): keep the code-drawn map look and build the next nightmares from existing stage art. Choices: the four rules as proposed, bosses use their Story moves in sets, all four in one release.
- **New dreams:** Rootmother’s Bud (C2-1), Mycelium Behemoth (C2-2), Chronobloom Orchid (C2-4), The True Rootmother (C2-5). Hornet Queen unchanged. `DREAM_LOOK` gives each its own floor, wall, rim, hanging roots or vines, props and sky.
- **Rules** (`DREAM_RULES`): Regrowth 25% seeds, 6 s, hatch at half HP · Fading Light 420 → 170 px in 30 s, foes outside +25% speed · Echo 3 s behind, 8% HP · All at Once = Regrowth, Fading Light, Echo, then Starving at the boss.
- **Boss sets:** `BOSS_SETS` + `comboMove`: 3 moves, tired 2 s, +25% damage. Only inside Dream Gate; the four bosses are unchanged in Story.
- **Same difficulty:** foe HP, foe damage, boss HP and boss damage are matched across the five dreams (`DREAM_BASE`).
- **Numbers picked by the AI:** seed EXP 50% of a foe · light +30 px per kill, +120 Elite, +60 nectar · Echo at most once per 1.5 s and never lethal · nectar outside Starving only from Elites, side rooms and every 8 s at the boss.
- **Fix:** the safe bubble and sweep gap of boss moves always land on the island.
- **Story outline (not built):** `docs/STORY_ROUTE_OUTLINE.md`.

# Previous delivery: v8.3.249 — Boss Music Pool
Owner (28 ธ.ค.): 15 uploaded boss tracks + the old ones in one random pool for bosses and minibosses; the 190 MB app cap is lifted.
- **Pool:** `BOSS_BGM` 36 tracks (15 new, 6 old boss themes, 15 old miniboss themes). `BossBgm` picks per stage; miniboss and boss differ, the last 12 picks are skipped (kept in localStorage), a second miniboss gets a new track.
- **Packing:** `scripts/pack-boss-pool.py` takes a 77–98 s part of each track, loops it on matching sound with a crossfade, evens loudness to about -14 LUFS, MP3 128k. Full tracks would need up to ~150 MB RAM each. Masters: `assets/incoming/boss_pool_dec28`.
- **Loudness:** quieter old tracks are lifted, louder ones lowered (`BossBgm.g`).
- **Memory:** pool tracks are no longer loaded in the background, only the two picked ones.
- **Size:** app 208.5 MB; `check-app-size.mjs` only reports. Check the Play upload size before the next AAB.
