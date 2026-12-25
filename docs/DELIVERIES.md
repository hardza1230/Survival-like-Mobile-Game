<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.225 — Shorts to Match

Owner request (25 Dec): shorts too. Same system as the shirt patterns of v8.3.224.

- **New Wardrobe tab, Shorts:** the same 10 patterns at 150 Thread each, so a shirt and shorts can be worn as a matching set or mixed. Looks only, free dyes, saved with outfits, try on before buying.
- **Works on all six heroes in every pose,** Everyday outfit only. On Cocoa the pattern covers the whole overalls, chest included.
- **How:** `shirtPaint` takes a mask channel (red = shirt, green = shorts); blue denim is turned into plain light and shadow first. No image files.
- **Free shorts colours** still work without a pattern. With a pattern on, the shorts button on the Everyday card opens the Shorts tab.
- **Mochi Cow** redrawn with more natural patches.
- **Tests:** `tests/shirt-83224.test.cjs` covers both.

# Previous delivery: v8.3.224 — Ten Shirt Patterns

Owner request (25 Dec): one shirt that every hero can wear. A pattern is painted onto each hero's own Everyday shirt, so one design fits all six heroes in every pose.

- **New Wardrobe tab, Shirts:** 10 patterns at 150 Thread each: Candy Stripes, Polka Dots, Picnic Check, Strawberry Field, Mochi Cow, Rainbow Bands, Sugar Galaxy, Little Hearts, Daisy Garden, Taro Argyle. Looks only, free dyes, saved with outfits, try on before buying.
- **How it works (`SHIRT_PAT`, `shirtPaint`, `plainPaint`):** patterns are drawn by code through the existing shirt masks and follow the neck point of each frame. No image files, no app size. Folds and shadows of the cloth stay visible.
- **Everyday outfit only.** Cocoa's overalls cover the chest, so the pattern shows on the sleeves and shoulders. The support hero in a run keeps the white shirt.
- **Free shirt colours** still work without a pattern. With a pattern on, the shirt button on the Everyday card opens the Shirts tab.
- **Wardrobe layout:** the preview box is 34 px shorter when the tabs take two rows, so tall phones show 6 cards per page again.
- **Tests:** `tests/shirt-83224.test.cjs`.
