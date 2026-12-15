# Current checkpoint — v8.3.162 (2026-12-15)
Deploy branch `claude/vampire-survival-mobile-game-yo9e8w` = v8.3.162, Pages live. v8.3.159–162 (14 Dec owner batches): fewer level-up cards, Mouth milestones, boss loot bomb, legend cap, Yuzu crew voices A39, timer always runs, field items from C1-2, `HERO_BASIC_DMG`, Greed cards, Cursed Oath, owner loading music. Next: owner phone feedback on hero damage / Greed numbers; art order 113 when delivered. Docs refreshed 15 Dec (HANDOFF_NEXT_AI current block, STATUS, PROJECT_SUMMARY_TH, audio rule: owner-supplied audio allowed).

# v8.3.148 — Side Mission Art Pack C
Base 9291b3fc. Source 03–05, 11, 21, 23–24. Rebuild with node scripts/pack-side-c.cjs and sharp 0.35.5. Preview in docs/art_orders/side_c_preview.webp. Tests in hunger-rift111-art and grandma-card. 356 checks and 12 browser suites passed. Android www 174.483 MiB. Phaser WebGL and Canvas checked 56 frames, plate popup, aisle boundaries and cleanup. Phone QA in STATUS.md remains open.

# v8.3.147 — Side Mission Art Pack B
Base 40bc679c. Regenerate assets/art/side_b with scripts/pack-side-b.cjs using sharp 0.35.5. Preview in docs/art_orders/side_b_preview.webp. Source 04–05, 11, 23–24. Regression coverage in hunger-rift111-art.test.cjs. 356 checks and 12 browser suites passed. Android www 174.2155 MiB. Phaser Canvas checked all 152 packed frames, overlay cleanup, gate poses and body geometry. Verify cold loads and FPS on Android. Pack C covers environments and VFX.

# v8.3.146 — Side Mission Art Pack A
Base 52b291b2. Original assets in scripts/pack-side-a.cjs and assets/art/side_a. Source 03–05, 20–21, 23–24 and tests/hunger-rift111-art.test.cjs. 356 checks and 12 browser suites passed. Android www 173.551 MiB. Phaser checks on four portrait viewports passed with icons and fallback. Verify mobile readability and resume after deployment. Boss variants and environments remain separate.

# v8.3.145 — Side Mission Rework Phase 3
Base d1d3f776. See SIDE_MISSION_REWORK_PLAN.md for tuning and STATUS.md for phone QA. Source in 10–11 and 21–25, 28–29. Regression coverage in hunger-rift-83132.test.cjs. 356 checks and 12 browser suites passed. Android www 173.506 MiB. Synthetic Phaser checks at 320×568, 360×640, 390×844 and 430×932 for board, enchant and jewel choice. Verify Android device saves and Play delivery after deployment.

# v8.3.144 — Side Mission Rework Phase 2
Base 1132cea3. Check SIDE_MISSION_REWORK_PLAN.md for scope, save and tuning. Shared gates and wallet, Hunt variants, Crack, Kitchen including persistent oven parts. 356 contracts and 12 browser suites passed. Android www 173.495 MiB. Phaser gate and oven smoke checks passed at 320×568, 360×640, 390×844 and 430×932. Check balance, touch, save reload and lower-end device performance. No Phase 3 systems.

# v8.3.143 — Side Mission Rework Phase 1
Base c4161320. See SIDE_MISSION_REWORK_PLAN.md §11. Herald Hex Orbs and Vault/Trial stack penalties, preview, cleanup and payout guards. Browser popup smoke checks at 320×568, 390×844 and 430×932. 356 checks and 12 visual suites passed. Android www 173.4834 MiB. Device balance, touch and audio checks pending. No Phase 2 content.

# v8.3.142 — Pre-Phase 1 asset audit
Base 0f6d159b. Android www 173.48 MiB excluding reviews. Keep the Pages build without --android. See ECRS.md and asset-review-8.3.142.csv for usage and scaling candidates. Verify both login button states, animations and News on device. Play download size is pending. Phase 1 has not started.

# v8.3.141 — Side mission follow-up
Base b2df34f2. Fixed failed-load cancellation and duplicate retry taps for Rift and Ember, showed both Story counters. No balance changes. npm run check passed all 356 commands. All 12 Chromium UI suites passed. Minified web payload 175.6 MB. Device QA pending for Back, Retry, and HUD on short screens.

# v8.3.140 — 2026-12-11
Merged Herald, Mouth and Cinder Maw (f1cf969) into 977f853. Both wallets progress in Story. All 356 checks passed in batches with source assets checked out per test, 12 Chromium UI checks passed, build 176.6 MB. Next verify Event routes, retry and combat on device.

# Current checkpoint — Art order 111 source delivery (2026-12-09)
# Current checkpoint — Frozen Pantry jar touch v8.3.138 candidate (2026-12-09)

Base 3c69e8730be1617736bc1f41c528c10cb5143544, includes Talent fix. For stacked Pantry, the button resolver read _stack.sig rather than _stack.S; taps now enter via stackRun and the HUD target tracks resize. Verified primary/stacked/hidden/expired input and regression tests, device QA pending. No Support changes or deployment.

# Current checkpoint — Talent lesson v8.3.137 candidate (2026-12-09)

Base f1cf969281681bc415ac9ae789bfe905e30fc762. The C1-3 lesson now uses explicit affordance, applies starter TP before building the Upgrade closure, focuses the real button and never blocks navigation. Tested the production menu touch handlers at simulated short portrait size, previously invested and skipped saves. Real handset QA still needed; no public deploy or Closed Test change.

# Current checkpoint — Cinder Maw v8.3.136 furnace king candidate (2026-12-09)

Base cdcad1b (v8.3.133), branch asset-delivery/art111. Delivered 14 PNGs under assets/incoming/hunger_rift111, with manifest, prompts and QA. Verified sprite grids, true alpha and black backgrounds, boss baselines, and four-way floor tiling. Next: pack WebP and wire Rift menu art on open, then load the selected color's boss, floor and VFX on entry. Test on a phone after integration. Source-only branch, no deployment.
# Current checkpoint — First-time player journey (v8.3.131 candidate)

Base: v8.3.130 (d85c03a03). Branch: fix/ftue-support-83131. No deploy or live DB writes.

- Preserve the first training draft and tap state across resize; ignore unusable transient sizes.
- Lead from equipping the first item to C1-2, reuse Ruby’s Support setup guide, and nudge the first cast at readiness without stopping play.
- Session-linked funnel separates the Training Ground, excludes bots and counts first Support calls across the first seven days. Before deploying, inspect the live result constraint and apply the documented SQL migration if still capped at 8 characters. Mobile checklist: B3c/B3d.

# Current checkpoint — Art order 110 source delivery (2026-12-06)

Base 6f2d73641 (v8.3.116), branch asset-delivery/art110. Delivered 7 PNG32 sheets / 42 frames in assets/incoming/support110 with exact prompts, manifest and QA. Verified 3×2 grids, black frame borders and the Cocoa terminal frame. Next: pack WebP and wire supportFightTick() with stage-lazy loading per order 110, then review on phone. Source-only branch, no deployment.

# Current checkpoint — Art order 109 source repair (2026-12-06)

Base 6f2d73641 (v8.3.116), branch asset-delivery/art109. Delivered both 720×960 PNG32 layers for Panel 3 under assets/incoming/scrollstory109, with verified SHA-256, matched height and anchors for the seven characters, two on-scene previews and a green proof. Minimum spacing is 18px. Next: pack the two existing WebP paths, update the corresponding SS99_BOX rows and manifest reference per order 109, then review the transformation on a phone. Source-only branch, no deployment.

# Current checkpoint — Art orders 106 and 107 source delivery (2026-12-04)

Delivered 19 PNG32 assets for order 106 (14 falls, 3 sprouts, 2 adaptive icon layers with owner-approved Ruby) and 11 PNG32 assets for order 107 (9 event icons, 12-frame snow and a clear-center garland). Each batch includes a manifest, actual prompts and QA. Based on v8.3.86. Source-only branch asset-delivery/art106-107; wire cinematic and weekly events per order, and keep adaptive icon integration after Closed test as planned.
# Current checkpoint — Legacy voice pacing refresh (2026-12-02)

Audited saved generation and QA records against the v8.3.67 voice catalog. No recorded eleven_v3 TTS generations. Re-recorded 28 currently catalogued lines across A08/A11/A18/A20/A22/A25/A27 with documented previous post-tempo fitting or internal pause removal. Original scripts, voice IDs and runtime keys preserved. All 84 Eleven v4 takes use natural tempo and pass source QA. Master and alternatives are in assets/incoming/audio_legacy_v4. Handoff: repack incoming masters to the manifest's existing runtime destinations and update catalog durations. Check subtitle and cue timing for combat and menu callsites. A28's natural-speed lines are already live and excluded. Audio-only delivery branch; no runtime or deployment changes.

# Current checkpoint — v8.3.67 urgent bugpack (2026-12-02)

Fixed 6 urgent bugs on top of v8.3.66 (`c888649a`):
1. Protected `UNIQUE_GEAR` from `Save.mergeFodder` (`⚡ Auto-Merge` & manual merge fodder), `gearWorseItems` (`♻ Salvage weaker`), and `Save.receiveGearInstance`.
2. Reserved `28px` (`_upBar`) in `buildGear` so the `×5 / Max` upgrade bar no longer overlaps `MODS` or set-compare text, and added tighter compact rows + `‹ / ›` pagination in `drawModCompare` so Mythic/Ancient/Divine mod rows 5–6 remain visible and craftable.
3. Fixed `gearSetCounts()` to read `Save.equippedGearItem(slot)` before `Save.data.gear[slot]`, making `gearPowerDelta`, `gearADDelta`, `▲/▼`, `⚡ Equip Best`, and `♻ Salvage weaker` count Set Bonuses accurately.
4. Updated Daily Quest `m_dig` for Mochi Garden (`GARDEN_ON`) and hooked `advanceDaily('dig', 1)` into `gardenStart` and `gardenCollect`.
5. Unlocked safe `Upgrade Gear` recommendation in `powerTips()` under `GEAR_SIMPLE` even after `enhDone = 1`, and added Support Hero `+5%` passive to `computeHeroStats()` so Power/Stats reflect the equipped Support Hero.
6. Added `tests/urgent-bugpack-8367.test.cjs` and synced core docs (`README.md`, `docs/PROJECT_SUMMARY_TH.md`, `docs/STATUS.md`) via `scripts/bump-version.mjs`.

# Current checkpoint — v8.3.66 boss banner consistency, SW cache pruning, combat Save debounce, and auto-doc sync (2026-12-01)

Implemented owner-approved round on top of v8.3.65 (`e9291fe2`):
1. Removed the 12 dead `drainPull` assignments (disabled since v6.55.2) and updated misleading pull hints across `src/10-stages-bosses-story.js`, `src/23-game-run-waves.js`, `src/28-game-combat-enemies.js`, and `src/29-game-bosses-vfx-update.js` while keeping `bossSig` durations unchanged.
2. Added `prune-assets` message handling in `sw.js` (single-window guarded) triggered 6 s after `Game.create` (`src/20-game-core-hud.js`) using `ASSET_FILE_VERSIONS` to evict stale asset hashes and retired `/assets/*?v=*` entries; added 2 s combat-only `Save.save()` debounce in `src/09-save-stats-cloud-gm.js` with immediate flush on leaving `play` (`src/29`), `webglcontextlost` (`src/30`), and page/app hide events, plus `cancelSave()` on `load`/`reset`/`adoptCloud`/`GM` transitions.
3. Refreshed `README.md`, `docs/PROJECT_SUMMARY_TH.md`, and `docs/ECRS.md` to v8.3.66 state; recorded the owner auto-doc rule in `CLAUDE.md`, `AGENTS.md`, and `.claude/skills/release/SKILL.md`; updated `scripts/bump-version.mjs` to auto-sync version and Bangkok date stamps in core docs; added `tests/polish-save-sw-8366.test.cjs`.

# Current checkpoint — A28 / A29 / A27 D audio sources (2026-12-01)

Audio-only delivery based on v8.3.64. A28 has 19 masters, including 10 Ruby A07 voice lines generated with Eleven v4 and postTempo 1.0. A29 has 41 remastered SFX keys; reference/ preserves the v8.3.64 game clips for the audition. A27 D has 3 masters in assets/incoming/audio_a27/support with a separate manifest, so the A–C manifest remains usable by the current packer. Each cue has three ElevenLabs takes, with selected master, alternates, manifests, request logs, QA and audition. The code owner can repack and wire from this delivery branch. No runtime or release changes.

# Current checkpoint — Eleven v4 voices (2026-11-30)

Updated the 26 A24 voice sources and 6 A27 first-hero selection voice sources with ElevenLabs TTS model eleven_v4 on the v8.3.59 deploy base. Every voice keeps its existing voice ID and exact script. Manifest, prompt log and QA use the new files and durations. Regenerated only speech; original SFX records and hashes were verified. Source-audio QA and the voice/delivery integration tests passed. For the next game release, re-pack the affected voice keys to 48 kbps mono, update their A07_CATALOG durations from the incoming manifests and rebuild game.js. The v8.3.59 runtime still uses the previous takes.

# Current checkpoint — Portrait-only layout and Chapter 1 arrivals

Released both changes as v8.3.7 at a4f04d70. Pages run 45768706091 and Android run 45768706094 passed. Verified the published version and game code. All 263 package checks and 12 browser checks passed. Shipped build size is 188.3 MB. The game computes a portrait viewport on wide and square touch, native and desktop windows. The canvas and loader share the same portrait frame. Android and the PWA already declare portrait. Existing touch rotation prompt continues to pause play while sideways.

Chapter 1 first-clear refills now arrive as directional packs inside the camera view and formations use the same visible, map-safe placement. The 420 ms rise is protected from damage and contact. The test covers portrait bounds, map edges and legacy flow. Browser checks exercise phone, portrait tablet, square and wide touch sizes and returning upright. Gameplay feel and hardware rotation still need phone review.

# Current checkpoint — Strict stage art + twelve-frame transition (2026-11-26)

Owner asked to investigate fallback/delayed art, wait for selected-stage artwork behind a loading screen, and create a twelve-frame transition. Released v8.3.6 on both feature/gameplay-overhaul-v83 and claude/vampire-survival-mobile-game-yo9e8w, from production df01e7a6. Original built-in ImageGen atlas delivered to assets/incoming/loading_transition836 (1448×1086, 4×3, 12 cells of 362px), packed DOM WebP 103,918 bytes. The full displayed atlas was checked once; no separate per-frame visual review. Mechanical cells/hash/size and browser animation/recovery contracts pass. No registered local art paths were missing. Main findings: false 20-second group success, global/cached ready flags, 25-second hero retry bypass, forced 45-second start, broad post-stage background decoding, portal transition skipping art, and cached animations referencing replaced fallback textures.

Implemented real selected-stage/hero/costume/shared-art readiness, stalled/error recovery with Try again/Back, stale request guards, at most four parallel strict loads, current-stage texture pinning, real-asset animation registration, safe animation invalidation on texture replacement and covered GPU warm-up. Existing persistent download cache unchanged. Updated legacy forced-start/stage-free/texture-safe contracts to the new intended behavior; added tests/stage-art-ready836.test.cjs and scripts/check-stage-loading-ui.cjs (twelfth browser CI contract). docs/design/stage_loading_readiness.md explains scope and device uncertainty. Full release CI in .git/loading836-release-ci.log passed all 263 package checks, build/app-size check (188.3 MB) and 12 browser contracts, including real Phaser delayed-image and repeated HTTP-404 loading. Mission-card continuation also waits for artwork selected after draw/reroll. Release game commit 27abfaf2a83cfc5d29c2488c99099f88da99f62d. Pages run 45757435659 passed deploy and visual; Android main-branch run 45757435671 succeeded. Live version.json, game.js and index.html show the new 8.3.6 readiness/transition code; the deployed twelve-frame WebP matches the local tested SHA-256. Production/integration/release complete. Phone appearance/performance review remains owner-side. Scratch generator/wiring scripts are outside the repository under the workspace dated 2026-11-03.

# Current checkpoint — A23 audio released (2026-11-26)

Owner approved producing all five audio-library groups and wiring usable sounds. A23 delivers 264 ElevenLabs masters in assets/incoming/audio_a23 with exact prompts, request/cost records, source hashes, mechanical QA and AUDITION.html. The game ships 222 files (6.21 MiB); 42 alternative ambience masters stay source-only. Ten Combat Patterns, eight side-event identities, 15 stage ambiences, eight monster families, 48 saved-voice reactions/replies and three representative chapter boss-room loops are wired. All existing saved voices were reused, including female Cocoa and soft mysterious female Sesame. No balance/progression changes. Stage-selected lazy audio, broad-prefetch exclusion, cache eviction, nearby/throttled monsters, existing cue fallback, dialogue priority and pause/card/death/teardown loop handling are covered by tests/audio-a23-living-battlefield.test.cjs. All 262 package checks, build/app-size check (188.2 MB) and 11 Chrome UI contracts passed. Production cost 51,504 credits; remaining 1,532 is estimated from the owner's 53,036-credit screenshot because user_read is unavailable. No overage/billing settings changed; no missing files.

Release v8.3.5 game commit 50c3e335ca2a0e9af31b9ec1c54b005cfa1378cf is on both claude/vampire-survival-mobile-game-yo9e8w and feature/gameplay-overhaul-v83. Pages run 45728918915 passed deploy and visual; Android main-branch run 45728918910 succeeded. Live version.json and game.js report 8.3.5; nine representative deployed audio files match tested SHA-256 bytes. Production/integration/release complete; owner phone listening remains. Source generation scripts live outside tracked code in C:/Users/Norrasates/Documents/Codex/2026-11-03/16-mb-5-360-mb-3/audio_a23_production.py and audio_a23_boss.py; raw provider responses are ignored in .git/a23-production and .git/a23-boss. Do not run the generator again without checking the delivered manifest; masters are already complete.

# Current checkpoint — Chapter 1 release (2026-11-25)

Owner approved releasing Chapter 1 Continuous Combat to the main game. Preview v8.3.3 is superseded by public v8.3.4. Candidate on feature/gameplay-overhaul-v83, based on the current production head. All 261 package checks and 11 browser UI checks passed; shipped web app 182.0 MB. Release commit 373b6aa0. APK v8.3.4 published via Android run 45587085569. Pages run 45587085548 twice missed the artifact immediately after upload. Added a 20-second visibility wait in 562c9474; Pages run 45588342371 passed both jobs. Live version.json and game.js verified v8.3.4 with the director and automatic events. Phone gameplay review remains. Gameplay is enabled for first clears in C1-1 through C1-5. Tutorial, replay and later chapters use their existing mode rules.

# Current checkpoint — C1-4 combat HUD preview (2026-11-25)

The experiment now shows a fixed, high-contrast phase and timer chip beneath the existing controls. Seven compact markers follow the actual sequence, including the Recovery/Escalation split. Boss HP still occupies the boss layout, and the initial signature-attack banner is suppressed only in the experiment. Standard battles retain their regular HUD. The local C1-4 preview is served at `http://127.0.0.1:8795/stage4`.

# Current checkpoint — Stage 4 and Mint preview QA (2026-11-25)

Stage 4 branch `feature/gameplay-overhaul-v83` adds an experimental phase HUD, a single stage EXP settlement, and a stale continuation guard. Chrome at 390 × 844 passed accelerated C1-4 play, pause, preserved enemies/orbs, both boss kill paths, reward wheel and persisted stage mastery. Timeline and runtime contracts are in `tests/gameplay-timeline-v83.test.cjs` and run in the project check. The experiment stays opt-in, first-clear only. Mint's separate `preview/mint-lobby-rig` branch passed real touch toggles, spear gesture and texture disposal again at 393 × 852. Current production remains v8.2.87. Phone play, reward/balance review, Mint visual approval and any Play Console update remain owner-side. The standard debug APK points at live Pages and won't show preview branches by itself. No production merge or deployment.

# Current checkpoint — A22 released and live verified (2026-11-24)

Owner explicitly approved all eight Ruby lines and immediate integration/release. Branch integration/audio-a22 based on4d2fd5e / v8.2.86, released8.2.87 (game commit1496f92ba2334c8866c4debe331628b6e1ee973c). A22 delivered28/28 sources in assets/incoming/audio_a22 and packed28 runtime MP3s (334,195bytes), exact text + source and packed true-peak QA pass. Hooks and lifecycle guards complete; tests/audio-a22.test.cjs added to npm check. No gameplay values changed. Full repo assets/tests restored for CI; Node dependencies live in .git/qa-browser/node_modules, ignored node_modules junction points there. On Windows prepend .git/ci-bin to PATH: its temporary npm shim executes every declared package check command directly through Node to avoid observed8191-character truncation. NODE_PATH=<repo>/.git/qa-browser/node_modules and FORGE_BROWSER_CHANNEL=chrome. This does not change or skip CI checks. Earlier check caught startStage's exact Ruby-prefix contract; new reset moved onto a separate following line to preserve existing Ruby/spotlight prefix and both Ruby/A22 tests pass. Full bash scripts/ci-checks.sh passed: all260 package check commands, build/www181.9MB (<190MB), and all11 Chrome UI contracts. Packed-only compression dry run:28 compliant MP3s,0 changes. Published deploy/session; Pages run45391044389 deploy+visual both succeeded. Live version.json reports8.2.87 and all28 runtime audio files match the local tested bytes by SHA-256. No remaining A22 production/integration/release work; owner phone listening remains. Generated originals/resume helper outside tracked code: .git/audio-a22-production and C:/Users/Norrasates/Documents/Codex/2026-11-03/16-mb-5-360-mb-3/audio_a22_production.py.

# Current checkpoint — Art order 94 source delivery (2026-11-24)

Owner requested new art only, source delivery/no wiring. Branch asset-delivery/art95-94 from d096421 (latest deploy fetched). Order 94: 14/14 PNG32 files / 108 cells/frames in assets/incoming/mission94, all mechanical checks pass; no missing. Exact ImageGen prompts, manifest SHA-256/atlas metadata and concise QA delivered. Owner approved order95's 14 table entries as complete despite 15 in old header. Source scripts/state outside tracked code: C:/Users/Norrasates/Documents/Codex/2026-11-03/16-mb-5-360-mb-3/art9495.py and .git/art95-94/SPECS.json. No game.js/runtime/test/version changes. Both order95 and94 source deliveries complete; publish final source branch and verify remote assets. A22 remains a separate audio order and Ruby dialogue still requires owner approval.

# Current checkpoint — Art order 95 source delivery (2026-11-24)

Owner requested new art only, source delivery/no wiring. Branch asset-delivery/art95-94 from d096421 (latest deploy fetched). Order 95: 14/14 PNG32 files / 97 cells/frames in assets/incoming/twist95, all mechanical checks pass; no missing. Exact ImageGen prompts, manifest SHA-256/atlas metadata and concise QA delivered. Owner approved order95's 14 table entries as complete despite 15 in old header. Source scripts/state outside tracked code: C:/Users/Norrasates/Documents/Codex/2026-11-03/16-mb-5-360-mb-3/art9495.py and .git/art95-94/SPECS.json. No game.js/runtime/test/version changes. Publish order95 checkpoint first, then produce order94 (14 files). A22 is outside this art request; Ruby lines still await separate approval.

# Current checkpoint — A21 combat variation source delivery (2026-11-24)

Owner approved recommendation 1–2 only, source audio, no wiring. Branch asset-delivery/combat-sfx-a21 from ef18630c / deploy v8.2.84. Delivered 69/69 direct ElevenLabs SFX in assets/incoming/audio_combat_a21: 45 attack cues (15 families x3), 20 material impacts (5 x4), four criticals. Existing sound registry/launch hooks inspected; known keys and actual source blobs verified. Manifest includes original reference keys and suggested event anchors, no runtime claims. All MP3 mono 44.1kHz128kbps, true peak/onset/duration/decode checks pass; 69 distinct hashes. Exact PROMPTS, compact QA_REPORT and AUDITION included. Source order A21 includes explicit no-stacking/volley/minion guidance for code owner. No game.js/runtime/tests/version changes. Publish this source branch and verify remote tree; code owner wires later and owner listens on phone. A20 was already wired on this base. Prior completed animation sources remain on their own delivery branches.

# Current checkpoint — All planned source-art deliveries complete (2026-11-24)

Owner explicitly requested finishing the last two phase4 exceptions. Branch asset-delivery/enemy-motion-phase4-fixes from 04bb6dd3. New compact wing/arm poses passed the original criteria on this request’s first generation (cumulative attempt3): Ant Drone ratio1.0134/margin7px, Equinox ratio1.0000/margin19px. Phase4 now47/47 sheets/376frames, original45 PNG hashes unchanged. Updated MANIFEST/PROMPTS/QA/PREVIEW/DELIVERY and roadmap index. Source-only total205 sheets/1736frames; no missing numeric production targets, all retained state/fallback/deferred rows remain intentional. No game/runtime/tests/release edits. Publish and verify source branch; next work is code-owner wiring/runtime QA/owner phone review, not further art regeneration. C: repo has sparse checkout; old E: was deleted.

# Current checkpoint — Roadmap source delivery through phase 6 (2026-11-24)

Owner requested all remaining animation-source work completed continuously; source-only scope persists. Phase5C published a5ab2cbd (28/28), phase5D 3fe60e3b (12/12). Branch asset-delivery/menu-motion-phase6 from 3fe60e3b delivers 15/15 PNG32 sheets / 120 frames in assets/incoming/menu-motion-phase6 with manifests/prompts/QA/preview. All mechanical checks passed. Manual rear-hero timings preserve strike55ms/recovery110ms/idle165ms; Ruby cell delay90ms preserves720ms loop. No game/runtime/tests/release edits. Roadmap source batches total 203 delivered sheets / 1720 frames, with only the existing phase4 QA exceptions Ant Drone/Equinox after two attempts. Retained state/fallback/deferred keys remain intentional. See top of docs/design/animation-frame-upgrade-plan.md for delivery index. Publish and verify exact source branch tree, then stop; wiring/runtime QA/phone appearance remain with code owner/owner. C: repo uses sparse checkout.

# Current checkpoint — Phase 5D sources delivered (2026-11-24)

Owner requested all remaining roadmap art completed continuously, still source-only. Phase5C published a5ab2cbd, 28/28 sheets. Branch asset-delivery/boss-motion-phase5d from a5ab2cbd delivers 12/12 PNG32 sheets / 96 frames in assets/incoming/boss-motion-phase5d, manifests/prompts/QA/preview. Eleven numeric projectile targets plus shared counter ring, five fallback shots retained. All mechanical checks passed; no missing. Runtime tickBossShotLoops has manual rate8/%4; code owner must wire counts/rates later. No runtime/tests/release changes. Publish and verify tree, then immediately do phase 6 fifteen numeric targets; keep UI state cells unchanged. Source clone on C: uses sparse checkout. Previous two phase4 exceptions remain documented under the two-attempt rule.

# Current checkpoint — Phase 5D boss projectile sources (2026-11-24)

Phase 5C published and tree-verified as a5ab2cb (28/28 sheets, 256 frames). Owner requested the next phase while 5C was finishing. Branch asset-delivery/boss-motion-phase5d from a5ab2cb, latest deploy v8.2.83 fetched. Worklist .git/p5d-list.json selects eleven numeric projectile targets, 88 planned frames. Five roadmap fallback variants 01/04/07/11/15 remain unchanged. Current bossShotLoop manually uses rate8/%4 and will need the code owner to read new counts while preserving cadence. No runtime/tests/release edits. Output assets/incoming/boss-motion-phase5d. Repo restored on C: with sparse checkout; prior E: deleted.

# Current checkpoint — Phase 5C source art delivered (2026-11-24)

Owner resumed after deleting E: checkout. Reused clean C: clone at C:\Users\Norrasates\Documents\Codex\2026-10-23\new-chat-2\work\mochi, branch asset-delivery/boss-motion-phase5c from 9432fed1. Latest deploy v8.2.83 fetched; all 28 reference descriptors unchanged. Delivered 28/28 PNG32 sheets / 256 frames in assets/incoming/boss-motion-phase5c, MANIFEST, exact PROMPTS, 28-line QA_REPORT, DELIVERY, preview. Recovered twenty prior ImageGen outputs/prompts from native generation records and matched reference hashes; generated only eight missing sheets. All mechanical checks passed; no missing. Source-only, no runtime/tests/release edits. Publish source branch and verify exact tree. C: clone uses sparse checkout; hydrate required directories before broader runtime work. Next art batch shared boss bullets, then phase 6; previous phase 4 exceptions remain separate.

# Current checkpoint — Phase 5B Chapter 2 source art delivered (2026-11-23)

Owner requested source-art continuation only. Branch asset-delivery/boss-motion-phase5b from 20e4b004; deploy v8.2.73 fetched first. Delivered 41/41 PNG32 sheets / 364 frames in assets/incoming/boss-motion-phase5b with MANIFEST, actual PROMPTS, 41-line QA_REPORT, DELIVERY and preview. All mechanical checks pass, no missing. Includes 35 Chapter 2 VFX/projectile/counter targets, active ink idle clips MB7/8/9 and Root Knight idle/walk-charge/cleave; shared walk/charge rates recorded, original held/death frames retained. Fog is a full-bleed periodic tile with exact RGBA edge seams, an explicit safety-margin exception. No game.js/runtime/tests/release changes. Publish source branch and verify exact tree. Next: Chapter 3/Pinnacle, then shared boss bullets, then phase 6. Previous phase 4 exceptions remain reported; wiring/phone review remain separate.

# Current checkpoint — Phase 5A Chapter 1 source art delivered (2026-11-23)

Owner authorized next phase, source-art only. Branch asset-delivery/boss-motion-phase5a from 8e74afb4; deploy 8.2.73 fetched first. Delivered 22/22 PNG32 sheets / 196 frames in assets/incoming/boss-motion-phase5a with MANIFEST, actual PROMPTS, 22-line QA_REPORT, DELIVERY and preview. Seventeen eight-frame loops and five twelve-frame large actions; modern BOSS_OUTLINE813 references and original warning/counter identities retained. All mechanical checks pass; no missing in this batch. Manifest includes original/new content bounds and suggested cadence for safe-zone calibration when wiring. No game.js, runtime, tests or release edits. Publish source branch and verify exact tree. Next art phases 5B/5C cover Chapters 2/3; phase 4 retains two reported exceptions after two attempts. Wiring and phone appearance checks remain separate.

# Current checkpoint — Phase 4 source art delivery (2026-11-23)

Owner requested source-art continuation only. Branch asset-delivery/enemy-motion-phase4 from b44e1c87, deploy v8.2.73 fetched before production. Delivered 45/47 PNG32 sheets / 360 frames in assets/incoming/enemy-motion-phase4 with MANIFEST, exact PROMPTS, 47-line QA_REPORT, DELIVERY and preview. Missing after two generation attempts: e_ant_drone__attack8 (silhouette height ratio .9060), c24_equinox__attack8 (.9236). Preserve originals for those clips; do not silently mark complete or regenerate beyond the two-attempt rule. Other 45 pass size/grid/alpha/nonempty/distinct/safety margins/reference height. No game.js, runtime art, tests or release edits. Shared attack/windup ranges delivered once, per-action rates provided; MB5 current idle isolated from body atlas. Publish source branch and verify tree. Next is owner decision on two missing clips or phase 5; wiring and phone review remain separate.

# Current checkpoint — Phase 3 source art delivered (2026-11-23)

Owner changed scope to source-art only. Branch asset-delivery/hero-motion-phase3, base 8ad09f6e / v8.2.73. Delivered 40 PNG32 sheets / 328 distinct frames in assets/incoming/hero-motion-phase3, with MANIFEST, exact PROMPTS, 40-line QA_REPORT, DELIVERY and preview. Modern Mint resolver adds three sheets beyond initial estimate. All mechanical checks passed, no missing. No game.js, runtime, tests or release edits. Code owner must wire the sources, preserve durations and remove fixed six-frame Yuzu assumptions; prior completed and intentionally retained/deferred roadmap items stay unchanged. Next art phase is phase 4 (regular enemies), awaiting owner instruction. Confirm remote source branch after push; phone appearance remains owner review.

# Current checkpoint — Taro phase 3C1 (2026-11-23)

Candidate v8.2.73 from 5edf621f on integration/animation-taro3c. Four active eight-frame Taro loops/actions, unchanged cadence, source/runtime taro-motion3c, explicit boot deferral and reproducible packer. Remaining hero batches and active Yuzu outlined effects remain in the roadmap. Verify Pages/live version; owner phone review pending.

# Current checkpoint — Yuzu phase 3B1 (2026-11-23)

Candidate v8.2.72 from 986fecd8 on integration/animation-phase3b. Four effect sheets, 40 frames, source/runtime yuzu-motion3b. Shield/Infusion loops 8, fallback slam/rain 12. Existing outlined skill takes precedence. Read dynamic frame count, preserve duration and support reduced motion. Next: phase 3B2 active outlined Yuzu effects and minion shots. Verify deploy/live version and phone review.

# Current checkpoint — Animation phase 3A (2026-11-22)

Base 14700cf6 (v8.2.67); candidate v8.2.68 on integration/animation-phase3a. Ten eight-frame hurt reactions for Cocoa, Yuzu, Mint, Taro, and Sesame, both outfits. Source and preview in assets/incoming/hero-hurt3a. Active skin swap and hit windows exercised in the runtime test. Next phase 3B is Yuzu and companions from the animation roadmap. Verify Pages and live version, owner mobile review pending.

# Current checkpoint — Animation phase 2C (2026-11-22)

Base 80fae41e (v8.2.66); candidate v8.2.67 on integration/animation-phase2c. Ten mission prop/VFX loops upgraded to eight frames, matched cadence, rebuilt sprite borders and Hunt animation comes from the registry. Phase 2 complete: 26 upgraded, four deferred/static/fallback as planned. Next is phase 3, hero and Yuzu animations. Verify Pages and live version; owner mobile review remains.

# Current checkpoint — Animation phase 2B (2026-11-22)

Base 6d3ee7c0 (v8.2.65). Candidate v8.2.66 on integration/animation-phase2b: nine eight-frame mission creature loops, preserved cycle duration and prior stage/roam loading. Source in assets/incoming/mission-motion2b; Order 85/87 donors remain intact. Next: phase 2C mission props and VFX in docs/design/animation-frame-upgrade-plan.md. Verify deployed version and owner playtest before reporting visual acceptance.

# Current checkpoint — Animation phase 2A (2026-11-22)

Base c69b16fa (v8.2.64); checked v8.2.59–64 owner changes and pulled them before editing. Frozen Pantry: seven eight-frame source/runtime atlases, original frame zero, original stride duration and stage-lazy keys. Candidate v8.2.65 on integration/animation-phase2. See docs/design/animation-frame-upgrade-plan.md. Next batch is phase 2B, Hunger Herald minions and Seed Rift carriers. Verify remote release and retain owner phone review.

# Current checkpoint -- Animation frames phase 1 (2026-11-22)

v8.2.58 candidate from 23673ac2 on integration/animation-phase1. Inventory: docs/design/animation-frame-upgrade-plan.md, 274 art keys and 54 named ranges; snapshot is v8.2.57. Phase 1 source and runtime: Seed Rift feed 12 frames, Mirror Path lock 8, both 24 FPS, stage-lazy with fallback. Pending owner phone review. Next production phase: start Frozen Pantry walking loops and mission mobs. Confirm deploy head and tests before any further release.

# Current checkpoint — Mission and battle artwork (2026-11-22)

Prepared v8.2.55 on integration/art92-93. Orders 92/93 and three new ImageGen feedback sheets are wired. Exact source hashes, runtimes, fallback contracts and behavior checks are covered by tests/feedback-art92-93.test.cjs and the existing mission/Shotgun tests. Manual phone review remains.

# Current checkpoint — Art orders 93 and 92 delivered (2026-11-22)

Source branch asset-delivery/art92-93 from 922108eb. Delivered 3 mission card back and foil files (93) and 9 Shotgun, Hunt and Wisp FX files (92) with exact PNG32 sheets, manifests, ImageGen prompts and per-file QA. Replaced the first Hunt target with a plain shrinking ring and converted the bottle shadow donor to a black alpha matte. Countdown snaps back when restarted. Both sets await integration and in-game review. A20 is a separate audio order.

# Current checkpoint — code side v8.2.53 (2026-11-22)

Code-side handoff lives in `docs/HANDOFF_NEXT_AI.md` (current block at the top) · art/audio pending in `docs/PENDING_ART_AUDIO_ORDERS.md` (orders 92, 93, A20). Entries below are art/audio delivery checkpoints (all delivered ones are wired — see `docs/STATUS.md`).

# Current checkpoint — A19 Expedition audio source delivery (2026-11-19)

Branch asset-delivery/audio-a19 fromd03ee152. Delivered all23 MP3s in assets/incoming/audio_a19 with MANIFEST/PROMPTS/QA_REPORT:17 ElevenLabs Sound Effects,2 ElevenLabs Music loops,4 exact saved-A07-Ruby voice lines. Independent23/23 readback verified order keys/scripts/Ruby ID, decoded lengths, mono44.1kHz128k SFX/speech and stereo44.1kHz192k music, onsets/peaks/hashes. Tap variants exactly120ms with4200Hz low-pass, peak-18.4/-19.0/-18.2dBTP;20-hit10Hz stress playback peaks-18.1/-19.0/-18.2 with no buildup. Music60s/32s both-18.3LUFS, approximately one-bar overlap plus3ms boundary de-click, non-silent endpoints and wrap deltas<0.0003. BPM targets112/142.5, coarse estimates111.1/142.75; final musical/phone listening remains owner review. Raw donors in.git/a19-raw and.git/a19-music-raw. Nothing missing. Order/status docs marked delivered awaiting wiring. No game.js/code/runtime/test/release changes. Commit message: Deliver Temple Expedition sound effects music and Ruby voice.

# Current checkpoint — Expedition91 source delivery (2026-11-19)

Branch asset-delivery/expedition91 from4a17893c. Owner authorized all groups A-F (A/D/E/F first, then B/C). Delivered13 ImageGen PNG32 files and MANIFEST/PROMPTS/QA_REPORT in assets/incoming/expedition91: six rear hero4-frame sheets256px with ground line240;12 front titans384px grid4x3;3 front bosses512px grid3x1;3 opaque deep768x800 scenes;6-frame warm-white impact192px on#000;6 UI icons96px.54 total frames. All files independently read back for exact names/sizes/grids, alpha/opaque/black backgrounds, nonempty safe margins, foot baselines, hashes and byte counts. Frame1/4 hero silhouettes overlap95.0%-97.4% with heights within5%. Six original lobby references inspected before generation; current sprite appearance takes priority over older bible props. Perspective override: rear heroes facing into depth, enemies face player; no top-down scene camera. Nothing missing. Source-only, no game.js/runtime/code/test/release changes. Documentation marked delivered awaiting code-side wiring and owner phone review. Commit message: Deliver Temple Expedition scene and encounter artwork.

# Current checkpoint — Orders88/89/90/A18 source delivery (2026-11-19)

Branch asset-delivery/orders88-90-a18 from2575e54a. Delivered all20 ImageGen PNG32 assets: relics88 eight icons; atlas89 five UI files/13 frames; events90 seven event files/30 frames. Exact names/grids/sizes, real alpha or#000, nonempty safe margins, hollow star, sparse gold-shimmer center, nine-slice bounds/corners and loop seam checked with scripts. Printed atlas89 total17 corrected to13, exact table unchanged. All18 A18 MP3s also delivered: Ruby8 exact scripts using saved A07 voice; ElevenLabs Sound Effects10; independent mono44.1kHz128k/peak/onset/duration/hash QA. Atlas star is quiet-16.5dBTP. Golden Ruby take2 trims286ms internal silence before bounded tempo fit (two provider takes, no third). Manifests, actual prompts and compact per-file QA in each incoming batch. Nothing missing. No runtime/code/test/release changes. Order footers and status indexes marked delivered awaiting wiring. Owner phone review remains. Commit message: Deliver Pact Atlas event artwork and Ruby event audio.

# Current checkpoint — A17 mission music source delivery (2026-11-19)

Owner authorized eight mission music loops and three one-shot stingers. Branch asset-delivery/audio-a17 from 278163f9. Delivered all 11 MP3s plus MANIFEST/PROMPTS/QA_REPORT in assets/incoming/audio_a17. Every donor from ElevenLabs Music (music_v1), force_instrumental true, song IDs and exact parameters recorded. Raw local donors remain in .git/a17-raw. Mechanical preparation: approximately one-bar raised-cosine loop overlaps, 3 ms Breach boundary de-click, onset trim/time-fit for short stingers, constant-gain loudness normalization and stereo44.1kHz192kbps encoding. Independent QA 11/11 verified exact keys, decoded lengths, format, -18.7 to -18.2 LUFS, peaks <= -1dBTP, stinger onsets <=5ms, loop boundary delta <=0.02, non-silent endpoints, hashes and bytes. BPM fields are prompt targets; coarse estimates recorded separately, musical seam/timbre and phone listening remain owner review. Nothing missing. Source-only: no game.js/runtime/test/release changes. Documentation marked delivered awaiting wiring. Commit message: Deliver mission music loops and stingers for A17.

Previous 86/87/A16 source delivery is on asset-delivery/missions86-87-a16 (1af6c234), awaiting code-side merge; current deploy table still lists those as pending. Do not recreate them.
# Current checkpoint — Orders 86, 87 and A16 source delivery (2026-11-19)

Delivered order 86 (one 25-frame mission card atlas), order 87 (12 creature/FX/HUD sheets) and A16 (12 Ruby voice lines + 10 ElevenLabs SFX) with manifests, exact prompts and per-file mechanical QA. Branch asset-delivery/missions86-87-a16 from 0cb05d56. Art checked for exact dimensions/grids, alpha or black backing, nonempty frames, margins, shared animation scale and row-aware loop seams. Audio independently checked for exact scripts, saved A07 Ruby voice ID, mono 44.1 kHz 128 kbps, lengths, peak/onset, hashes and bytes. Nothing missing. Source-only: no game.js/runtime/test/release changes. Owner phone review and code-side wiring remain. Commit message: Deliver mission artwork and Ruby mission audio.

# Current checkpoint — Mission art 85 source delivery (2026-11-19)

Owner confirmed all 12 table rows are the complete order (printed 13 was a total error). Branch asset-delivery/mission85 from a48da1ca. Delivered 12 PNG32 atlases, MANIFEST/PROMPTS/QA_REPORT in assets/incoming/mission85. ImageGen originals; Moth repacked from corrected 2x2 source into required 4x1, crate trim colors corrected per reward row and fog backing removed. Independent readback verified 54 frames, exact grid/dimensions/anchors, true alpha or #000, no border clipping, hashes/bytes and loop seam checks. Decoded 5.199 MiB; memory-only WebP q80 estimate 0.199 MiB. Order/table counts corrected to 12 and statuses marked source delivered, awaiting wiring. Commit message “Deliver mission placeholder artwork for order 85”; verify remote source branch before integration. No game.js/runtime/test changes. Phone visual/animation review remains.

# Current checkpoint — Order 83 source art (2026-11-18)

Owner authorized all 18 hero hurt/victory sheets including Festival skins. Source branch asset-delivery/hero_poses83 from f40f115f. Delivered 18 PNG32 atlases with MANIFEST/PROMPTS/QA_REPORT in assets/incoming/hero_poses83. Independent script verified exact keys, SHA-256/bytes, 112 non-empty frames at 256px, transparent margins, common horizontal/floor anchors, and main-body heights 0.95798–0.99138 of corresponding default/Festival run medians. All victory hold silhouettes 7–8 overlap at least 94%. ImageGen authored the poses and performed targeted alpha cleanup; mechanical packing normalizes scale/anchor. Order and pending-table status updated to source delivered, awaiting integration. No game.js, runtime code, tests or release changes. Final commit message is “Deliver hero hurt and victory source sheets for order 83”; verify the remote source branch head before integration. Phone visual/gameplay review remains with owner.
# Current checkpoint — Ruby A15 source voice delivery (2026-11-18)

Owner authorized eight Ruby lines in docs/audio_orders/A15_RUBY_LOST_WISPS.md. Source branch asset-delivery/audio_ruby_a15 from 22baa231. Eight ElevenLabs TTS MP3 masters delivered in assets/incoming/audio_ruby_a15 with MANIFEST/PROMPTS/QA_REPORT, using saved A07 Ruby voice GVG9R2Ywg9D3iQVsW8Z6. Exact text and em dash verified against order; independent readback confirmed hashes, decoded durations, mono 44.1kHz 128kbps, peak at most -3.2 dBTP, onset 0-12ms, no long silent tail. All eight within per-line limits. Voice requests and final technical measurements retained. Order/pending table/audio index marked source delivered, awaiting wiring. Commit message “Deliver A15 Ruby mission voice lines”; confirm source branch head before integration. Phone listening and in-game event alignment remain. No game.js, runtime or test changes.
# Current checkpoint — Art fixes 84 source delivery (2026-11-18)

Owner authorized all 27 original-based repairs. Source branch asset-delivery/art_fixes84 from 22baa231. Final 27 PNG32 files and MANIFEST/PROMPTS/QA_REPORT in assets/incoming/art_fixes84. Independent readback verifies dimensions/grids, 212 nonempty frames, true alpha/black backgrounds, >=4% margins per axis, exact hashes/bytes; all original assets match HEAD untouched. A/B use original-based ImageGen edits plus explicit Yuzu frame retention and body/anchor packing. B connected-silhouette heights are 0.97071–0.98261 of matching run medians; A Yuzu crouch/KO keeps original pose heights. C uses exact original pixels at 230/256 with lower FX tucked below fixed floor y236 inside bottom margin; D uses exact original rings at 90% on #000. PROMPTS identifies original-pixel C/D selections. Order/pending/art-index statuses updated. Commit message “Deliver targeted art fixes for order 84”; verify remote branch head before integration. Source-only; phone visual and animation review pending. No game.js/runtime/test/original modifications.

# Current checkpoint — order 69 trial skins in game + automatic QA (v8.1.90, owner 11 Nov 2026)

Owner: the art review loop was too slow and too token-heavy. **New rule for order 69:** run `python3 scripts/qa-skin69.py <hero> --fix` — it compares every candidate with the original sheet (same size, feet ±6px, centre ±10px, no new edge touching), auto-aligns frames into `assets/incoming/skins69/<hero>/aligned/` and prints one PASS/FAIL line per file. **PASS = done for that file.** Do not open images one by one, do not write new audit JSON/contact sheets. Then `python3 scripts/pack-skins69-heroes.py <hero>` packs it into `assets/art/skins69/<hero>/` (keys already registered in game.js for momo/cocoa/taro/yuzu/sesame). The owner judges the look on the phone and names specific bad moves; only redraw those.
Status: momo 10/10, cocoa 21/21, taro 6/6, yuzu 6/6, sesame 6/6 PASS and live as trial skins. **Mint 9/13: char_mint_gale__snow (frame 6), char_mint_impaler_release__snow (frame 4), char_mint_run__snow (frames 4,8,9,11,+1) touch the cell edge (drawn too big) → redraw only those frames smaller, then run the script.** After Mint passes, add its keys the same way (see the v8.1.90 blocks in ASSET_IMAGES / ASSET_SHEETS).

# Current checkpoint — order 69 targeted frame trials (2026-11-11)

Tested single-frame ImageGen edits for Mint base frame 6 and Sesame base frame 2 against source and current candidate. New renders changed limb/weapon pose or proportions and were rejected; comparison is single_frame_trial_compare.jpg. Frame-relative alpha-centroid audit has two review signals (MOTION_AUDIT.json); it does not verify landmarks or motion. Seven shared assets delivered and integrated separately; 61 hero/other assets remain candidates requiring exact pose/anchor/motion validation. No hero runtime integration or mobile test by this task.

# Current checkpoint — order 69 relative motion audit (2026-11-11)

Computed frame-relative alpha-centroid changes across 49 hero candidate sheets. Two sheets have >10px deviations in one frame (Mint base frame 6 and Sesame base frame 2); costume and effects influence centroids, so this is only a review signal. Visual comparison is in motion_flag_review.jpg. This does not establish exact poses, weapon/feet anchors, or smooth motion; 61 files remain candidates, 7 shared assets delivered and integrated separately. No runtime changes or device test by this task.

# Current checkpoint — order 69 Mint gale visual revision (2026-11-11)

Replaced the Mint gale candidate with a newly generated 8-frame sequence that visually follows the original action more closely, separated frames at a consistent scale, and retained original-versus-candidate GIF and mint_gale_comparison.jpg. A separate Mint run redraw retained blue noise and was not selected. Reverified all 68 manifest PNG hashes; 3 of 49 combat candidates have extra strong-alpha border pixels and 9 have >12px bounding-box differences relative to source. These are review signals only, not pass/fail proof. Seven shared files have been delivered/integrated separately; 61 files remain candidates requiring exact pose, anchors, motion and visual review. No runtime edits or mobile gameplay test performed in this task.

# Current checkpoint — order 69 edge corrections (2026-11-11)

Fetched and fast-forwarded to 260fa474; separate work integrated seven already-delivered shared art assets (5 pets, banner, icon atlas). Improved 17 hero candidate sheets by retaining clipped bottom edges, separating overlapping frames, cleaning Sesame base halo, and fixing uniform placement; do not call them finished: source pose, visual appearance, and animation continuity remain unapproved. EDGE_AUDIT.json now flags 3 of 49 sheets for extra strong-alpha border pixels relative to original, FRAME_AUDIT.json flags 9 for bbox differences over 12px; neither metric proves pose/anchors. Original generated Mint base final frame touches source image edge; candidate may have truncated VFX. Mint gale clean redraw and extra Yuzu/Sesame redo attempts did not pass visual checks and were not selected. Manifest hashes for all 68 files verified. The 61 hero/other files remain candidates. No runtime changes or in-game/mobile tests by this task.

# Current checkpoint — art order 69 frame repack (2026-11-10)

Corrected mispacked rows and re-aligned frames for 14 candidate sheets and re-generated the Mint and Cocoa attack candidates from original poses. Mechanical bounding-box review flags are down from 22 to 10 of 49 sheets; this is not proof of pose correctness or product acceptance. All 61 hero/other candidates still need pose, weapon/foot anchor, effect and motion review; seven files (banner, icon atlas, five pet sheets) remain delivered. REPACK_QA.json records trials; FRAME_AUDIT.json and comparison GIFs reflect current candidate images. No runtime edits or device tests.

# Current checkpoint — art order 69 icon atlas and review (2026-11-10)

Generated six matching chest-up ImageGen portraits and assembled a transparent 1536x256 six-cell skin_icons69.png. Verified each cell and reviewed a 90px preview on #261e30. Seven source files now delivered: the atlas, five pet sheets, and the opaque banner. The other 61 remain candidates, including all 49 combat sheets and 12 character portraits. FRAME_AUDIT.json now compares each original's corner alpha and bounding boxes: 22 sheets have at least one bounds difference >12px, which is a review flag, not proof of a defect or proof of the remaining assets being acceptable. Exact pose, anchors, animation continuity and art review remain; no integration or mobile playtest. See QA_REPORT.json.

# Current checkpoint — art order 69 corrections (2026-11-10)

Reworked Momo sniper-charge and Mint impaler-release candidates using ImageGen; restored visibly missing weapon poses and removed the previous Mint gray background. Both remain candidates: exact original pose/anchors and animation still require review. FRAME_AUDIT.json checks occupancy and corner alpha for all 49 candidates; Cocoa main frames 2 and 6 have corner coverage above the threshold; the original also touches those corners, so inspect for clipping. No change to the count of six delivered files; the remaining 62 candidates are not accepted. No runtime edits or in-game/mobile tests. See QA_REPORT.json and comparison GIFs.

# Current checkpoint — art order 69 partial source work (2026-11-10)

Started from deploy branch 86520387. ImageGen generated all 68 requested art concepts. Five high-resolution six-frame pets and the festival banner have been delivered as production files with dimensions, alpha/boundaries, SHA-256 and original-design review. The other 62 are explicitly candidates under assets/incoming/skins69/*/candidates and are not accepted: 49 hero sheets still need frame-pose/weapon/foot anchor and continuity review/correction, notably Mint impaler release v1 has gray background and repeated poses; a v2 is available locally. Six cards, six roster portraits, and one icon atlas also need original-pose and composition review. QA_REPORT.json details the candidate state; all 68 PNGs decode and hashes match. No runtime changes or game/mobile test. Order 69 must not be marked complete until remaining candidates pass. ImageGen originals under drafts remain local and are not part of the partial delivery.

# Current checkpoint — Sesame art 68 and audio A11 source delivery (2026-11-09)

Owner requested source-only 16 art + 52 audio, no game.js changes. A concurrent approved order update added 15 existing tutorial lines; all 67 A11 files were delivered. ImageGen PNG art, prompts, frame specs/alpha/black QA and previews are in assets/incoming/sesame68; ElevenLabs original donors and mastered MP3, exact texts, QA and audition are in assets/incoming/audio_a11. All 16 PNG and 67 MP3 passed mechanical checks; all 190 changed files passed immutable readback at source commit 287e9adfd89c90d22d2b47f7843087679cffea79. Owner approved the `vo_sesame_unlock` script on 2026-11-09; audio listening and runtime integration are separate. Six A04 tracks were previously delivered, integrated and owner-accepted; permissions check returned HTTP 401 so additional Music Generation access is unverified; no duplicate music generated. No runtime integration, subjective listening or phone review performed. Fetch deploy branch before future work.

# Current checkpoint — Wardrobe source art orders 66 and 67 (2026-11-09)

Owner requested both orders. Delivered 8 + 18 original ImageGen sprite sheets, store atlases, retained sources, prompts, manifests, QA and animation previews in assets/incoming/cosmetics and cosmetics2. Store icons come from matching artwork; dash/pop are black-background, other assets transparent, aura/selected wings semitransparent. Last star-pop frame is black for fade-out. All 94 delivery files passed immutable readback; source commit 1936d33f6b67cb09fcf9e4382b216daa1d4804fe. Source-only: runtime wiring, actual frame smoothness, tint appearance, gameplay and mobile review remain. Fetch deploy branch before future work.

# Current checkpoint — Art 65 and audio A09 source delivery (2026-11-08)

Owner requested Daily Login 30 source-only art and A09 Ruby voice. Orders found in branch claude/cool-meitner-5vb4gw at fc82a31 and copied individually. Eleven ImageGen PNGs and 28 ElevenLabs TTS files, original donors, prompts, manifests and QA delivered in assets/incoming/login30 and audio_ruby_a09. Art dimensions/alpha/frames, nine-slice preview and 28 audio hashes/durations/peaks verified; all 99 release files passed immutable readback. Source commit 8ca8db64c6c54d6ac13399cc013c86c4c239063f; Pages 42427497592 and APK 42427497599 auto-triggered by assets but do not add runtime wiring. Owner will wire art; A09 event wiring, subjective listening and mobile review remain. Fetch latest before future work.

# Current checkpoint — Sesame comic and A07 wiring v8.1.39 (2026-11-08)

Owner cancelled art order 49 and accepted A04/A07/A08 audio after listening. Sesame S10 motion comic uses existing art before first C2-1 entry and is accessible in story gallery after C1-5. Four hero unlock clips now have subtitled comic shots; both boss memory beats have their own matching voiced shots; main-story shots select their exact take before identical storybook text. Other boss fight/slip and hero battle clips already use dynamic event keys; superseded early Ruby intro recordings remain fallbacks rather than duplicating opening story. Local npm check, web/review builds, eleven browser contracts and focused voice/story tests passed. Runtime 0e963870914abbbfef9b30256bceb9a3fc22c1de; Pages 42422395307 and APK 42422395308 succeeded. All 12 changed files passed immutable readback; live version 8.1.39 verified. Owner tests on phone. Fetch deploy branch before future work.

# Current checkpoint — A08 companion replies v8.1.38 (2026-11-07)

Owner delegated companion casting; candidate 1 for Pomelo, Lime and Blood Orange selected provisionally. Six ElevenLabs replies complete A08's 53 lines; DuoVoice is wired to Yuzu duo finish, waits for hero dialogue, respects voice setting, guards scene/buff validity and rotates replies. Source, donors, selection and QA in assets/incoming/audio_unique_a08. Subjective listening remains pending. npm check, web/review builds, 11 browser contracts and voice tests passed. Runtime 9988bc7a575e05edd1ac2ffe42b405a8fbd6fd9c; Pages 42331901141 and APK 42331901195 succeeded. All 31 changed files passed immutable readback; live v8.1.38 and all 6 companion files match SHA-256. Owner tests on phone. Fetch latest before further work. No credentials stored.

# Current checkpoint — A08 Unique hero voices v8.1.37 (2026-11-07)

47 ElevenLabs hero Unique lines use saved A07 voices, are registered in the existing per-Build rotation and pass exact-text, duration, onset and true-peak checks. Source, donors, prompts, QA and nine companion auditions are in assets/incoming/audio_unique_a08. Owner casting decision is still needed before creating companion voices, generating six duo replies and wiring them. Subjective listening is pending. npm check, web/review builds, all 11 browser contracts and voice integration tests passed. Runtime 4d0edf6c82652d938c10dd5ee5a00536a3baa13d; Pages 42330154787 and APK 42330154760 succeeded. All 210 changed files passed immutable readback; live v8.1.37 and all 47 runtime audio files match SHA-256. Owner tests on phone. Fetch latest deploy branch before further work. No credentials stored.

# Current checkpoint — A04/A07 voice integration v8.1.33 (2026-11-07)

Owner confirmed Cocoa female, Sesame female soft/mysterious; Cocoa 20 clips replaced, Sesame 19 and three Ruby target tips created, and 63 boss clips recast for explicit story gender. 372 current ElevenLabs voice clips and six A04 music masters are registered with lazy loaders. Main story/boss captions, Ruby tips/stage/book/feature lines, lobby speech, and situational hero barks wired; boss slip lines show matching text. Preview in assets/incoming/audio_voice_acting/LISTEN_DIALOGUE.html and casting audit in docs/audio_orders/VOICE_CAST_AUDIT.md. Three generated voice lines now match adjusted target wording. Sesame development badge hidden, existing gameplay restrictions preserved. Local npm check, web/review builds, all 11 browser contracts, 372 runtime-voice/6 music byte checks and 105 revised donor/master QA passed. Runtime 12989768cac888f118afae5a2cd2401a876b0930; Pages 42320525518 and APK 42320525548 succeeded. All 617 release files passed immutable readback and audio decode; live v8.1.33 and all 378 runtime audio files matched local SHA-256. Subjective listening and some unused event clips remain. Fetch latest deploy branch before release.

# Current checkpoint — hero motion and Yuzu duo v8.1.24

Ten ImageGen eight-frame hero sheets integrated for selected Unique and build motions; Yuzu adds a marking seed to each companion command. Remote v8.1.23 merged before release. Source/provenance/QA in assets/incoming/hero_motion823; runtime assets in assets/art/hero_motion823. Owner tests on phone. Runtime 42fded32a9ff1633c861a4a2b2ca433c6db392ab deployed; Pages 42075871206 and Android 42075871175 succeeded. All 37 release files (26,898,128 bytes) passed immutable readback; live v8.1.24 and all ten runtime sheets passed byte/hash verification. npm check, web/review builds, all eleven browser contracts and Yuzu/actor-motion tests passed. Owner will play-test on phone.

# Current checkpoint — battle HUD 8.1.20 complete

Owner requested fluid boss animation, then a compact expressive anime-ink battle HUD with complete necessary data and flowing green→yellow→orange→red boss health. Both implemented, published and verified. Same game identity. Owner explicitly waived agent phone testing and tests himself. No subagents, combat simulations or appearance screenshots.

Runtime 3c6577212ec2e98686fd626cb717838dc3291d84; Pages41965880914/APK41965880902 SUCCESS. All26 changed release files/6,720,823bytes immutable readback/decode verified, all12 remote trees matched and runtime tree aligned. Live20/code/all4 HUD skins/145,280bytes verified by SHA-256; sixteen boss-motion19 paths retained.

HUD: four original ImageGen stage-only skins145,280bytes; source/provenance/manifest/QA/preview incoming/hud_ink820. Slim wave/mission layout and39px boss strip replaces duplicate encounter heading;14px fluid tube retains phase/HP/percent. Continuous color, bounded flow/bubbles, FPS-independent drain, finite delayed damage trail (including sustained DPS), no false healing trail, owner/spawn/hide reset, pause/Low/reduced. Familiar control positions/sizes/handedness unchanged. Thin readiness outline, hidden Sesame Unique backing removed. Five normal relic slots retained, active status icons/amounts wrap safely, trait shares footer when possible. No gameplay/balance changes.

Full npmcheck, web build+10reviewbuilders and all11 browser contracts PASS locally and CI. New real-Nunito/Phaser/Canvas HUD contract covers56fixtures including all8statuses, boss+mission/season/replay, bothhands/3sizes, text/tube/control bounds. Tests battle-hud-art.test.cjs and battle-hud-ink820.test.cjs; source packer scripts/pack-hud-ink820.py; design docs/design/BATTLE_HUD_820.md. Evidence .git/hud820-runtime-meta.json, -runtime-verified.json, -ci.json, -live-verified.json.

Boss motion19 remains complete: runtimefa3a2e825e40f3a625711009b49324f8aad7db81; Pages41960702302/APK41960702300 SUCCESS;143activebossfiles1124frames61,548,051bytes liveverified. Six new authored transitions per main boss,96total;30body sheets468frames plus original16-frame Root Knight retained. 192old decoded endpoint cells exact. Clock and actual-release guards/facing improved without damage/AI/collider changes. Proof .git/boss-motion819-*.json.

No required implementation work remains. This docs-only closure records verified runtime and does not trigger another deployment. Next version8.1.21; fetch latest before new work. Previously reviewed warning-origin/follow-up/noShot gameplay topics remain separate, not silently changed here.

Publishing route: native push stalls credential manager here. Fetch with http.sslBackend=openssl works. Exact connector flow: local Git bytes→bounded400k base64 chunks via NodeREPL→create_blob SHA assert→leaf-first create_tree SHA assert→create_commit→update_ref expectedSHA forcefalse. .git/ses811-publish-meta.py assumesonecommit; override message; preserve runtime proof before docs metadata overwrite. .git/verify-ses811.py checks immutable bytes/decode, then fetch/equal trees/reset--soft.

## Mint needle redesign — 8.1.22 complete

Runtime 5b2eaf55709d0d5279bf06fe437de768ab724398; Pages42063999844 and APK42063999104 SUCCESS. Live8.1.22 and the 108,850-byte needle atlas match the source SHA-256. All13 release files/4,816,026 bytes passed immutable readback and decode; runtime trees aligned.

Six authored frames use the existing saturated cyan ink style with a smaller needle shape. Both normal and Impaler projectiles use the new hero-lazy atlas with old-art fallback. No damage, physics, timing or hitbox changes. Source, previous iteration and prompts in assets/incoming/mint_needle821; packer scripts/pack-mint-needle821.py. Full npm check, 11 browser contracts and final 9-clip Mint Canvas review passed locally and in CI. Owner tests on phone. Evidence .git/mint822-runtime-meta.json, -runtime-verified.json, -live-verified.json.

Enemy shadow advice: drawShadows in game.js explicitly omits enemy ellipses because some Android WebViews rendered many as black bars. A small translucent pooled texture, capped/quality-adaptive and first applied to bosses and elites, is a good next prototype; no shadow changes were requested or made.

This docs-only closure records verified runtime; next game version8.1.23. Fetch the deploy branch before new work.
# Current checkpoint — A20 stage-entry source audio (2026-11-24)
Owner authorized A20 production, source files only. Branch asset-delivery/audio-a20 from dcde39a1 (deploy fetched before production). Delivered 26/26 MP3 mono 44.1kHz 128kbps masters in assets/incoming/audio_a20: SFX7, Ruby19 using existing A07 voice GVG9R2Ywg9D3iQVsW8Z6. Exact table text verified against manifest and TTS requests; all peak/duration/onset/decode checks pass. MANIFEST, exact PROMPTS/provenance, one-line-per-file QA_REPORT and AUDITION included. Order, pending table and audio README updated. No game.js/runtime/tests/release changes. Publish this source branch and verify exact remote tree; code owner packs/wires later, owner listens on phone. Prior animation roadmap source art is complete on asset-delivery/enemy-motion-phase4-fixes (f8cafedd); those source branches remain separate from this deploy-based audio delivery.

## v8.3.68 (Performance + OPPO A94 GPU VRAM Fix)
- Android/Capacitor VRAM budget capped at 340 MB (menu 240 MB), `texEvict` 20s shield bypassed for explicit `texFreeForRun`/`texFreeStages`/`texMemRelief`, menu evicts finished `stage` textures first, `antialiasGL` off on Android Auto/Low while keeping `antialias: true`.
- Visual-safe perf: non-physics EXP orbs, pre-baked `mm_dmg_font` BitmapFont in `popDmg`, blur-free `#load-fog i`, `_memMarks` guard, `bossHpTxt` change guard, quantized `setDepth`.
- Test: `tests/perf-vram-8368.test.cjs`.

## v8.3.69 (Owner Feedback Pack)
- Locked Main Hero after first pick (`heroMainLocked()`); other heroes remain selectable as Support.
- Added distinct per-hero base attack ranges (`HERO_BASE_RANGE`) enforced on targeting & projectile distance, scalable via `Long Reach` card, `atkrange` / `reach` gear affixes, Weave Rank, Hero Level, and Strawberry Support.
- Removed C1-3 `patrol` feature unlock (Mochi Garden stays at post-Ch1 `dig: 5`).
- Fixed Bazaar chest multi-open lock (`_chestOpen` / `_gachaBusy` resets) and removed Shop tab from Bazaar.
- Test: `tests/owner-feedback-8369.test.cjs`.
