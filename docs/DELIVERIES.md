<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.208 — Brighter Fights

Owner asked for the Support charge light and shot tails, then "add the missing VFX and improve the poor old ones" (24 Dec). Visuals only: damage, ranges and warning times are the same.

- **Support:** light gathers at the hand during each wind-up (brighter on the third beat), flashes on release, shots leave a glowing tail in the hero colour, and a magic circle opens under the Support while the Unique is cast.
- **Hero:** healing light, shield that shatters, a magic circle for Support buffs, jam blobs and muzzle flash on Jam Overdrive, shockwaves on gear explosions.
- **Foes:** toxic puddles, filling warning rings with a real blast for Volatile Elites and Bloated foes, smoke on splitting foes, dust when foes rise from the ground.
- **Bosses:** stars circle a stunned boss, energy streams into a boss gathering power before the shockwave, and defeats play a chain of blasts with waves of light.
- Reuses art the stage already loads (no new files). `fxNew`/`glowPop`/`shockPop`/`blastWarn`/`stunStars`/`toxicPuddle`. Everything falls back to the old drawing when VFX is off, the phone is slow, or the art is missing.
- **CI:** the signed AAB build works again (`inject-signing.mjs` skipped the release key once a debug key was present).
- Tests: `support-vfx-83208`, `vfx-refresh-83208`, `release-signing-83208`.

# Previous delivery: v8.3.207 — Smoother, Smarter Support

Owner approved sets 1 and 2 of the Support plan (24 Dec). Total damage per second is the same as before.

- **Smooth:** each sheet stands on its own feet line (`SUPPORT_FOOT`), run speed follows real movement, steps are slow while attacking, no run/attack flicker between hits, landing pose plays out, and the Support jumps away instead of fading.
- **Combo:** three beats in 1.5 s (`SUPPORT_CHAIN` 25/25/50%). Damage and shots leave on the strike frame, the third beat has a bigger shot and hit effect. If the target dies during the wind-up, a neighbour takes the hit. Shots follow a moving target.
- **AI (`SUPPORT_ROLE`):** Strawberry and Sesame go for bosses, then Elites; Mint and Taro for the thickest group; Cocoa for the foe closest to you; Yuzu for the lowest HP. Targets are kept for at least 1 s. Foes that cannot be hurt are skipped.
- Measured in short browser runs before and after: sheet changes 3.5–3.7 to 1.5–2.1 per second, left/right flips 1.8–3.2 to 0.3–1.3 per second.
- Unchanged: 10 s stay, 250 px leash, Unique, buffs, charge time, main hero attacks. Tests: `tests/support-smooth-83207.test.cjs`.
