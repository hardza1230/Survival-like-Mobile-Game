<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.229 — Living Garden Floors

Owner request (25 Dec): make the floor gimmicks of some stages blend into the stage, and start the Chapter 2 floors of the approved plan.

- **Chapter 1 look:** acid, drains, lava vents, ice and comet craters are repainted in the colours of their own floor, without the thick sticker outline, with a soft edge. Spots are flipped and turned at random. The drain channel is shallow water with the tiles showing through; the yellow line appears only in the 1 s before a surge. Rules and sizes are the same.
- **Chapter 2 floors (4 spots per stage):**
  - C2-1 Ferment rain: a drop lands on a ring after 1 s, then the spot moves.
  - C2-2 Spore pods: clusters of 3. Walking close lights the nearest pod and the others follow every 0.3 s. They grow back in 6 s.
  - C2-3 Honey pools: monsters move at 50% (Elite 75%), the hero is slowed too.
  - C2-4: one kind per wave — pods, honey, rain, ice.
  - C2-5 Thorn roots: they tremble for 1 s, then stab upward.
- **Owner numbers kept:** monsters 30% of max HP, Elite and miniboss 2%, bosses none, hero 4% with a 1 s warning. Acid, ice and honey never hurt the hero.
- **Places to visit:** jar piles, the buff shrine and the guarded nest now also appear in Chapter 2.
- **Bug fixed:** a monster that had just flashed white from a hit could be skipped by acid and ice, because both used the same timer.
- **Art:** 11 small files (0.23 MB) made by `scripts/pack-floor229.py` from art already in the game; loaded with the stage only.
- **Numbers I chose:** honey slow, pod distance and timing, spot sizes. All are in `FLOOR` / `FLOOR_LOOK` (src/00).
- **Tests:** `tests/floor-poi-83222.test.cjs` covers all ten stages.

# Previous delivery: v8.3.228 — Steeper Upgrades

Owner request (25 Dec): upgrading gear was too easy. Offered four ways; the owner picked a higher price of the same materials, starting after +10.

- **Price:** every level after +10 costs **twice** the Sugar and Twist Cream. Up to +10 nothing changes.
- **Totals for one item:** +10 is 2,200 Sugar and 22 Cream (same). +20 is 14,600 and 132 (was 8,400 and 77). +30 is 35,000 and 308 (was 18,600 and 165).
- **Not changed:** no failure, item power, the bonus every +5, levels already reached.
- **Merge:** the refund for spare items uses the new price, so a spare item levelled past +10 before this version returns more than it cost.
- **How:** `GEAR_UP_STEEP` in src/08. Buttons, x5, Max and hub tips read the same price function.
- **Tests:** `tests/gear-simple-8333.test.cjs`.
