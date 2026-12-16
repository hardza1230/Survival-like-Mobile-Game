<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.167 — Graphics memory phase 2: lobby art, unused art, mission and boss art

Owner 16 Dec 2026 picked all three phase-2 options:
- **Lobby art freed on stage entry:** `texFreeLobby` frees hub, other chapters' covers, nav button and dead transition art (keeps `vfx_poof`, `tile___tutorial`, the cover of the chapter being played). `texLobbyBack` reloads it on the victory/summary/defeat screens; the hub reloads missing art before drawing (`lobbyMissing`, 300 ms soft wait).
- **Unused art not pinned:** `stageRunSkip` — C1-5 enemies/boss/story art outside C1-5, `bg1` outside C1-1, Grandma recipe VFX with no recipe equipped, the disabled transition curtain, Feast/Mini Jelly outside endgame. Already-decoded copies are freed on entry. Endgame keeps everything.
- **Mission art when near use, freed after use:** `MISSION_TEX_FAM` prefix table. After the deal, families that cannot start this run are freed (`texMissionFree`); 8 s after a mission ends its family is freed when no later wave card, unfinished side object, stack pool mission or running mission still needs it. `missionTexNeed` reloads a family for a reroll, stack or wave mission.
- **Victory art + boss body late:** `sc44_background/frame` and the boss body sheets (`boss{n}`, `boss_ink816_boss{n}`, `c3_boss`) load from the last wave (`texLateLoad`); `spawnFinalBoss` waits for them up to 5 s (`texBossGate`, `TEX_BOSS_WAIT_MS`). Boss attack VFX stay pinned (the miniboss shares them).
- `texEvict(pred,budget,force,{core:true})` can now free class-less art.
- **Bug:** stacked side missions could still roll cut missions (Creeping Roots, Last Light) — `stackPick` now skips `MISSION_CUT`.
- Measured on a 4 GB budget (bots): C2-5 531 → 434 MB, C3-3 ~530 → 382 MB decoded textures, no errors.
- Tests: new `gpu-phase2-83167`; `perf-vram-8368` updated.

# Previous delivery: v8.3.166 — Creeping Roots removed, free graphics memory during play

Owner 16 Dec 2026:
- **Creeping Roots removed from the game:** added to `MISSION_CUT`, taken out of `MISSION_HOME`, `LEAGUE_MISSIONS`, the C2–C3 side deck and C2-3 Nectar Hive (now hunt/purge/capture with no lead mission). `crSetup`/`crTick` stay in code, never called. Art order 116 drops Root Crawler (21 files).
- **"Graphic ran out of memory" during play:** measured with bots on a 4 GB-phone budget. C2-5 and C3-3 hold about 530 MB of decoded textures (Android budget 340 MB), and nothing was freed during a run (only in menus or after a failed load). New `texRunTick`: every 10 s in play it marks on-screen textures as recently used, and when over `TEX_BUDGET_MB` frees textures that are not on screen, not pinned to the stage and not hub art, down to 90% (`TEX_RUN_EVERY`, `TEX_RUN_TARGET`); new loads keep the 20 s shield. Bots: 46 textures freed per run, no errors. The stage-pinned set itself is about 450 MB, so phase 2 needs the owner's choice.
- Tests: `owner-batch-83165` extended; `special-picks`, `sig-missions` updated.
