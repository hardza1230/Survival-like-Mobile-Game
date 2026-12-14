<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.161 — Owner batch: timer always runs, hero basic damage parity, Greed cards, Cursed Oath

Owner 14 Dec 2026 (3):
- **Side missions never pause the stage timer** (`SIDE_PAUSE_TIMER=false`, owner intent: time always runs).
- **Field items drop from C1-2** (`FIELD_ITEM_FROM=1`, all 4 items).
- **Hero basic damage matches Strawberry** (`HERO_BASIC_DMG` / `heroBasicMul`): measured Lv1 single-target DPS before → after: Strawberry 10 · Mint 31→~10 · Cocoa 62→10 · Taro 16→10 · Yuzu 50→10 · Sesame 21→10. Crowd hitters keep their edge on groups (8 foes: Cocoa 16, Sesame 30, Yuzu 15).
- **Greed cards** 🍯 (`GREED_CARDS`, from C1-3, 25% to replace the last normal card, max 3 per stage): Juicy Foes (foe HP +15% → stage Sugar +25% on boss kill), Hungry Boss (boss HP +25% dmg +10% → +1 Gear box), Elite Feast (Elites +30% often → Elite Gear drop ×2). HUD tag under Sugar.
- **Cursed Oath** ☠️ (`OATH_CARDS`, after Chapter 2 is cleared, once per stage at level 15 or after the first miniboss): pick 1 of 2 or Refuse — Glass (+40% dmg, −25% max HP), Restless (−25% cooldowns, no healing), Greedy (×2 pickup range, +30% Sugar, foes +15% speed).

# Previous delivery: v8.3.160 — Owner batch: fewer cards, Mouth milestones, boss loot bomb, legend cap, Yuzu crew voices

- Level-up cards ~30% fewer in Story (XP per level x1.9, Recipe unchanged).
- Hunger's Mouth counts only breach foes and closes only when time runs out; 25/40 kills summon an Elite, 50/80 the boss hand.
- Boss loot bomb per difficulty (Easy 12 piles + 1 Gear · Medium 20 + 2 Gear · Hard 30 + 3 Gear with one upgraded + 10 Thread); minibosses on Medium/Hard drop a field item.
- Story gear rolls use the base difficulty again, Hard adds +1% Legendary, max 1 Legendary per stage.
- Mini-boss wheel: Gear box, field item, Rift fragments +5, big EXP orb.
- Sesame spell cooldowns +40% and clearer card texts; Tidal Serpent no longer flips upside down and extra serpents pick different targets.
- Horde Rush 200 foes in batches of 50; Frozen Pantry help is a small right-side tag; Situation side cards pause the wave timer.
- Cocoa dash i-frames once per second; Hunger Crack holes get soft edges; Support bots accelerate and turn smoothly.
- A39: 16 Yuzu companion voice lines (ElevenLabs eleven_v4, STT 100%).
