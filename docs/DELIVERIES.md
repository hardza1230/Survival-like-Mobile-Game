<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.168 — Art orders 113–116: special monsters, death poses, Greed and Oath art

- Delivery `asset-delivery/orders114-116-113-115` merged (55 files, all MANIFEST sha/bytes match). Packed WebP: `scripts/pack-deaths113.py` (13 · 630 KB), `pack-special114.py` (9 · 464 KB), `pack-foes116.py` (22 · 1.06 MB), `pack-greed115.py` (11 · 306 KB; icons 128, HUD 36, VFX luminance alpha). Stage-lazy (`sp114_`/`fo116_`/`gr115_` → stage), never boot.
- Order 114: Fog Wraith (`fogWraith` · 72 px), Golden Thief (`tickThief` · 100 px, plays `sp114_gold_thief_escape` instead of death when it gets away), Shadow Twin (`bossTwistShadows` · 100 px, shadow aura kept).
- Order 116: Commander, Juggernaut (130 px), Splitters + split minis, Mine Layer + sugar-mine sprite (speeds up and reddens in the last 0.8 s), Fortress tanks as Shield Bearers, Escort-the-Wisp raiders, Hunger Crack crawlers (not the Abyss Brute).
- New `specialFoeArt(e,key,px,ok)`: overlay with `artFollow` when the texture is loaded, otherwise loads it and dresses the foe if it is still the same spawn; no art = old tint. Hitbox, HP, speed and rewards unchanged.
- Order 113: 13 death sheets registered as `<walk key>_death`; `artFollowWant` loads missing attack/death sheets when an overlay is attached (retry after 10 s).
- Order 115: Greed and Oath cards use `iconKey` art; HUD "Greed ×N" gets a small icon; taking Greed plays `gr115_fx_greed_take`; an Oath plays the seal and keeps an aura on the player until the run ends (`oathAura` / `oathAuraClear`). Greed icons load with stages from C1-2; Oath art once the Oath is unlocked.
- Not done yet (code-only items in order 113): Hunt tutorial hunter art and the rest of the Abyss Brute poses.
- Docs: order 117 (situation card faces, 50 cells) written earlier today. Test: `tests/art-113-116.test.cjs`.

# Previous delivery: v8.3.167 — Graphics memory phase 2: lobby art, unused art, mission and boss art

Owner 16 Dec 2026 picked all three phase-2 options:
- **Lobby art freed on stage entry:** `texFreeLobby` frees hub, other chapters' covers, nav button and dead transition art (keeps `vfx_poof`, `tile___tutorial`, the cover of the chapter being played). `texLobbyBack` reloads it on the victory/summary/defeat screens; the hub reloads missing art before drawing (`lobbyMissing`, 300 ms soft wait).
- **Unused art not pinned:** `stageRunSkip` — C1-5 enemies/boss/story art outside C1-5, `bg1` outside C1-1, Grandma recipe VFX with no recipe equipped, the disabled transition curtain, Feast/Mini Jelly outside endgame. Already-decoded copies are freed on entry. Endgame keeps everything.
- **Mission art when near use, freed after use:** `MISSION_TEX_FAM` prefix table. After the deal, families that cannot start this run are freed (`texMissionFree`); 8 s after a mission ends its family is freed when no later wave card, unfinished side object, stack pool mission or running mission still needs it. `missionTexNeed` reloads a family for a reroll, stack or wave mission.
- **Victory art + boss body late:** `sc44_background/frame` and the boss body sheets (`boss{n}`, `boss_ink816_boss{n}`, `c3_boss`) load from the last wave (`texLateLoad`); `spawnFinalBoss` waits for them up to 5 s (`texBossGate`, `TEX_BOSS_WAIT_MS`). Boss attack VFX stay pinned (the miniboss shares them).
- `texEvict(pred,budget,force,{core:true})` can now free class-less art.
- **Bug:** stacked side missions could still roll cut missions (Creeping Roots, Last Light) — `stackPick` now skips `MISSION_CUT`.
- Measured on a 4 GB budget (bots): C2-5 531 → 434 MB, C3-3 ~530 → 382 MB decoded textures, no errors.
- Tests: new `gpu-phase2-83167`; `perf-vram-8368` updated.
