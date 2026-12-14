<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.162 — New loading music: Morning at the Mochi Gate

Owner 14 Dec 2026:
- **Loading / title music** (`bgm_title`, played by `LoaderMusic` in index.html and on to TAP TO START) replaced with the owner-supplied track "Morning at the Mochi Gate": 176.5 s loop, MP3 80k stereo, level-matched −8 dB to the old theme. Same path and key, no code change. Source in `assets/incoming/audio_title_v2/`.

# Previous delivery: v8.3.161 — Owner batch: timer always runs, hero basic damage parity, Greed cards, Cursed Oath

Owner 14 Dec 2026 (3):
- **Side missions never pause the stage timer** (`SIDE_PAUSE_TIMER=false`, owner intent: time always runs).
- **Field items drop from C1-2** (`FIELD_ITEM_FROM=1`, all 4 items).
- **Hero basic damage matches Strawberry** (`HERO_BASIC_DMG` / `heroBasicMul`): measured Lv1 single-target DPS before → after: Strawberry 10 · Mint 31→~10 · Cocoa 62→10 · Taro 16→10 · Yuzu 50→10 · Sesame 21→10. Crowd hitters keep their edge on groups (8 foes: Cocoa 16, Sesame 30, Yuzu 15).
- **Greed cards** 🍯 (`GREED_CARDS`, from C1-3, 25% to replace the last normal card, max 3 per stage): Juicy Foes (foe HP +15% → stage Sugar +25% on boss kill), Hungry Boss (boss HP +25% dmg +10% → +1 Gear box), Elite Feast (Elites +30% often → Elite Gear drop ×2). HUD tag under Sugar.
- **Cursed Oath** ☠️ (`OATH_CARDS`, after Chapter 2 is cleared, once per stage at level 15 or after the first miniboss): pick 1 of 2 or Refuse — Glass (+40% dmg, −25% max HP), Restless (−25% cooldowns, no healing), Greedy (×2 pickup range, +30% Sugar, foes +15% speed).
