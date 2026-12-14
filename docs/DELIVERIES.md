<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.159 — Support attack motion, one side mission per wave, boss HP from cards

Owner 14 Dec 2026:
- **Support bot attacks with its own sheet** (`supportBotAtkAnim` · `char_X_attack`, stage-lazy with the support's run sheet, `SUPPORT_BOT_ATK_SEC` .42) and faces the target; **keeps moving while attacking** (circles the target at `SUPPORT_BOT_STRAFE` 45% speed, switches direction every 1.2–2.5 s).
- **One side mission per wave** (`SIDE_ONE_PER_WAVE` · `d._sideWave`); boss/miniboss waves never start one.
- **Story boss/miniboss HP +2% per level-up card** taken in the stage (`storyCardBossHp` · `BOSS_HP_PER_CARD` .02 × (level−1), applied at spawn incl. rage base).
- **Hunger’s Mouth** start time 11/9 → 16/14 s, hard cap 20 → 25 s (`HM_LIFE_*`).

# Previous delivery: v8.3.158 — Stage stars become a resource

Owner 14 Dec 2026 (stars = one shared resource; picked "star milestone rewards" + "Atlas points", 1 star = +1 Atlas cap, 9 tiers every 5 stars):
- **Atlas cap +1 per star** (`maStarCap()` = total stars × `MA_CAP_PER_STAR` 1, added in `maCap`; still clamped at `MA_CAP_MAX` 90). Atlas header shows "Stars +N cap".
- **Star Keeper award** (Awards › Story · id `starsAll`): total stars 5/10/15/20/25/30/35/40/45 → 80 Sugar · 20 Thread · Gold chest · 200 Sugar · 40 Thread · Gold chest · 300 Sugar · 60 Thread · Gold chest + title "Star Keeper". Per-award reward table via `a.rew` in `awReward` (other awards unchanged).
- Tests: new `tests/star-resource-83158.test.cjs`.
