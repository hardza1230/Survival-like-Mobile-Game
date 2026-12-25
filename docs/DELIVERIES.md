<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.224 — Ten Shirt Patterns

Owner request (25 Dec): one shirt that every hero can wear. A pattern is painted onto each hero's own Everyday shirt, so one design fits all six heroes in every pose.

- **New Wardrobe tab, Shirts:** 10 patterns at 150 Thread each: Candy Stripes, Polka Dots, Picnic Check, Strawberry Field, Mochi Cow, Rainbow Bands, Sugar Galaxy, Little Hearts, Daisy Garden, Taro Argyle. Looks only, free dyes, saved with outfits, try on before buying.
- **How it works (`SHIRT_PAT`, `shirtPaint`, `plainPaint`):** patterns are drawn by code through the existing shirt masks and follow the neck point of each frame. No image files, no app size. Folds and shadows of the cloth stay visible.
- **Everyday outfit only.** Cocoa's overalls cover the chest, so the pattern shows on the sleeves and shoulders. The support hero in a run keeps the white shirt.
- **Free shirt colours** still work without a pattern. With a pattern on, the shirt button on the Everyday card opens the Shirts tab.
- **Wardrobe layout:** the preview box is 34 px shorter when the tabs take two rows, so tall phones show 6 cards per page again.
- **Tests:** `tests/shirt-83224.test.cjs`.

# Previous delivery: v8.3.223 — Hats and Glasses

Owner request (25 Dec): many more things to wear. This release opens the system; the other 28 items wait for art order 127.

- **Four new Wardrobe slots:** Hats, Glasses, Cheeks and Neck. A tab shows only when its slot has something for sale, so Cheeks and Neck appear with their art. More than six tabs = two rows.
- **On sale now:** Mochi Beret (200 Thread) and Honey Round Glasses (150 Thread). Owner prices for the rest: cheeks 80, neck 150. Looks only, free dyes, saved with outfits.
- **Everyday outfit only, all six heroes:** the shop doll wears Everyday while you browse these tabs, and the bar and the purchase banner say so. The items stay hidden with every other outfit.
- **Placement (`COS_ANCHOR`):** head and neck points for all 58 Everyday sheets (502 frames); two knock-out frames hide the items. Hat size per hero in `COS_WEAR_FIT`, full-body art in `COS_WEAR_CARD`.
- **Removed:** the two GM switches for the test beret and glasses.
- **Art order 127:** 28 still images (hats 9, glasses 7, cheeks 6, neck 6).
- **Tests:** `tests/wear-83223.test.cjs`.
