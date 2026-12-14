<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.160 — Owner batch: fewer cards, Mouth milestones, boss loot bomb, legend cap, Yuzu crew voices

- Level-up cards ~30% fewer in Story (XP per level x1.9, Recipe unchanged).
- Hunger's Mouth counts only breach foes and closes only when time runs out; 25/40 kills summon an Elite, 50/80 the boss hand.
- Boss loot bomb per difficulty (Easy 12 piles + 1 Gear · Medium 20 + 2 Gear · Hard 30 + 3 Gear with one upgraded + 10 Thread); minibosses on Medium/Hard drop a field item.
- Story gear rolls use the base difficulty again, Hard adds +1% Legendary, max 1 Legendary per stage.
- Mini-boss wheel: Gear box, field item, Rift fragments +5, big EXP orb.
- Sesame spell cooldowns +40% and clearer card texts; Tidal Serpent no longer flips upside down and extra serpents pick different targets.
- Horde Rush 200 foes in batches of 50; Frozen Pantry help is a small right-side tag; Situation side cards pause the wave timer.
- Cocoa dash i-frames once per second; Hunger Crack holes get soft edges; Support bots accelerate and turn smoothly.
- A39: 16 Yuzu companion voice lines (ElevenLabs eleven_v4, STT 100%).

# Previous delivery: v8.3.159 — Support attack motion, one side mission per wave, boss HP from cards

Owner 14 Dec 2026:
- **Support bot attacks with its own sheet** (`supportBotAtkAnim` · `char_X_attack`, stage-lazy with the support's run sheet, `SUPPORT_BOT_ATK_SEC` .42) and faces the target; **keeps moving while attacking** (circles the target at `SUPPORT_BOT_STRAFE` 45% speed, switches direction every 1.2–2.5 s).
- **One side mission per wave** (`SIDE_ONE_PER_WAVE` · `d._sideWave`); boss/miniboss waves never start one.
- **Story boss/miniboss HP +2% per level-up card** taken in the stage (`storyCardBossHp` · `BOSS_HP_PER_CARD` .02 × (level−1), applied at spawn incl. rage base).
- **Hunger’s Mouth** start time 11/9 → 16/14 s, hard cap 20 → 25 s (`HM_LIFE_*`).
