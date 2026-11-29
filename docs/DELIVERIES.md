<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.50 — Layered scroll-story opening (art order 99)

- Art order 99 delivered (commit 38ef777d): 31 layers for 11 panels + 7 watercolour VFX, sha/bytes match, stacked previews line up, no text, no heroes.
- `scripts/pack-scrollstory99.py` → `assets/art/scrollstory99/` (2.38 MB): transparent layers trimmed to content with offsets in `SS99_BOX`, VFX luminance alpha at half resolution in `ASSET_FX`; all menu-lazy (`LAZY_MENU_ART_RE` + `scrollstory99`).
- Scroll story (src/23): when every layer is loaded each panel is built from its layers inside a panel mask. As a panel scrolls in, the background shows first, then mid, characters and foreground arrive one by one (fade / rise / slide / grow / roots creep up), then VFX form (curse mist when people turn to mochi, flavour stream into the Crown, Hunger smoke, root mist, seed bloom on the hold, 7 sprout trails on the swipe, blessing glow as the mochi become silhouettes). Each layer has its own parallax speed. Pairs: people→mochi and the Hunger's eyes follow the scroll, seed wakes with the hold, mochi→silhouettes on a timer, Ruby smiles with the second bubble.
- Only the layer set loads first; if any layer fails the storybook set loads instead (old scroll/book/cine fallbacks kept).
- Headless bug check found and fixed a crash (`px` missing in the frame update) before release; all panels, hold, swipe, 14 VFX, end: no errors. Test `scrollstory99-art`.

# Previous delivery: v8.3.49 — Scrollytelling opening prototype

- Owner (29 Nov): the storybook still felt slow and "read-only"; wants a comic (not cut-out) + immersive-web feel, plus extras 1 (player moments), 2 (haptics), 5 (personal last panel).
- `scrollStory` (src/23): the opening plays as a vertical webtoon you swipe: drag + inertia scrolling, panels fade/slide in, inner parallax (image moves slower than the page), A/B pairs scrub with the scroll, speech bubbles pop in, SFX words (FWOOSH!, THRUMM) punch with a small shake + vibration, floating motes speed up with the swipe, Auto ▶ scroll and Skip buttons, "Tap to continue" at the end.
- Player moments: panel 8 **hold to wake the Seed** (ring fills, picture brightens with the hold, pulse vibration) and panel 9 **swipe up to send the sprouts** (burst of light). Scroll locks until done.
- 11 panels from the order-98 art with short captions/bubbles (`MOTION_COMICS.s00.scroll`). If any panel art is missing (or reduced motion) the storybook/cine version plays.
- `heroPickReveal` (src/22): after Start training, a faceless silhouette glows in the chosen hero's colour with their name and Ruby's line "A sprout chose you, <name>. Welcome back!" + vibration, tap or 3.2 s → tutorial.
- Haptics use the existing Settings → haptics switch. Headless bug check: all panels, hold, swipe, end and reveal (Cocoa) with no errors. Test `scroll-story-8349`.
