<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.116 — Ruby teaches Main and Support in 3 steps

- **Owner (approved "Ruby พาทำ 3 ขั้น"):** the first time Heroes opens after the Support unlocks (clear C1-2), Ruby (1) spotlights another hero card and previews it, (2) spotlights "Set as Support" and sets it, (3) explains the Support button next to Dash (buff + fights by your side). Shown once (`supTaught`); skipped if a Support is already set or Ruby tips are off.
- **Voice A35:** 3 new Ruby lines `vo_ruby_guide_support_1–3` (ElevenLabs, STT checked), text in `SUPPORT_TEACH_LINES`. Order: `docs/audio_orders/A35_SUPPORT_TUTORIAL.md`.
- Test: `support-teach-83116` (voice catalog 593).

# Previous delivery: v8.3.115 — Your Support hero stays and fights for the whole buff

- **Owner 6 Dec (idea 1, 40%):** after the call, the Support no longer jumps straight out. It stays beside the main hero for the 8 s buff, shoots the nearest foe within 420 px every 0.5 s in its own colour, then jumps out when the buff ends.
- **Damage = 40% of the main hero's real damage per second** (`SUPPORT_FIGHT_POW=.4`), measured over roughly the last 8 s (`dpsNote`/`mainDps`). Support hits go through `damage()` as a fixed amount (`_supHitAmt`): no second round of buffs, no crits, and they do not count toward the main hero's DPS.
- Config: `SUPPORT_FIGHT=true, SUPPORT_FIGHT_POW=.4, SUPPORT_FIGHT_EVERY=.5, SUPPORT_FIGHT_R=420, SUPPORT_DPS_TAU=8`. The rest of the ideas (fight all stage, role behaviour, tag swap) are in `docs/IDEAS.md`.
- Test: `support-fight-83115`.
