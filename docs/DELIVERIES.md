<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.232 — Ruby in the Mirror

Owner request (25 Dec): make Ruby's Mirror World voice with ElevenLabs (order `docs/audio_orders/A43_RUBY_MIRROR_WORLD.md`).

- **2 lines:** "Step into the mirror! Your reflection will help you." when the mission starts and "Step into the mirror!" as the short reminder.
- **Same Ruby voice and settings as A42** (`eleven_v4`). 3 takes of the long line and 6 of the short one, kept in `assets/incoming/audio_a43/originals/`; every take was checked by speech-to-text.
- **Packed** at 32 kbps mono over the two old charging lines, so the app does not grow. Another take: `python3 scripts/pack-audio-a43.py key=take`.
- **Tests:** `tests/ruby-a09-voice.test.cjs` covers every mission line again, Mirror World included.

# Previous delivery: v8.3.231 — Mirror World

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
