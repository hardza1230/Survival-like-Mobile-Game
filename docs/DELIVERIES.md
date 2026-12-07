<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.120 — Ritual side-mission soft-lock fixed, Support walk animation, current loading tips

- **Owner bug (screenshot, C1-3):** after a Ritual (Grandma’s Pot) that ran as a **side mission**, closing Grandma’s Table called `gpFinish` outside `stackRun`, so `completeWaveObjective` never reached `stackComplete`. The side mission stayed in its table phase and the wave timer (paused during side missions) sat at "Warm-up 44s". `gpPopup` now remembers `inStack` and finishes through `stackRun`; `gpTick` also ends a leftover popup-table phase at once.
- **Owner bug:** the Support bot did not play its run sheet while walking. The walk state came from "far from target", so following the hero in small hops or being pulled back by the leash looked frozen. It now comes from real movement per frame (>25 px/s, held 0.18 s).
- **Owner:** loading-screen tips rewritten for the current game (15 tips: Support bot, side missions pause the timer, Grandma’s Pot, Build Paths, Weave, Delve, Rewards). Same list in `index.html` and `LOAD_TIPS` (src/05).
- Docs: v8.3.118 rows that v8.3.119 had relabelled are restored, and v8.3.119 rows added.
- Test: `owner-fixes-83120`.

# Previous delivery: v8.3.118 — Your Support hero is a bot that fights on its own, then casts its Unique

- **Owner 6 Dec (all recommended options):** after the call, the Support lands and buffs you (8 s) right away, then walks on its own for **10 s**, chasing the nearest foe within **250 px** of the main hero and hitting every 0.5 s for **40%** of the main hero's real damage per second.
- Uses the hero's **real art**: run sheet `char_<id>_run` and its own projectile/hit VFX (`SUPPORT_BOT_FX`: Momo seed, Mint shard, Cocoa punch (melee), Taro spark, Yuzu arrow, Sesame orb). Stage-lazy only for the chosen Support. No art = order 110 shot → colour circle.
- At 10 s: cut-in with the Unique name, 0.9 s charge, then its **real Unique** once (Momo Strawberry Rebound / Yuzu Meteor Peel fall on targets · Mint Mint Gale / Cocoa Colossus Fist / Taro Plasma Field ring · Sesame Prism Barrage beams), then it vanishes. Per target = max(kit base × 40%, main DPS × 0.4 × 2 s), bosses ×0.8.
- Config: `SUPPORT_BOT=true, SUPPORT_BOT_SEC=10, SUPPORT_BOT_LEASH=250, SUPPORT_BOT_SPD=230, SUPPORT_BOT_CAST_MS=900, SUPPORT_BOT_UQ_POW=.4, SUPPORT_BOT_UQ_SEC=2`. Turning `SUPPORT_BOT` off restores the v8.3.115 stand-and-shoot mode.
- Test: `support-bot-83118`.
