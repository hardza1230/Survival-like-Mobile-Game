<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.54 — Support heroes (Lead + Support)

- Owner (29 Nov, after looking at Capybara Go / Soul Knight Prequel / Rojak Rush / Archero 2): make the first pick matter with a team feel, without locking heroes. Owner numbers: support slot after clearing C1-2 · assist every 25 s at 40% of a Unique · +5% passive by style · scales with the support hero's own level.
- Config (src/00): `SUPPORT_ON/UNLOCK_STAGE=1/CD=25/POWER=.4/PASSIVE=.05/LV_STEP=.04` + `SUPPORT_KIT` per hero (assist name, targets, per-target base damage ≈ that hero's Unique, radius, colour, passive text).
- Save: `Save.data.support`; `Save.supportOpen()` (C1-2 cleared) and `Save.supportHero(main)` (never the hero you play).
- Stage screen hero bar: second row "🤝 Support" with faces of the other heroes (tap = pick / unpick) + line "Name · Assist every 25s · bonus"; before C1-2 a lock line.
- Passive (applyMeta): Strawberry +5% crit · Mint +5% crowd control · Cocoa +5% max HP · Taro +5% area · Yuzu HP regen · Sesame −5% cooldowns.
- Assist (`supportAssist`, src/27): every 25 s in a run (not in the tutorial) the support pops up beside you (emoji ring + "Name · Assist") and fires a short move: Seed Volley 8 targets · Frost Gale burst · Bear Slam ring + shake · Chain Spark 6 · Citrus Cheer heal 6% + 5 hits · Rune Beams 3 (bosses first). Damage = base × 40% × (1 + 4% per support hero level − 1), through the normal damage pipeline (bosses ×0.8).
- Headless bug check: assist fires on its own in a real run, all 6 assists run without errors, picker shows the 5 other heroes. Test `support-8354`.

# Previous delivery: v8.3.53 — Hold and swipe moments fixed

- Owner 🐞 (29 Nov screenshots): the seed was off-centre in the spotlight on HOLD and SWIPE UP; wanted a progress bar running around the circle; swipe needed feedback.
- `cineAskAct`: the camera is frozen first, then the spotlight, ring and labels are placed on the real seed layer's centre; the spotlight is sized from the seed (fits the whole seed).
- HOLD: a faint track circle + bright progress arc with a glowing head runs around the spotlight edge as you hold.
- SWIPE UP: the seed stretches upward and follows your finger, sparkles trail behind the finger, light vibration; past 130 px it launches (flies up, punch flash, sprouts); release early → it springs back. The spotlight follows the seed.
- Side vignette softened (looked like black bars on wide screens).
- Headless bug check found a syntax slip (a comment swallowing code) before release; all 11 scenes, hold, swipe: no errors.
