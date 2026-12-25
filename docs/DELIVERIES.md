<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.227 — Bear With Rhythm

Owner request (25 Dec): Cocoa's dash build felt too rapid; add a short charge before the slam. Owner picked the numbers.

- **Dash Leap (Dash Boxer):** leap 0.2 s, crouch and charge **0.15 s**, then slam. Pressing to slam is 0.37 s (was 0.22). Slam damage **+20%**. During the charge Cocoa holds the crouch frame and a violet ring closes in from the real slam radius.
- **Mashing:** a Dash pressed during the leap or charge is remembered and starts right after the slam. Three charges take about 1.1 s (was about 0.5).
- **Bug fixed:** a fast second Dash used to erase the previous slam, so its damage never landed.
- **Phantom Rush:** leaps are always **0.30 s** apart with a 0.08 s charge (was 0.30 down to 0.14 when Dash charges were spent). Same number of leaps, same damage. Skill text updated.
- **Not changed:** a Dash with no enemy in reach (escape), the free shadow Dashes after Phantom Rush, Dash charges and recharge.
- **How:** numbers in `COCOA_LEAP` (src/00), `cocoaChargeFx`, `cocoaTrailSlam`, `cocoaLeapHold`, `cocoaLeapEnd` (src/27). No new art.
- **Tests:** `tests/cocoa-builds.test.cjs` measures the timing, the queued Dash and the +20%.

# Previous delivery: v8.3.226 — Hats, Glasses, Cheeks and Neck

Art order 127 arrived complete (28 stills, all sha/bytes correct) and is wired.

- **28 new accessories for the Everyday outfit, all six heroes:** 9 hats (200 Thread), 7 glasses (150), 6 cheeks (80), 6 neck pieces (150). With the beret and round glasses that makes 30. Cheeks and Neck tabs are now open.
- **Fit:** worn point and size of every piece checked on the six Everyday cards; numbers live in `scripts/pack-wear127.py` (`FIT`) and print the `COS_WEAR` rows.
- **Loading:** `assets/art/wear127/`, 56 WebP files, 238 KB, menu-lazy. A Wardrobe page loads its pictures in one go and redraws once (`wearLoad`).
- **Bug fixed (also in the live v8.3.223 for round glasses):** facing left, an off-centre piece was mirrored around its picture instead of its worn point, so a monocle sat on the wrong eye. The origin is mirrored too now.
- **Bug fixed:** walking down, worn pieces could slip behind the hair because their depth was set after the scene sorted. Depth is set on `postupdate` now (`plainDepth`).
- **Bug fixed (owner screenshot, Bazaar tabs as black boxes with a green line):** the tab button picture was freed on stage entry (since v8.3.167) and never loaded back. It returns with the lobby art now, and a plain button is drawn while it loads.
- **Tests:** `tests/wear-83223.test.cjs` checks all 30 pieces, the order's sha/bytes and both fixes.
