<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.52 — Cinematic opening polish

- Owner (29 Nov): overall OK; transitions felt light, wants clearer interaction and zoom that focuses on the story.
- Transitions: the old scene punches in fast (×1.45, 0.5 s) and fades, a flash in the scene's colour (`tone` per scene) covers the cut with a whoosh, the new scene starts close (×1.25) and settles back.
- Camera: short wide establishing look → faster push to the scene's focus (1.7 s Cubic) → slow drift; key moments (people→mochi, the Hunger's eyes, SFX words) get a punch-in zoom + flash + small shake (`cinePunch`); edges darken while focused; captions and bubbles wait until the camera lands.
- Interaction (`cineAskAct`): screen dims with a spotlight on the target, pulsing ring, 👆 finger, big HOLD / SWIPE UP label + short instruction; hold progress ring draws around the target; swipe shows arrows running up; finishing gives a punch + flash.
- Scene hold ≥ 4.5 s (longer with more text). Headless bug check: all 11 scenes + hold + swipe, no errors.

# Previous delivery: v8.3.51 — Full-screen cinematic opening

- Owner 🐞 (29 Nov screenshots): the glow over the First Planter showed as a black square → story VFX that need additive blending (`ASSET_FX.add`, e.g. `cs_fx_seed_glow`) now use ADD.
- Owner: no webtoon — play by itself with zooms and set scenes. `cineStory` (src/23) plays the opening as full-screen scenes built from the order-99 layers: the scene dissolves in (the old one zooms through and fades), layers arrive one by one, the camera pushes slowly toward each scene's `focus` point (near layers shift more = depth), pairs and VFX happen on cue, the caption fades in at the bottom, bubbles and SFX words pop. Auto-advances after a hold based on text length; tap = next scene; Skip; hold-to-wake and swipe-to-send kept (director starts them).
- Routing: `cineFull` scenes with all layers loaded → cinematic; otherwise the storybook/cine fallback. The webtoon player stays in code but no scene uses it now.
- Headless bug check: two crashes found and fixed before release (`F`/`px` missing in callbacks); all 11 scenes, hold, swipe, end: no errors. Tests updated (`scroll-story-8349`, `scrollstory99-art`).
