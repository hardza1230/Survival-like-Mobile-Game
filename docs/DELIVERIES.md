<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.209 — Big Reveals

Owner asked for grander chest opening, a livelier prize wheel and "slam into the screen" moments (24 Dec). Odds, rewards, damage and wheel timing are the same.

- **Chests (`chestCharge`, `CHEST_MS`):** the chest drops and bounces, pulls in light and steps through the rarity colours up to the real one, freezes white, then bursts: lid opens, light pillar, item slams at the screen, confetti. 1.6 / 2.2 / 3.2 / 4.0 s for Common / Rare / Epic / Legend; tap to skip. The lid used to open before the big moment; fixed. Replaces `chestCine`.
- **Prize wheel:** light trail and running bulbs, dark surround and zoom on the last seven ticks, prize flies at the screen and lands with a crack; jackpots add rays and confetti.
- **In stages:** Epic/Legend gear slams on the upper screen (0.7 / 1.0 s, no pause). 15 / 30 / 50 kills in 1.5 s show GREAT! / AMAZING! / MOCHI MAYHEM! (8 s apart; a bigger one in the same burst can follow). Elite and miniboss kills punch the camera 3% / 5%. Off in boss fights, on slow phones and with VFX off.
- **Result screen:** the best Epic/Legend item lands with the same slam.
- **Fix:** screen shake never reached menus and the wheel (they are on the UI camera). `uiShake`/`uiPunch` do, and follow the Screen Shake setting. The rays behind a chest item were hidden by the stage art.
- No new files. Tests: `tests/juice-83209.test.cjs`.

# Previous delivery: v8.3.208 — Brighter Fights

Owner asked for the Support charge light and shot tails, then "add the missing VFX and improve the poor old ones" (24 Dec). Visuals only: damage, ranges and warning times are the same.

- **Support:** light gathers at the hand during each wind-up (brighter on the third beat), flashes on release, shots leave a glowing tail in the hero colour, and a magic circle opens under the Support while the Unique is cast.
- **Hero:** healing light, shield that shatters, a magic circle for Support buffs, jam blobs and muzzle flash on Jam Overdrive, shockwaves on gear explosions.
- **Foes:** toxic puddles, filling warning rings with a real blast for Volatile Elites and Bloated foes, smoke on splitting foes, dust when foes rise from the ground.
- **Bosses:** stars circle a stunned boss, energy streams into a boss gathering power before the shockwave, and defeats play a chain of blasts with waves of light.
- Reuses art the stage already loads (no new files). `fxNew`/`glowPop`/`shockPop`/`blastWarn`/`stunStars`/`toxicPuddle`. Everything falls back to the old drawing when VFX is off, the phone is slow, or the art is missing.
- **CI:** the signed AAB build works again (`inject-signing.mjs` skipped the release key once a debug key was present).
- Tests: `support-vfx-83208`, `vfx-refresh-83208`, `release-signing-83208`.
