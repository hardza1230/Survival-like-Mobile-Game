<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.231 — Mirror World

Owner request (25 Dec): "Light the Mirror" was bland. The owner picked the "world inside the mirror" plan with its proposed numbers, plus a dark Shadow of the hero that works like a Rogue Exile: random strength and random drops. The mission key stays `mirrorPath`; the in-game name is now **Mirror World**.

- **How it plays:** a mirror appears near the hero. Walk in and the stage turns to glass for 20 s (10 s when a mission runs at half length). It cannot be lost once you are inside. If you never walk in, the mission runs out as before.
- **Glass foes:** a dying foe shatters and deals 35% of max HP to foes within 95 px (Elite and miniboss 3%, bosses none). One foe can be hit once every 0.25 s and 4 foes shatter per frame, so a chain cannot wipe the screen or stall the phone.
- **Reflection:** copies the hero's pose and deals 50% of the damage the hero really dealt, split over up to 3 foes. The same share for every build. It does not hit bosses.
- **3 Mirror Shades:** run out of the mirror, each drops Sugar (4 + 1.2 per stage, as the Hollow Trees).
- **Hero Shadow:** the player's own hero as a solid black figure. One per mission. It rolls 1–5★ (30/30/22/13/5%), then HP ×0.7–3.2 and damage ×0.8–1.7 of that stage's Elite, HP and damage ±15%, random speed, 1–3 skills and 0–2 Elite mods. It drops 1/2/3/4/6 random items (Gear box 35%, currency 35%, Sugar 30%). 3★ and up always has a Gear box, 4★ and up at least Rare. It stays after the world breaks until it dies.
- **Shadow aura by star:** 1★ thin rim, 2★ small flames, 3★ taller flames and after-images, 4★ purple flames and ground pulses, 5★ gold flames twice as large. The body grows with the stars.
- **Shadow skills:** each hero has three of its own (`MW_KIT`): a shot fan, a line and an area or dash, drawn with that hero's VFX tinted purple. Every skill warns first (shots 0.38 s, the rest 0.96 s in Story) and stops if the Shadow dies or is frozen. Damage is 60/90/80% of the Shadow's hit; one skill every 3.0–2.1 s.
- **End:** the world shatters and the usual mission finale and reward follow. The reward is unchanged.
- **Voice:** Ruby's two old lines told players to charge mirrors, so they no longer play. New lines need an audio order.
- **Art:** existing mirror, shade and hero sheets. New: 3 neutral flame sheets (0.16 MB) recoloured from the Titan rage auras by `scripts/pack-mirror-shadow.py`; they load with the mission.
- **Numbers I chose:** everything in the three Shadow lines, the 95 px radius and the glass limits. All are in `MW` / `MW_SHADOW` / `MW_KIT` / `MW_CAST` / `MW_LOOK` (src/00).
- **Tests:** `tests/mirror-world-83231.test.cjs`; old mirror checks removed or updated in five tests.

# Previous delivery: v8.3.230 — Throne Road Floors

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
