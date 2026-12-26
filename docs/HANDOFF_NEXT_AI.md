# Current handoff — v8.3.162 · checked 2026-12-15

Read in this order: `CLAUDE.md` (rules, locked decisions) → `docs/GAME_PILLARS.md` → `docs/LAUNCH_RULES.md` → `docs/STATUS.md` (pending QA / art / owner decisions) → `docs/LESSONS.md`. Per-version QA list: `docs/QA_PENDING.md` (only when needed). System map with constants: `docs/PROJECT_SUMMARY_TH.md`. Last two releases in detail: `docs/DELIVERIES.md`.

- **Goal:** Google Play Closed test, no fixed date (owner dropped the deadline 26 Dec 2026) (package `com.oheart.mochimayhem`, `ADS_TEST=true`, `BETA_BUILD=true`). Talk to the owner in Thai; ask with options + pros/cons before changing design or numbers (exceptions in CLAUDE.md §2).
- **Heroes:** 6 finished (Strawberry, Mint, Cocoa, Taro, Yuzu, Sesame). Basic damage is normalised to Strawberry's single-target DPS by `HERO_BASIC_DMG` (v8.3.161, measured at Lv1); crowd heroes keep their group advantage. Owner still has to feel it on the phone.
- **Story:** 3 chapters × 5 stages, Easy/Medium/Hard per stage (v8.3.156, first clear is Easy). Level-up curve `storyXpNext` × `XP_CARD_MUL` 1.9 (~10–15 cards per C1 stage). Side missions never pause the stage timer (`SIDE_PAUSE_TIMER=false`, v8.3.161). One side mission per wave.
- **Mid-run choices:** Build Path → Mutation → Evolution, Relics, Flavor Infusion (from C2-2), Greed cards 🍯 (from C1-3, `GREED_CARDS`), Cursed Oath ☠️ (after Chapter 2, `OATH_CARDS`). Plan: `docs/PLAN_GREED_PACT.md`.
- **Rewards:** boss loot bomb per difficulty (`BOSS_BOMB`), max 1 Legendary per Story stage (`STORY_LEGEND_CAP`), mini-boss wheel with Gear / field item / Rift fragments / EXP, field items from C1-2 (`FIELD_ITEM_FROM`).
- **Endgame:** Mochi Delve (depth = difficulty, `delveLoot`), Pinnacle, Hunger Rift (Rift Gate phase 1, v8.3.132), weekly events, Mochi Garden (replaced Temple Expedition). Boss Rush and Kitchen are hidden.
- **Audio:** ElevenLabs by order, or files the owner sends (owner 15 Dec; e.g. loading music v8.3.162). Never code-generated audio.
- **Waiting for art:** order 113 Hunt Stalker motion (`assets/incoming/hunt113/`). Wire with the `wire-art` skill.
- **Pending owner decisions:** see `docs/STATUS.md` → "รอเจ้าของตัดสินใจ" (hero damage feel, Greed frequency/numbers, Seed Rift length, remaining Fun Audit items, native Google sign-in setup).
- **Release flow:** `release` skill: `bash scripts/ci-checks.sh` → `node scripts/bump-version.mjs "Title" "items|..." "Thai QA" < block.md` (stdin starts with `# Latest delivery: `) → commit → fetch deploy branch + ancestor check → push deploy branch `claude/vampire-survival-mobile-game-yo9e8w`, then the session branch → confirm the "Deploy Web (GitHub Pages)" run.
- **Tests:** vm method-extract tests appended to `check:tests` in package.json. Hash/exact-text tests (`taro-foundation`, `taro-chain`, `taro-feedback` and the `doDash` checks) need a `.replace()` normalisation line whenever those methods change.
- **Measuring:** headless is for finding bugs, not balance. A DPS dummy harness was used once for v8.3.161 (hero on immortal dummies, Lv1, 20 s); results are recorded in `src/00-config.js` above `HERO_BASIC_DMG`.

## Historical handoffs

The entries below preserve the state and proposals at their original versions. Their “current”, “remaining” and release instructions are historical; do not use them to re-open completed tasks or override the current workflow.

# v7.8.3 single-screen Forge

Read docs/FORGE_SINGLE_SCREEN.md. Full CI/build and 21 real-browser menu cases passed (including native Roll/Tier/Choose); preserve 150 catalog / 78 active / 72 gated. Review page uses synthetic data and never saves user progress. Owner phone feel confirmation remains pending.

# v7.8.2 Forge sparse-row hotfix

Owner crash reproduced and fixed in `gearAffixName`: empty rows from `forgeLines` must be skipped when deriving item names. Renderer regression now includes gear with 0/1/2 mods on five viewport sizes. Save/economy unchanged. Owner phone confirmation pending.

# v7.8.1 scroll follow-up

Read docs/MENU_SCROLL_7_8_1.md. Verify long-page feel on owner phone. Forge remains 150 catalog / 78 active / 72 gated.

# Forge 150 rollout — v7.8.0

150 catalog / 78 active / 72 gated. Read docs/FORGE_150_ROLLOUT.md for exact remaining consumers. Preserve legacy data and paid Sustain choices. Owner phone feel/FPS review pending.

# Latest delivery: v6.58.0 — Chocolate Flicker and discoverable Unique controls

Chocolate has a separate Flicker ON/OFF button beside Unique. A new run starts OFF; selection persists during the run and pause. ON auto-warps from 260/300/340 range (Titan/Brawler/Dash Boxer), punches 1/2/3 times with base power divided across the sequence, then returns to an anchor that follows player movement. Boss/Mini stays locked while active, phase-valid and in range; joystick heading selects ordinary targets. Retreat input prevents new chains and cancels an active chain; Dash cancels before its movement/Recipe triggers (even without a remaining charge, the chain still cancels). OFF finishes only the current primary punch. Hurt/reset/changed player/path/epoch cancel stale hits and restore camera follow. Warp destinations/anchors stay within world bounds; camera follows the anchor during attacks; visible punches grant no new iframe. Existing hit-phase checks, path effects/Evolutions, mutations, saved IDs/Talents and path Uniques are preserved. Actual primary punches use a windup/impact/recovery sequence from existing art. The auto-cast loop waits for an active chain without consuming another full cooldown, with 100ms visual recovery after a normal return. No kill/charge requirement against single bosses.

Unique buttons show TAP or HOLD, CHARGE %, RELEASE at full charge and cooldown seconds. The four existing hold Uniques are Strawberry Sniper/Shotgun and Mint Glacier/Pierce. A white progress ring becomes gold at full charge. Only the owning finger can release, including outside the canvas; a second finger cannot replace an active charge or leak graphics. No charge damage or timing was rebalanced. Controls respect left/right hands, all three sizes and HUD hiding. Equipment remains at the restored v6.56.5 layout.

Validation: actual combat/control regressions cover all Flicker paths, split power, boss lock, target aim, retreat/OFF/Dash/hurt/reset/pause, stale identity, bounds, camera restore, queue budgets and real auto-cast pacing; all charge states, viewport layouts and real input callbacks are exercised. Full npm check/build passed, and the browser fixture exercised all three paths and actual controls. Its charge release is simulated. Continuous phone input/feel/FPS and comparative boss balance remain owner playtest work.

# Previous delivery: v6.57.1 — Chocolate animation smoothing

Chocolate Dash advances the existing 12-frame running cycle at 1.6x cadence and retains gait phase on exit. Stationary punch clips run for at least 320ms and finish without repeated resets; moving cancels suppressed clips so stopping cannot reveal a stale punch. Hurt retains priority. Cocoa visual jelly recovery uses bounded 120Hz substeps and exponential lean easing. Damage, hit schedules, movement/colliders, build rules, saved IDs and other heroes remain unchanged. Existing sprite art and instantaneous padding compensation are retained. Focused motion tests cover clip continuity, hidden-pose cancellation, Dash frames, hurt/fallback and 30/60/120 FPS spring recovery. Full checks/build and browser motion/combat fixture passed; continuous phone feel/FPS review pending. Equipment stays at the owner-restored v6.56.5 layout.

# Previous delivery: v6.57.0 — Chocolate C1–C5 build rework

Cocoa keeps path/card/Talent IDs and saved investment. Five-hit Basic combos advance only on landed, phase-valid primary punches. Brawler keeps rhythm for 2.5s and emits at most 3 finisher waves (overflow wave ranks add power); Titan uses fixed 240/320ms wind-ups and a 500ms minimum attack interval; Dash Boxer keeps combo progress on Dash and empowers the next landed punch. One-tap Unique: Bear Slam before choosing a path, moving Chocolate Cyclone, a fixed-location Colossus Fist chosen Boss > Mini > Elite > strongest ordinary, or Phantom Rush with separate expiring temporary Dash charges and once-per-target actual Dash-path damage. Unique levels, Drum refunds/minimum reuse, existing Talent effects, mutations, Recipe ranks and conditional damage flow are preserved. Evolutions are Overdrive, Colossus and Phantom Chocolatier; card/Codex/Recipe/Unique text follows the path. Legacy hold/drag/swipe/warp gameplay is removed. Runtime jobs are capped, paused with combat, bound to player/basic/path/epoch and cleared at death/exit/reset/start/shutdown. Reuses painted Cocoa punch, bear impact and existing sounds; no new generated art. Actual-cast tests and browser fixture review cover the new mechanics; full checks and build:www passed on the merged v6.56.5 base. Owner phone feel/FPS/balance review pending.

# Previous delivery: v6.56.5 — restored Equipment

The owner restored the Equipment layout from before v6.56.2 while retaining v6.56.4 menu motion. This delivery is based on 4f48a561 and preserves that layout. Do not reapply the redesign without owner authorization.

# Previous delivery: v6.56.4 — responsive menu touch

Shared menus have frame-time independent momentum scrolling, immediate touch highlights, horizontal/vertical drag cancellation, stop-moving-list tap suppression, stale-velocity rejection and pointer/screen lifecycle cleanup. Fixed equipment footer stays aligned through existing scroll compensation. Atlas gestures and combat remain unchanged. Full checks/build and owner phone feel/FPS validation are separate; owner phone review pending.

# Previous delivery: v6.56.3 — equipment browsing and decision flow

Equipment uses instance cards with readable names/mod previews, All/New/Crafted/Favorite filters, newest/iLv/rarity/enhancement sorting and a paginated explicit-mod picker. Gacha and utility actions are under More tools. Selecting an item opens a dedicated detail page; Equip/Enhance, Compare and Craft stay pinned while details scroll. Compare starts with all normalized numerical stat gains/losses, including base/implicit/affix effects, and collapses unchanged mod rows behind a counted toggle. Full item mods remain visible with shared Prefix/Suffix headings. Existing action callbacks, enhancement costs/risks, protection guards and gear/save values remain; missing/destroyed items are handled. Fixed footer objects/zones are compensated by existing menu scrolling and cleared on screen builds. Focused tests cover browsing immutability, filters/sorts/mod intersections, actual render methods and scroll hit coordinates. Owner phone touch/FPS review pending.

# Previous delivery: v6.56.2 — equipment mods and comparison

Equipment selection shows full implicit/unique/prefix/suffix lines again, including equipped items. Compare opens a separate scrollable page with equipped/selected item names, base ATK/armor, wrapped mod values, tier and explicit increase/decrease/gained/lost/unchanged/different labels. Item arrows allow browsing without equipping; landscape Equipment also exposes Mods/Compare. Original equipment, crafting, enhancement, sell/dismantle guards and save values remain. Regression tests exercise actual render methods, long text at three viewports, missing mods, same-item inspection and navigation without item mutations. Owner mobile review pending.

# Previous delivery: v6.56.1 — endings, epilogues and growth

Two painted victory/defeat environments, all fifteen stage epilogue illustrations and three eight-frame growth effects are integrated. Sources/prompts/packing: assets/incoming/ending_growth. Runtime: assets/ui/results, assets/story/epilogues and assets/vfx/growth_*.webp. Portrait epilogues stack illustration and text; landscape separates them into columns. Story wording and Continue/Summary state guards remain; Rift skips epilogues. Painted backgrounds sit behind the existing summary/death panel and final victory. Level-ups, first mastery, character level gains in summary, Build selection, Evolution and Unique auto-upgrade have NORMAL alpha effects; world effects throttle and central cleanup cancels them, summary effects cancel on redraw/navigation/shutdown. Original EXP/TP/rewards/revive/save/gameplay calculations remain. Reward reveal/Jackpot and crafting art remain separate future work. Owner mobile visual/FPS review pending.

# Previous delivery: v6.56.0 — painted Talent icons

All 218 Core and Build path Talent nodes across seven heroes have individually mapped painted atlas icons. Runtime 128px frames: assets/art/talents; raw generated PNGs, normalized RGBA atlases, exact prompts, node/frame packing and contact review: assets/incoming/talent_icons. Tree nodes and selected details share the same art. Locked art is dimmed with a separate lock badge, ranks and capstone borders remain visible. Heroes/Talents menu group loads atlas sheets; missing art preserves emoji. Talent definitions, effects, ranks, TP costs, prerequisites, capstone exclusivity, reset/save and gameplay balance remain. tests/talent-icons.test.cjs compares the original definition hash and exercises actual rendering/point spending at three viewports, alpha contracts and missing art. Owner mobile visual review pending.

# Previous delivery: v6.55.99 — monster animation Batch 9

Batch 9 is implemented: seven Four-Season Conservatory and seven Root Throne species each have 16 authored movement/idle/action/hurt/death poses (224 total). Runtime lossless-alpha WebP: assets/art/ch2_seasons and assets/art/ch2_root. Raw/packed PNGs, exact prompts, manifest, packing and animated review: assets/incoming/ch2_s4_animations and assets/incoming/ch2_s5_animations. Equinox Colossus Elite shares the existing golem identity while retaining .42 scale and [48,80,80] circle. Four shooters have preparation/fire clips, both dashers have windup/dash and both bombers warn once per life. Existing stats, colliders, aura values (.76 Seasons/.78 Root), five/six-shot siege volleys, objective nodes, boss/miniboss controllers and P1–P5 balance remain. Root identity references use atlas cells 0/1/6/2/3/4/5 in named species order; the old generic fallback retains its original type/frame mapping. Batch 9 regression fixtures capture original combat at v6.55.98. All scoped art orders A–E are delivered; owner mobile visual/FPS and gameplay review remain pending.

# Previous delivery: v6.55.98 — Build path VFX

Five painted Build effects are integrated: Berry Blast, Shotgun muzzle flash, Glacier Bloom, Glacier Shatter (eight authored frames each), and static Frost Lance ground trail. Runtime alpha WebP: assets/vfx; raw/packed PNGs, exact prompt, frame metadata and review: assets/incoming/vfx_path_uniques. Effects use NORMAL blend, central tracked cleanup and original missing-art fallbacks. Existing three-per-200ms shatter visual budget remains; trail expiry removes art and transition cleanup removes both art and trail damage state. Damage/range/charge timing, freeze duration, three-second trail/0.4s damage ticks, twin dash and card effects remain. Owner phone visual/FPS review pending. Remaining art: batch 9, 14 ordinary season/root creatures.

# Previous delivery: v6.55.97 — Build card icons

Fifteen Build upgrade cards now have distinct painted icons: four Sniper, five Shotgun, three Glacier Bloom and three Crystal Impaler cards. The 4x4 source sheet keeps the final cell reserved/transparent. Runtime lossless alpha WebP: assets/art/build_cards; original/normalized sheet, 256px RGBA PNGs, exact prompt, packing and preview: assets/incoming/build_cards. Only upgrade iconKey mappings change; build-selection art, effects, ranks, prices, draft weighting and P1–P5 balance remain. Owner mobile visual review pending. Remaining art: batch 9 (14 ordinary season/root creatures) and Unique VFX.

# Previous delivery: v6.55.96 — Chef equipment art

Head Chef Medal and Golden Spoon Ring now use painted 256px RGBA icons through the existing gear image loader and shared equipment/crafting/Bazaar/reward views. Runtime: assets/gear/amulets/am_chef.png and assets/gear/rings/ri_chef.png. Combined sheet, original generation, exact prompt and packing metadata: assets/incoming/chef_gear. Prices, enhancement effects, stats and Royal Chef set bonuses are unchanged. Owner mobile visual review pending. Remaining art: batch 9 (14 ordinary season/root creatures), Unique build card icons and Unique VFX.

# Previous delivery: v6.55.95 — Elite and special creature art

Elite/special art batch B is implemented: Crown Sapling, Mini Jelly, Chapter 3 Elite, Feast Target and Mimic Chest each have 16 authored poses. Packed RGBA PNG/raw/exact prompts/packing/contact/animated review: assets/incoming/elite_summons; runtime lossless alpha WebP: assets/art/elite_summons. Crown Sapling uses C2-1 atlas cell 6 identity; Chapter 3 Elite uses the ash/gold crowned seed knight design from the brief. Feast carries a food plate and uses flee clips, without an attack clip. Mimic is a toothy living chest. Existing world sprite boxes/circle radii/centers are preserved when 62px generic Elite and 48px chest art become 256px frames. Mini Jelly keeps .36 scale and [70,58,70] circle. HP/damage/speed/EXP, Elite gates, Warden half-HP three-child split, Feast timers/Hunger share and Mimic chance/tier/reward remain. Animated Feast pool reuse cancels its escape fade and clears fleeing state; missing sheets retain original art. Boss/miniboss pose/death controllers remain separate. Owner mobile visual/FPS review pending. Ordinary season/root art (batch 9), Chef gear and card/Unique VFX art remain.

# Previous delivery: v6.55.94 — monster animation Batch 8

Seven Nectar Hive creatures including Tiny Grub receive 16 authored poses each. Flying species flap wings; Dartwing has windup/dash, both Pollen Sniper and Choir Moth have preparation/firing, Honey Bomb has a once-per-life low-HP warning. Runtime assets: assets/art/ch2_nectar. Original/raw/packed sources, exact prompts, packing and review: assets/incoming/ch2_s3_animations. Original HP/damage/speed/EXP, circles, wax guard aura and 0.74 guard multiplier, flower targeting, Choir Moth three-shot fan, caps and Story P1–P5 remain. Atlas cell 7 flower fallback, generic Elite and boss/miniboss art remain. Tiny Grub has an existing atlas/type mapping but no current spawn caller or special stat branch; its existing basic stats/1 EXP remain, without adding summons. Owner mobile visual/FPS review pending. Next: batch 9, Four-Season Conservatory and Root Throne.

# Previous delivery: v6.55.93 — monster animation Batch 7B

Seven Mycelium Marsh creatures including Sporeling have generated 16-pose sheets, RGBA PNG sources and lossless WebP runtime assets. Source/raw/manifest/exact prompts/packing/review: assets/incoming/ch2_s2_animations; runtime: assets/art/ch2_mycelium. Existing stage loading, per-species fallback and central presentation handle movement/idle/actions/hurt/death/freeze/pool reuse. Both Sniper and Oracle prepare/firing clips; Cap Hopper has windup/dash; Mold Sac warns once per life. Original HP/damage/speed, collider circles, guard aura, Drifter acid, Mold Sac two-child split, zero Sporeling EXP, live caps and P1–P5 balance remain. Old atlas cell 7 stays for Clean Air Wisp; generic Elite and boss/miniboss art are outside 7B. Packing reuses scripts/pack-canopy-animations.py with --batch mycelium; default 7A mode remains intact. Owner mobile visual/FPS review pending. Next: monster batch 8, Nectar Hive including Tiny Grub.

# Previous delivery: v6.55.92 — monster animation Batch 7A

Six Fermented Canopy species have generated 16-pose sheets, packed RGBA PNG sources and lossless WebP runtime assets. Source/raw/manifest/exact prompts/packing/review: assets/incoming/ch2_s1_animations; runtime: assets/art/ch2_canopy. Stage loading, original atlas fallback, movement/idle/action/hurt/death, shooter windup, bomber warning, freeze/thaw and pooled reset use the existing presentation controller. Original combat, collision circles, Story P1–P5 and pacing are preserved. Audit correction: C2-1 Elite is separate Crown Sapling (atlas cell 6), not Root-Back Beetle; its art stays intact and its animation is now listed in batch 10. Owner performs mobile visual/FPS review; pending. Next monster batch: 7B, seven Mycelium Marsh creatures including Sporeling. See docs/MONSTER_ANIMATION_PLAN.md and docs/art_orders/14_REMAINING_ART.md.

# Previous delivery: v6.55.91 — P5 all-hero Story drafts

P4 Story draft guarantees now cover Yuzu/Cocoa/Taro/Sesame across 12 existing paths. Berry and all heroes before path selection receive eligible core attack choices. Recovery preserves one path/core choice; full/banished upgrades remain excluded. Existing authored effects, ranks, milestones, special-mode/noSpecial pools, P1 earned EXP, P2 pickups, P3 Hunts and P4 cadence remain unchanged. Owner has not played P4 and explicitly requested keeping current values; no power/crowd/boss retuning. See docs/ALL_HERO_DRAFTS_P5_2026_10_08.md. P1–P5 code implementation complete; mobile/balance playtesting remains pending.

# Previous delivery: v6.55.90 — P4 Story build choices and late-wave pressure

Normal Story Strawberry/Mint drafts guarantee an eligible chosen-path upgrade, plus an eligible shared attack choice when slots allow; critical healing preserves the path slot. Banished/maxed cards stay excluded, noSpecial loot and special modes keep weighted pools, and special milestone screens keep their gates. Stage 3–15 late objective waves refill at 1.4s/5 foes then 1.2s/6 foes, within existing live/shooter caps and finite reserves. Stages 1–2, timed Swarm, replay cadence, mini/boss modes and special modes retain their pace. P1 earned EXP, P2 pickups and P3 staged Hunts remain. See docs/BUILD_PRESSURE_P4_2026_10_08.md. Owner gameplay/mobile tuning is pending; P5 remains pending.

# Previous delivery: v6.55.89 — P3 staged Story missions

Story Hunts alternate clear-to-Elite steps (6/8/10 ordinary kills per round by chapter), retaining marked-target counts. Opening fill ends with one Elite showdown. HUD displays step progress. Intermediate transitions pay no reward and preserve P1 earned EXP/P2 pickups. Objective-owned Elite retries survive upgrade pauses and missing targets; clear steps suppress Elite spawning/curse. Exhausted clear-step reserves replenish only missing required foes within live caps. Recipe/Rift/Boss Rush/Endless/Tutorial and replay meter retain their flows. See docs/STAGED_MISSIONS_P3_2026_10_08.md. P4/P5 remain pending; owner gameplay/mobile tuning remains required.

# Previous delivery: v6.55.88 — P2 field recovery and earned-EXP magnets

P2 is implemented for Story across all 15 stages. Hearts heal 18% max HP with item bonuses (35% max HP ceiling), remain usable later at full HP, and obey a shared 2-ground/4-per-stage cap and 25s drop interval; mini can bypass the interval only. Elite heart chance stays 18%, crate chance is 20%, ordinary foes never drop hearts. Magnets use 1-ground/3-per-stage/35s limits, require earned ground EXP for combat drops, and have kill-weighted bad-luck protection. No guaranteed post-mini Story magnet; P1 already gathers earned orbs. Empty Story magnets remain on the ground. Story lifesteal/lifeOnKill share 3% max HP recovery per active second and respect no-heal/pact rules; Hungry Pact disables items only as its description promises. Stage entry resets limits; wave transitions retain them and ground items. Story crowds, kill EXP and rewards from P1 remain. Special modes keep prior drop rules/heal amount, while full-HP/zero-effect heart preservation is shared. Actual-method pickup regressions, full checks and www build pass. User owns all gameplay/mobile/balance testing. P3–P5 remain pending. See docs/FIELD_PICKUPS_P2_2026_10_08.md.

# Previous delivery: v6.55.87 — P1 earned growth

P1 is implemented: story combat EXP is earned per defeated enemy, no combat issuance cap and no automatic missing-EXP top-up. storyEnemyXp uses 2x authored enemy EXP, Hunt target 24 and miniboss 60. Five successful encounter rewards are fixed 20/30/40/50/60 (200 total), not a guaranteed end-stage level. Failed/timeout objectives only collect earned orbs. Settlement tracks questPaid to prevent duplicate reward; replay mini gets 40, final progress pays remaining 160, without changing shared quota. Story orb allocation failure pays earned EXP immediately; normal collection/completion each apply XP multiplier once. Final-boss escorts also grant earned EXP; boss defeat gathers their earned orbs without a second objective bonus. Linear Story level curve, spawn caps/quotas/timed Swarm, Hunt recovery, optional Mint in Stage 3 and boss HP tuning stay. Tutorial/Recipe/Rift/Boss Rush/Endless retain original EXP. Tests now prove more actual kills -> more EXP and levels, harder targets matter, collected/uncollected earned parity, no completion compensation, failure/replay idempotence, full orb pool fallback and multipliers across 15 stages. Full checks/www build pass; actual gameplay balance remains user-owned. P2 health/magnet/drop balance and subsequent quest/card phases are pending, not included in P1. See docs/EARNED_GROWTH_P1_2026_10_08.md. Old quota/guaranteed-Lv18 notes below are historical.

# Previous delivery: v6.55.86 — recover missing Hunt targets

Reported C1-5 wave4 Hunt stuck with no monsters. Found a lost-retry path: failed spawn used a one-shot timer whose callback dropped the retry if level-up was open. Hunt now owns a retry deadline and actual objective tick ensures one marked target while playing; failures retry every 1s, defeated targets have a 700ms gap. Recovery handles a disappeared target without crediting a kill, avoids duplicate targets, and has no delayed callback crossing objectives/runs. Story ordinary reinforcements reserve one live slot when Hunt lacks a target; reserved target bypasses ordinary quota but shares hard live cap. Target resets pooled alpha/flee/blink state and cancels old tweens. Spawn and active target positions clamp inside arena; flee stops at the arena edge. Quest targets/progress/rewards, Swarm tuning and Story XP budget are unchanged. Actual-method tests cover C1-5 wave4 cap exhaustion plus level-up, full pool, all 15 stages sequential Hunt completion, disappearance, dedup, arena bounds and objective/mode replacement. Full check/build pass; user owns in-game/mobile verification.

# Previous delivery: v6.55.85 — restore timed Swarm pressure

Player feedback: v6.55.84 reduced crowds too far and timed Survive the Swarm exhausted its reinforcement quota before the countdown. Timed story Swarm now replenishes until waveTimer reaches zero, with hard live caps and unchanged bounded EXP. This exemption is only active timed Story survive, not objective/replay/mini/boss/Endgame. Base story live caps 18/22/26/30/34 (+4 per later chapter); Swarm adds 6, movement objectives use 80%. Timed refill: groups 6–8 every 1.2s below 85% cap, surge pulses at ~10s then every 14s, max 10–14 in available slots. Other objective/replay refill: 4–5 every 1.6s below 80%. Finite objective quotas now 50/56/64/72/80; replay shared quota 240. XP per enemy still uses original 30/32/36/40/44 units (replay 182), so more reinforcements do not dilute early EXP. Combat/settlement cap remains 1020 base EXP total and Lv5/8/11/14/18 milestones. Timed reinforcements can grant normal Sugar within the fixed encounter duration, but cannot extend its timer or EXP budget. Mini/boss caps, Stage 3 free hero choice and Story HP scaling remain v6.55.84. Actual stage-loop regressions prove new enemies still arrive in the final five seconds under rapid clears, live caps hold for slow clears, and settlement EXP matches both. Full checks/build pass; user owns in-game/mobile balance review.

# Previous delivery: v6.55.84 — finite story waves and fair EXP

All 15 story stages use finite shared spawn quotas, lower live caps and a linear in-stage EXP curve (next level = 12 + 6*(level-1)). Five encounter budgets 84/126/180/234/396 total 1020 base EXP and milestones Lv5/8/11/14/18; slot 3 is the existing mandatory miniboss, not an extra quest. Combat gets rounded 60%, completion pays the remainder plus unused combat budget, collecting issued active orbs first. Failed orb allocation does not consume budget; settlement is idempotent and EXP multipliers apply once. Quotas 30/32/36/40/44 include ordinary elites, summons and boss escorts; Hunt targets are reserved outside reinforcement quota but share live caps. Base live caps 12/14/16/18/20, +4 per later chapter; movement objectives use 75%, shooters max 2/3/4. Spawn batches 3–4 every 2.4s, refill below 60%; no extra story swarm burst or pressure expansion. Miniboss live caps 8/10/12 and final-boss caps 4/6/8; final adds have a separate finite 8/12/16 quota, no EXP. Quota limits prevent unbounded EXP and Sugar farming. Kill-count HP escalation is disabled for finite story waves; boss level HP growth is 2.5%/level (Endgame stays 5.5%). Stage 3 forced Mint gate removed, optional introduction retained. Existing quest types/targets/art remain, fill target matches quota, story overtime preserves bounded EXP. Successful quests clear remaining enemies immediately and pause for all queued cards. Cleared-stage replay: one shared 182 quota, goal 140 progress, 390 base XP checkpoint at mini defeat, 1020 total before final boss. Existing scheduleStageEvent waits through upgrades. Recipe/Rift/Boss Rush/Endless/tutorial retain their own rules. Automated checks and www build pass; user owns all in-game/mobile/balance testing, especially Stage 1–2 regression and Stage 3 Mint feedback. See docs/STORY_WAVE_BUDGET_2026_10_08.md.

# Previous delivery: v6.55.83 — Strawberry/Momo S1–S5

Strawberry/Momo is one hero (runtime momo). S1–S5 code is complete: focused ordinary cards use path/shared/universal 65/20/15 weights, with foreign-path exclusion, critical-HP Recovery and exhausted-pool fallback. Basic and Unique descriptions are distinct; count overflow converts to power, and existing upgrade IDs/ranks remain stored and visible in Recipe builds. Sniper automatically charges one heavy seed (340ms +60ms per Heavy Draw rank); dash/hurt releases a weaker partial shot. Extra seed investment adds 12% power each. Heart Railgun grants full Basic +30% power/10 target penetration and fully charged manual Unique +40% damage. Shotgun caps at 12 pellets, overflow +8% power each; Petal Breacher grants +35% power, +20% close impact and a heavy center pellet without automatic piercing. Ricochet still bounces after Evolution, visits each enemy lifetime once, caps at 8 bounces and additive 2.2x growth; Heart Pinball adds two bounces and a 25% final splash. Isolated surviving bosses receive a bounded fallback impact (max 80% seed base power). New path cards: Heavy Draw, Heart Slug, Seeking Hearts and Lone Heart. Shared active seed cap 32, splash max 16 targets, painted splash VFX max 3/200ms. Basic volleys, charges and delayed Unique hits guard run epoch and basic identity; pooled metadata resets. Actual-method regression/stress checks, full npm check and www build pass. User performs all in-game/mobile/balance/FPS testing; those results remain pending. Reused existing painted art. See docs/STRAWBERRY_MOMO_AUDIT_2026_10_08.md. Mint and monster batches remain independent.

# Previous delivery: v6.55.82 — Mint M4 path Evolutions + Strawberry/Momo audit

Mint M1–M4 implementation is complete. Existing path/evolved save fields now select Hailstorm Arsenal (barrage: six queued 70%-power lances every 4s), Absolute Zero (glacier: +65% opening Shatter radius, +1 chain step up to 3, still six bursts), or Heaven Piercer (pierce: every third successful evolved full throw +35% power, 8+rank penetration and +35% Rupture). Partial/capped shots do not advance the evolved cycle. Cards/Codex/Recipe editor show path Evolutions. All Mint lances/shards share a 24-active cap; shards max 6/burst and 12/200ms; reaction VFX max 3/200ms. Glacier blooms replace shard spray and map Shard Bloom investment to power; excess Glacier lance count becomes +12% bloom power each. Standard lance fallback timers and Arsenal use run-scoped artDelay; stale projectile epochs reject hits. Heavy impact is throttled to 25ms hit-stop/350ms. Actual-method stress/regression checks and www build pass; user performs all in-game/mobile/balance/FPS testing. Reused painted art, no new sprite assets. Strawberry/Momo are one hero (runtime momo); audit documents Ricochet losing bounces after Evolution, count/text inconsistencies and proposed S1–S5, not implemented. See docs/STRAWBERRY_MOMO_AUDIT_2026_10_08.md. Monster batches remain independent.

# Previous delivery: v6.55.81 — Mint Crystal Impaler M3

Crystal Impaler automatically charges one heavy lance (320ms, +80ms per Heavy Draw rank). Dash/hurt releases a weaker partial shot without adding or consuming Impale. Full hits add Impale (max 3, expires after 5s); the next full hit triggers Crystal Rupture with a 600ms target cooldown. Targeting prefers boss/miniboss, then elite, then ordinary enemies. Heavy Draw, Impaler and Executioner cards added; Overpenetration preserves the old p_coldblood ID. Extra lance investment converts to +12% damage per extra lance; old Shard Bloom ranks improve Rupture. Existing Unique can apply full-charge Impale. Phase gates, pooled resets, run cancellation and duplicate overlap are covered by actual-method tests. Full automated checks and web build pass. User owns in-game/mobile testing. Next: M4 path Evolutions and visual polish; monster batches remain independent.

# Previous delivery: v6.55.80 — Mint Glacier M2

Glacier now builds three Frost stacks on Frozen/Brittle targets; the next frost hit triggers Shatter or Crystal Rupture. Bosses/minibosses and explicit freeze-immune foes use three-second Brittle without hard freeze. Existing Frozen path/Talent/mod bonuses also affect Brittle. New cards Deep Freeze and Chain Shatter retain existing path IDs and all prior ranks. Reaction caps: two propagation steps, six bursts per reaction and per 200ms window, 24 neighbors per burst, three painted VFX per window, 450ms target cooldown. All damage scales from Frost Lance power, never max HP. Phase immunity is respected; spawn/pool reset clears stacks and uses a separate lifetime token. Glacier Unique detonation is run-scoped/cancelable and guards recycled targets. Full automated checks and web build pass. User owns in-game/mobile testing; balance/visual acceptance awaits their feedback. Next: M3 Crystal Impaler charge/Impale/Rupture, then M4 Evolutions/polish. Monster art batches remain independent.

# Previous delivery: v6.55.79 — Mint build paths M1

Glacier Bloom / Barrage / Crystal Impaler names now share existing runtime IDs glacier/barrage/pierce. Ordinary Mint rolls use 65/20/15 path/shared/universal weights with exhausted-pool fallback and critical-HP Recovery; foreign path upgrades and rapid-fire cards on non-Barrage paths are excluded. Packed Quiver and all excess Barrage lance bonuses convert above the three-lance cap into +18% shard damage per excess lance, including after Evolution. Existing Talent/gear IDs and invested ranks remain valid; Endgame old off-path investment stays visible/costed/applied. Regression tests, full checks and web build pass. Browser smoke/phone visual review pending (Chromium download invalid ZIP). Next Mint task: M2 Glacier Frost stacks/Brittle/chain Shatter; M3/M4 remain planned. See docs/MINT_BUILD_PATH_REWORK_2026_10_07.md. Monster animation 7A/7B status is independent and unchanged.

# Previous delivery: v6.55.16 — monster animation commit 6

Ten real 16-pose sheets cover Chapter 1 stage 5 and Chapter 3 ordinary monsters, plus Stage 5 Elite. Runtime: assets/art/monster_batch6; source/manifest/prompts/packing/review: assets/incoming/monster_batch6. Original Chapter 3 apparent sizes, combat stats, collision circles and action timers are preserved. New Stage 5 keys use one authored defeat ghost. Actual-method tests, full checks and web build pass; phone visual/performance review is pending. Remaining commits 7–10; next is Chapter 2 stages 1–2 including Sporeling. Chapter 3 generic Elite remains in commit 10. See docs/MONSTER_ANIMATION_PLAN.md.

## Previous delivery: v6.55.15 — monster animation commit 5

Chapter 1 Ice monsters now use five real 16-frame painted sheets (Wisp, Shard, Caster, Frost Bubble, Guardian), including Guardian Elite. Runtime: assets/art/ch1_ice; sources/manifest/exact prompts/packing/review: assets/incoming/ch1_ice_animations. Combat values, timers, original collision circles and frostbite flags are preserved. Actual-method tests, full checks and web build pass; phone visual/performance review is pending. Remaining monster animation commits 6–10; next is commit 6 (existing Chapter 1 stage 5 and Chapter 3 sheets). See docs/MONSTER_ANIMATION_PLAN.md.

## Previous delivery: v6.55.14 — monster animation commit 4

Chapter 1 Fire monsters now use five real 16-frame painted sheets (Ember, Chili, Grinder, Pressure Pot, Golem), including Golem Elite. Runtime: assets/art/ch1_fire; source/manifest/exact prompts/packing/review: assets/incoming/ch1_fire_animations. Chili has left-facing art and separately repaired dash/recovery poses; Pressure Pot also has left-facing art; Ember, Grinder and Golem face right. Combat values, colliders and timers are preserved. Actual-method tests, full checks and web build pass; phone visual/performance review is pending. Remaining monster animation commits 5–10; next is commit 5 (Ice). See docs/MONSTER_ANIMATION_PLAN.md.

## Previous delivery: v6.55.13 — monster animation commit 3

Chapter 1 Drain monsters now use five real 16-frame painted sheets (Slime, Dasher, Caster, Bomber, Tank), including the Tank Elite. Runtime assets: assets/art/ch1_drain; source/manifest/prompts/review: assets/incoming/ch1_drain_animations. Combat stats, hitboxes and attack timing are unchanged. Tests and web build pass. Phone visual/performance review is pending. Next requested batch is commit 4 (Fire); commits 4–10 remain. See docs/MONSTER_ANIMATION_PLAN.md.

## Current release — v6.55.12 (Monster animation commit 2)

Six Chapter 1 ant species have generated raster walk/idle/action/hurt/death sheets. PNG sources, prompts, packing report and animated review preview: assets/incoming/ch1_ant_animations. Runtime WebPs: assets/art/ch1_ants. Animated selection precedes old readable/static fallback; source frame size stays 96px. Spitter/Acid prepare shots without changing cadence; Scout windup/dash and contact bite hooks use authored frames; living injured bombers show a one-time warning. Both authored facing directions are supported. Actual-method tests prove eight role mappings and original HP/damage/scales/circles. Full checks/web build pass; phone review pending. Remaining monster commits 3–10; next: Drain monsters. See docs/MONSTER_ANIMATION_PLAN.md.

## Current release — v6.55.11 (Monster animation commit 1)

Central monster presentation now owns idle/move and timed action poses, pauses animation while frozen, clears pooled state, and keeps walk-sheet proportions stable. Existing Acid Ant and stage 5 reset timers were removed. Hunt and Mini Jelly texture overrides reset presentation correctly. Optional action/death clips can be registered by later art batches; no new monster art in this commit. Actual-method tests and full checks/web build pass; phone visual review pending. Next: commit 2, Chapter 1 ant animation. Full 10-commit plan and integration schema: docs/MONSTER_ANIMATION_PLAN.md.

## Current release — v6.55.10 (VFX art batch 5)

Painted Recipe meteor, orbiting lollipops and Dango helper replace runtime emoji presentation. Source PNGs: assets/incoming/vfx_recipe_summons; lossless WebPs: assets/vfx. Meteor warning/impact reuse batch 4 shock art. Combat and targeting values remain unchanged. All summon art clears on transitions; meteor epoch guard prevents damage crossing runs. Actual-method tests cover meteor timings/damage/cancellation, summon reuse/expiry and original helper shots. Full checks/web build pass; phone visual/performance review pending. All five scoped VFX batches are created and integrated; see assets/incoming/vfx_mint/NEXT_BATCHES.md.

## Current release — v6.55.9 (VFX art batch 4)

Eight painted Recipe effects: shock, burst, freeze, sour, cleanse, immunity, burning ground and pulling hole. PNG sources: assets/incoming/vfx_recipe_fields; runtime WebPs: assets/vfx. Original combat values are preserved. Zone tweens stop at expiry; all tracked art and recipe zone references clear on transitions. Full automated checks/web build required; phone visual review pending. Remaining: batch 5 meteor, orbiting candy and helper.

# ส่งงานต่อให้ AI ตัวถัดไป (อัปเดต v6.55.12 · 4 ต.ค. 2026)

> อ่าน `CLAUDE.md` ให้จบก่อนทุกครั้ง (กติกา สาขา และวิธี release อยู่ในนั้น)
> **สาขาเดียว:** `claude/vampire-survival-mobile-game-yo9e8w` · คุยกับเจ้าของเป็นภาษาไทย · ข้อความในเกมเป็นภาษาอังกฤษ
> **วิธีทำงานกับเจ้าของ:** อ่านหัวข้อ C แล้ว **เสนอเป็นตัวเลือกให้เจ้าของเลือกเองก่อนลงมือ** (เจ้าของเป็นผู้กำกับ ไม่เขียนโค้ด)

## Previous handoff — v6.55.8

VFX art batch 3 is integrated too: purple Void Pull, jam Relic and Great Hunger metamorph. Run-scoped art timers cancel on transition; original combat/phase parameters retained. Remaining: batches 4–5.

VFX art batches 1 and 2 are integrated: Mint shards/shatter/Gale; Strawberry charge/wind; shield bubble. See assets/incoming/vfx_mint/NEXT_BATCHES.md for batches 3–5. Preserve existing combat timing/colliders. Review on phone; automated cleanup/pooling/shield tests and web build pass.

Source of truth: the latest branch/src/ (game.js is generated from src/NN-*.js since v8.3.11 — see src/README.md), not historical task/version entries below. Work continued from v6.55.5 (6a36a21).

Implemented: painted Strawberry/Momo Sniper projectile for automatic shots and charged Unique; Boss Loot/Mystery card lifecycle cleanup including cancelled reveals and duplicate Keep guard; Mint Piercer damage 1.60 → 1.75. New VFX retains the original projectile collider and is cleaned on pool reuse/expiry/stage exit.

Checks: full automated suite and web build pass. Local Chromium unavailable; phone playtest remains necessary. Next review: Boss Loot Keep/Double/Reroll then start a new stage; pink projectile direction/readability; modest Piercer damage buff. Older pending-art and version entries below are historical and must be checked against current runtime before acting.

## A. ขั้นตอน release (ทุกครั้ง)
1. bump `GAME_VERSION` (game.js ~บรรทัด 45) และเพิ่ม `CHANGELOG` ต่อจาก `const CHANGELOG = [` (ข้อความภาษาอังกฤษ)
2. แก้บรรทัด 8 ของ `scripts/validate-game-content.mjs` ให้เป็นเวอร์ชันเดียวกัน
3. `node --check game.js && npm run check`
4. เทสแบบ headless ด้วย playwright:
   - chromium อยู่ที่ `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`
   - เปิด server ด้วย `npx serve -l 8934 .`
   - รอให้ `__g.scene.getScene('Game').state==='menu'` แล้วค่อยเรียก `startRun(i)`
   - ต้องไม่มี `pageerror`
5. อัปเดต CLAUDE.md หมวด §4 (บรรทัดหัว "สถานะปัจจุบัน" + bullet ใหม่ใต้หัว)
6. commit เป็นภาษาอังกฤษ แล้ว push ด้วยลูปนี้ (มี AI ทำอาร์ตอีกตัว push สาขาเดียวกันอยู่):
   ```sh
   for i in 1 2 3; do git pull -q --no-rebase origin <branch> && node --check game.js && git push -q -u origin <branch> && break; sleep 3; done
   ```

## B. งานที่ยังค้าง (เรียงตามความสำคัญ)
**Sugar Orders v5.84:** ดู `docs/SUGAR_ORDERS.md` · Bazaar มีแท็บ Orders และรางวัลตอนเคลียร์ด่านปกติ · รอทดสอบมือถือ/ราคา · `game.js` กู้ไฟล์เต็มแล้ว ตรวจขนาดและ `node --check` ทุกครั้งก่อน push
**Feedback เล่นจริง 14 ข้อ:** `docs/PLAYTEST_FEEDBACK_2026_09_27.md` เป็น checklist หลัก · v5.82–5.83 ลงโค้ดข้อ 1–5, 7, 10–14 แล้ว แต่ยังรอเล่นมือถือ · ข้อ 6/8/9 ยังต้องตรวจสาย/การ์ด Mint และความต่าง Cocoa
**Strawberry Build Path:** ดู `docs/STRAWBERRY_BUILD_FEEDBACK_2026_09_27.md` · v5.82.0 ทำโค้ด Shotgun/Ricochet/Sniper/Unique แล้ว รอเล่นจริงบนมือถือก่อนจูนเพิ่ม · ชื่อสายแสดงบนการ์ดตั้งแต่ v5.81.0
**Feedback 27 ก.ย. — ทำแยก commit:** 1 พลั่ว ✅ v5.72.0 · 2 Daily Challenge ✅ v5.73.0 · 3 สัญญาณ Mimic ✅ v5.74.0 · 4 badge งาน/รางวัล/อัปเดต ✅ v5.75.0 · 5 ตัวละครหลักปลดตามด่าน: Mint/Cocoa ✅ v5.76.0; Taro/Sesame รอพัฒนา (แผนใน CHARACTER_UNLOCK_PLAN.md) · 6 Chapter 1 ด่าน 1–3 แบบกำหนด ✅ v5.77.0 · 7 กิจกรรมเสริม Sugar Courier/Supply Cache ✅ v5.80.0

**ทุกข้อด้านล่างยังไม่มีใครเล่นจริงบนมือถือ ต้องรอผลจากเจ้าของมาจูน**

1. **จูนด่านแรกให้ผู้เล่นใหม่ (v5.71)**
   - ตอนนี้ด่าน 1 ระดับ Normal ใช้ `newbieGuard()` ลดดาเมจที่รับเหลือ ×0.6
   - ตัวที่ไม่ใช่ basic ถูกเปลี่ยนเป็น basic 55% (ใน `spawnWaveEnemy`)
   - ถามเจ้าของว่าตอนนี้ง่ายไปหรือยากไป
2. **ภารกิจเห็นชัดขึ้น (v5.71)**
   - `waveObjTxt` ขนาด 15px, เด้งเตือนทุก 12 วินาที, banner "MISSION:" ค้าง 3.8 วินาที
   - ถ้าเจ้าของยังบอกว่าไม่เห็น ไอเดียต่อไป: ลูกศรชี้เป้าให้ใหญ่ขึ้น, ข้อความแนะนำใต้ตัวละคร, หยุดเกม 1 วินาทีตอนเริ่มภารกิจ
3. **เพลงบอส (v5.70.2)**
   - `Sfx.duckBgm` ไม่ลดเสียงเพลงแล้วสำหรับเสียงสั้นกว่า 1 วินาที ระหว่าง `_bgmIntense`
   - รอเจ้าของยืนยันว่าเพลงไม่ติด ๆ หาย ๆ แล้ว
4. **โกโก้ (v5.53–5.70) ยังต้องจูนจากการเล่นจริง**
   - ระบบที่เกี่ยวข้อง: คอมโบ 5 จังหวะ, dash ชาร์จ `_dpCh`, Bear Beat Rush (กดค้าง ลากเส้น ปัดลูกศร)
   - ค่าที่อาจต้องจูน: `RHYTHM`, `cocoaDashRecharge`, `PER`, `unit` ใน `cocoaBeatBurst`
   - ไอเดียที่ค้าง: แตะเปลี่ยนหมัด 1 ตัว, โหมด Auto
5. **อาร์ตจาก AI อีกตัว**
   - ไฟล์เข้ามาที่ `assets/incoming/<batch>/` → แปลงเป็น webp (PIL q82–85) ไปไว้ `assets/art/<batch>/` → เพิ่มเข้า `ASSET_IMAGES`
   - อัปเดตสถานะใน `docs/art_orders/README.md` เป็น 🟩
   - ที่ยังรอ: ศัตรู/มินิ/บอส Ch3 (03/04), Kitchen icons `fr_*` (07, ต้องเพิ่ม hook), Pinnacle (08), การ์ดด่าน/พื้นหลังหน้า `stage_card_sNN`/`screen_*` (09A–B, ต้องเพิ่ม hook), decor ด่านอื่นนอกจาก C2-1 (`STAGE_DECOR`)
6. **ระบบที่เพิ่งเสร็จแต่ยังไม่ได้จูน**
   - Flavor Recipe/Kitchen, Temple Depths (กระดานใหญ่ พลั่วอาจไม่พอ), Recipe Maps endgame
   - กล่องมินิบอสแบบวงล้อ, Affix slot, Relic, Bonus Challenge
7. **พักไว้ตามที่เจ้าของสั่ง (Play Store)**
   - ปุ่มลบบัญชีในแอป, store listing, keystore, closed test 12 คน × 14 วัน, Data safety

## C. ความเห็นจากมุม "ผู้เล่น" (AI ตัวก่อนเขียนไว้) → เสนอให้เจ้าของเลือก
ความรู้สึกรวม: เกมมีระบบเยอะมากและหลายระบบลึก แต่ผู้เล่นใหม่จะงงและเหนื่อย ปัญหาหลักตอนนี้ไม่ใช่ "ขาดฟีเจอร์" แต่เป็น **ความชัดเจน ความลื่น และจังหวะความสนุกช่วงแรก**

**กลุ่ม 1 — ผู้เล่นใหม่ (แนะนำทำก่อน)**
1. **30 นาทีแรกเปิดทีละระบบ:** ตอนนี้ Hub มีทั้ง Weave, Gear, Craft, Bazaar, Kitchen, Depths, Rank Perks, Codex… ควรล็อกแล้วปลดทีละอย่างตามด่านที่ผ่าน พร้อมป้าย "NEW!" และไกด์สั้น ๆ 1 หน้า
2. **หน้าตายต้องบอก "ทำอะไรต่อ" ชัดกว่านี้:** เช่น "มินิบอสพุ่ง → กด Dash ตอนเห็นเส้นแดง" (ทิปตามสาเหตุที่ตาย)
3. **คำเตือนก่อนโดนท่าแรง:** ตัวพุ่งและมินิบอสควรมีเส้น/วงเตือนที่ใหญ่และชัดกว่านี้ในด่าน 1–3

**กลุ่ม 2 — ความรู้สึกตอนเล่น (game feel)**
4. **มอนตายต้องสะใจกว่านี้:** เสียงและเอฟเฟกต์ตอนตายเป็นกลุ่ม, เก็บ EXP แบบดูดเข้าตัวเป็นสาย
5. **ช่วงกลางรันสั้นลง:** เวฟ survive บางด่านยาวจนเบื่อ ควรลดเวลาหรือใส่ event เล็ก ๆ (กล่องตกจากฟ้า, ฝูงทองวิ่งผ่าน)
6. **อ่านจอง่ายขึ้นเวลามอนเยอะ:** กระสุนศัตรูควรมีขอบสว่าง/สีเดียวกันทั้งเกม ไม่กลืนกับพื้น

**กลุ่ม 3 — เหตุผลให้กลับมาเล่นทุกวัน**
7. **ภารกิจรายวัน 3 ข้อ** (ฆ่า 300 ตัว, ผ่านด่านด้วยตัว X, ขุด 5 ครั้ง) ได้รางวัลด้าย/พลั่ว
8. **Login streak 7 วัน** (วันที่ 7 ได้ของดี)
9. **เป้าหมายระยะยาวที่เห็นบนหน้า Hub:** แถบ "ถัดไปปลดอะไร" หรือเส้นทาง Chapter

**กลุ่ม 4 — เนื้อหา**
10. **Chapter 3 ยังเป็นอาร์ตชั่วคราว** และบอสใช้ท่าทั่วไป → ควรมีท่าเฉพาะตัวละ 1–2 ท่าเหมือน Chapter 2
11. **ตัวละครแต่ละตัวยังต่างกันแค่อาวุธ:** เพิ่ม "ท่าไม้ตายวิดีโอสั้น" หรือเนื้อเรื่องเล็ก ๆ ของแต่ละตัว
12. **Pet ติดตัว 1 ตัว** (ยิงช่วย/ดูดของ) = ความน่ารักตรงธีมโมจิ และขายสกินได้ในอนาคต

**กลุ่ม 5 — ความเสถียร**
13. **Performance บนมือถือรุ่นกลาง:** ให้เจ้าของลองเล่นด่าน C2 ตอนมอนเยอะ แล้วรายงาน FPS (มี `tickPerf` ปรับอัตโนมัติแล้ว แต่ยังไม่มีใครเทสบนเครื่องจริง)
14. **Save/Cloud:** เทสเปลี่ยนเครื่องแล้วเซฟตามมาครบไหม ก่อนขึ้น Store

**คำแนะนำให้ AI ตัวถัดไปพูดกับเจ้าของ:**
> "ผมแนะนำเริ่มจากกลุ่ม 1 (ข้อ 1–3) เพราะคนเล่นใหม่เลิกเล่นเร็วที่สุดตรงนี้ จากนั้นกลุ่ม 3 (ข้อ 7–8) ให้คนกลับมาทุกวัน อยากเริ่มข้อไหนครับ? เลือกได้หลายข้อ"

ให้ทำทีละข้อ ข้อละ 1 commit/เวอร์ชัน และถามผลจากการเล่นจริงทุกครั้ง
