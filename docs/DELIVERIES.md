<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.230 — Throne Road Floors

Owner request (25 Dec): start the Chapter 3 floors of the approved plan. All 15 Story stages now have a floor of their own.

- **C3-1 Creeping fire:** rows of four dry patches. One end catches after a 1 s ring, burns 2.6 s, and the next patch follows. Ash grows back in 5 s. Walking into flames hurts.
- **C3-2 Rotten windfall:** four apples fall around where the hero is at that moment, after a 1 s ring.
- **C3-3 Singing crystals:** eight lines glow for 1 s, then glass flies along them and passes through monsters. Between the lines is safe.
- **C3-4 Rune plates:** only the hero can arm a plate. It blows up 1 s later and recharges in 6 s. A soft glow marks a ready plate.
- **C3-5 Runes and currents:** two plates and two currents that push the swarm.
- **Owner numbers kept:** monsters 30% of max HP, Elite and miniboss 2%, bosses none, hero 4% with a 1 s warning. In fire the hero is hurt at most once every 3 s.
- **Places to visit:** jar piles, the buff shrine and the guarded nest also appear in Chapter 3.
- **Art:** 7 small files (0.07 MB) from art already in the game, coloured to each floor (`scripts/pack-floor229.py`). Explosions reuse the VFX the stage already loads.
- **Numbers I chose:** burn, regrow and recharge times, eight shards with a reach of 300, plate blast radius 105. All are in `FLOOR` / `FLOOR_LOOK` (src/00).
- **Tests:** `tests/floor-poi-83222.test.cjs` covers all 15 stages.

# Previous delivery: v8.3.229 — Living Garden Floors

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
