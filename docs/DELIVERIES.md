<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.51 — Full-screen cinematic opening

- Owner 🐞 (29 Nov screenshots): the glow over the First Planter showed as a black square → story VFX that need additive blending (`ASSET_FX.add`, e.g. `cs_fx_seed_glow`) now use ADD.
- Owner: no webtoon — play by itself with zooms and set scenes. `cineStory` (src/23) plays the opening as full-screen scenes built from the order-99 layers: the scene dissolves in (the old one zooms through and fades), layers arrive one by one, the camera pushes slowly toward each scene's `focus` point (near layers shift more = depth), pairs and VFX happen on cue, the caption fades in at the bottom, bubbles and SFX words pop. Auto-advances after a hold based on text length; tap = next scene; Skip; hold-to-wake and swipe-to-send kept (director starts them).
- Routing: `cineFull` scenes with all layers loaded → cinematic; otherwise the storybook/cine fallback. The webtoon player stays in code but no scene uses it now.
- Headless bug check: two crashes found and fixed before release (`F`/`px` missing in callbacks); all 11 scenes, hold, swipe, end: no errors. Tests updated (`scroll-story-8349`, `scrollstory99-art`).

# Previous delivery: v8.3.50 — Layered scroll-story opening (art order 99)

- Art order 99 delivered (commit 38ef777d): 31 layers for 11 panels + 7 watercolour VFX, sha/bytes match, stacked previews line up, no text, no heroes.
- `scripts/pack-scrollstory99.py` → `assets/art/scrollstory99/` (2.38 MB): transparent layers trimmed to content with offsets in `SS99_BOX`, VFX luminance alpha at half resolution in `ASSET_FX`; all menu-lazy (`LAZY_MENU_ART_RE` + `scrollstory99`).
- Scroll story (src/23): when every layer is loaded each panel is built from its layers inside a panel mask. As a panel scrolls in, the background shows first, then mid, characters and foreground arrive one by one (fade / rise / slide / grow / roots creep up), then VFX form (curse mist when people turn to mochi, flavour stream into the Crown, Hunger smoke, root mist, seed bloom on the hold, 7 sprout trails on the swipe, blessing glow as the mochi become silhouettes). Each layer has its own parallax speed. Pairs: people→mochi and the Hunger's eyes follow the scroll, seed wakes with the hold, mochi→silhouettes on a timer, Ruby smiles with the second bubble.
- Only the layer set loads first; if any layer fails the storybook set loads instead (old scroll/book/cine fallbacks kept).
- Headless bug check found and fixed a crash (`px` missing in the frame update) before release; all panels, hold, swipe, 14 VFX, end: no errors. Test `scrollstory99-art`.
