<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.228 — Steeper Upgrades

Owner request (25 Dec): upgrading gear was too easy. Offered four ways; the owner picked a higher price of the same materials, starting after +10.

- **Price:** every level after +10 costs **twice** the Sugar and Twist Cream. Up to +10 nothing changes.
- **Totals for one item:** +10 is 2,200 Sugar and 22 Cream (same). +20 is 14,600 and 132 (was 8,400 and 77). +30 is 35,000 and 308 (was 18,600 and 165).
- **Not changed:** no failure, item power, the bonus every +5, levels already reached.
- **Merge:** the refund for spare items uses the new price, so a spare item levelled past +10 before this version returns more than it cost.
- **How:** `GEAR_UP_STEEP` in src/08. Buttons, x5, Max and hub tips read the same price function.
- **Tests:** `tests/gear-simple-8333.test.cjs`.

# Previous delivery: v8.3.227 — Bear With Rhythm

Owner request (25 Dec): Cocoa's dash build felt too rapid; add a short charge before the slam. Owner picked the numbers.

- **Dash Leap (Dash Boxer):** leap 0.2 s, crouch and charge **0.15 s**, then slam. Pressing to slam is 0.37 s (was 0.22). Slam damage **+20%**. During the charge Cocoa holds the crouch frame and a violet ring closes in from the real slam radius.
- **Mashing:** a Dash pressed during the leap or charge is remembered and starts right after the slam. Three charges take about 1.1 s (was about 0.5).
- **Bug fixed:** a fast second Dash used to erase the previous slam, so its damage never landed.
- **Phantom Rush:** leaps are always **0.30 s** apart with a 0.08 s charge (was 0.30 down to 0.14 when Dash charges were spent). Same number of leaps, same damage. Skill text updated.
- **Not changed:** a Dash with no enemy in reach (escape), the free shadow Dashes after Phantom Rush, Dash charges and recharge.
- **How:** numbers in `COCOA_LEAP` (src/00), `cocoaChargeFx`, `cocoaTrailSlam`, `cocoaLeapHold`, `cocoaLeapEnd` (src/27). No new art.
- **Tests:** `tests/cocoa-builds.test.cjs` measures the timing, the queued Dash and the +20%.
