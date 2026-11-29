<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.49 — Scrollytelling opening prototype

- Owner (29 Nov): the storybook still felt slow and "read-only"; wants a comic (not cut-out) + immersive-web feel, plus extras 1 (player moments), 2 (haptics), 5 (personal last panel).
- `scrollStory` (src/23): the opening plays as a vertical webtoon you swipe: drag + inertia scrolling, panels fade/slide in, inner parallax (image moves slower than the page), A/B pairs scrub with the scroll, speech bubbles pop in, SFX words (FWOOSH!, THRUMM) punch with a small shake + vibration, floating motes speed up with the swipe, Auto ▶ scroll and Skip buttons, "Tap to continue" at the end.
- Player moments: panel 8 **hold to wake the Seed** (ring fills, picture brightens with the hold, pulse vibration) and panel 9 **swipe up to send the sprouts** (burst of light). Scroll locks until done.
- 11 panels from the order-98 art with short captions/bubbles (`MOTION_COMICS.s00.scroll`). If any panel art is missing (or reduced motion) the storybook/cine version plays.
- `heroPickReveal` (src/22): after Start training, a faceless silhouette glows in the chosen hero's colour with their name and Ruby's line "A sprout chose you, <name>. Welcome back!" + vibration, tap or 3.2 s → tutorial.
- Haptics use the existing Settings → haptics switch. Headless bug check: all panels, hold, swipe, end and reveal (Cocoa) with no errors. Test `scroll-story-8349`.

# Previous delivery: v8.3.48 — Story fixes from the novel read-through

- Owner (29 Nov) after reading the story novel page: fix the 10 odd points listed there.
- C1-1 lore no longer tells the old strawberry-falls story · Ruby at C1-1 + tutorial welcome explain why we start under the pantry (the Hunger’s nearest root) · opening page 10: Grandma the royal cook made Ruby from her last jar of jam to guard the Seed · C2-1 last wave separates the Rootmother from the older voice (the Planter) · C2-4/C2-5 get 5 wave beats each (were null) · C2 ending: the Heart Seed is “strong enough now to be planted” · bosses say “seedling” instead of “mochi” (3 lines) · Delve says Seedbearers · Ruby calls the player Keeper in the tutorial and at the First Tree.
- Voiced lines that changed stay silent until A24 part 3 (5 keys) is recorded; `story-motion-art` REVOICE + epilogue fixture updated.
- `docs/STORY_NOVEL.html` refreshed + new appendix: remaining plot holes and story points that block expansion (for the owner to choose fixes).
