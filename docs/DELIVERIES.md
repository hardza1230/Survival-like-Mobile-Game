<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.226 — Hats, Glasses, Cheeks and Neck

Art order 127 arrived complete (28 stills, all sha/bytes correct) and is wired.

- **28 new accessories for the Everyday outfit, all six heroes:** 9 hats (200 Thread), 7 glasses (150), 6 cheeks (80), 6 neck pieces (150). With the beret and round glasses that makes 30. Cheeks and Neck tabs are now open.
- **Fit:** worn point and size of every piece checked on the six Everyday cards; numbers live in `scripts/pack-wear127.py` (`FIT`) and print the `COS_WEAR` rows.
- **Loading:** `assets/art/wear127/`, 56 WebP files, 238 KB, menu-lazy. A Wardrobe page loads its pictures in one go and redraws once (`wearLoad`).
- **Bug fixed (also in the live v8.3.223 for round glasses):** facing left, an off-centre piece was mirrored around its picture instead of its worn point, so a monocle sat on the wrong eye. The origin is mirrored too now.
- **Bug fixed:** walking down, worn pieces could slip behind the hair because their depth was set after the scene sorted. Depth is set on `postupdate` now (`plainDepth`).
- **Bug fixed (owner screenshot, Bazaar tabs as black boxes with a green line):** the tab button picture was freed on stage entry (since v8.3.167) and never loaded back. It returns with the lobby art now, and a plain button is drawn while it loads.
- **Tests:** `tests/wear-83223.test.cjs` checks all 30 pieces, the order's sha/bytes and both fixes.

# Previous delivery: v8.3.225 — Shorts to Match

Owner request (25 Dec): shorts too. Same system as the shirt patterns of v8.3.224.

- **New Wardrobe tab, Shorts:** the same 10 patterns at 150 Thread each, so a shirt and shorts can be worn as a matching set or mixed. Looks only, free dyes, saved with outfits, try on before buying.
- **Works on all six heroes in every pose,** Everyday outfit only. On Cocoa the pattern covers the whole overalls, chest included.
- **How:** `shirtPaint` takes a mask channel (red = shirt, green = shorts); blue denim is turned into plain light and shadow first. No image files.
- **Free shorts colours** still work without a pattern. With a pattern on, the shorts button on the Everyday card opens the Shorts tab.
- **Mochi Cow** redrawn with more natural patches.
- **Tests:** `tests/shirt-83224.test.cjs` covers both.
