<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.210 — Smash the Chest

Owner picked three ideas to make chests more exciting (24 Dec). Odds, prices and the 10-chest Legend guarantee are the same; only the reveal changed.

- **Smash it yourself (`chestCharge`, `CHEST_HITS`):** tap 3 times. Each hit cracks and shakes the chest, and the colour may jump. With no tap for 1.2 s it smashes itself. Fast tapping opens a chest in about 1 s; a small Skip button replaces tap-to-skip.
- **Upgrade surprise (`CHEST_FLIP`):** 25% of Epic/Legend chests stop one colour low, half open, slam shut in the dark, then break open in the real colour (+0.8 s). It only ever goes up: the colour shown is never better than the prize (`chestPlan`).
- **Mystery silhouette:** Epic/Legend gear lands as a black shape for 0.6 s before it is revealed. Name, confetti and Collect wait for the reveal, so fast taps cannot collect by accident.
- **Longest case with no taps:** about 5.4 s. With VFX off: a short plain opening.
- No new files. Replaces the fixed times of v8.3.209 (`CHEST_MS`). Tests: `tests/chest-smash-83210.test.cjs`.

# Previous delivery: v8.3.209 — Big Reveals

Owner asked for grander chest opening, a livelier prize wheel and "slam into the screen" moments (24 Dec). Odds, rewards, damage and wheel timing are the same.

- **Chests (`chestCharge`, `CHEST_MS`):** the chest drops and bounces, pulls in light and steps through the rarity colours up to the real one, freezes white, then bursts: lid opens, light pillar, item slams at the screen, confetti. 1.6 / 2.2 / 3.2 / 4.0 s for Common / Rare / Epic / Legend; tap to skip. The lid used to open before the big moment; fixed. Replaces `chestCine`.
- **Prize wheel:** light trail and running bulbs, dark surround and zoom on the last seven ticks, prize flies at the screen and lands with a crack; jackpots add rays and confetti.
- **In stages:** Epic/Legend gear slams on the upper screen (0.7 / 1.0 s, no pause). 15 / 30 / 50 kills in 1.5 s show GREAT! / AMAZING! / MOCHI MAYHEM! (8 s apart; a bigger one in the same burst can follow). Elite and miniboss kills punch the camera 3% / 5%. Off in boss fights, on slow phones and with VFX off.
- **Result screen:** the best Epic/Legend item lands with the same slam.
- **Fix:** screen shake never reached menus and the wheel (they are on the UI camera). `uiShake`/`uiPunch` do, and follow the Screen Shake setting. The rays behind a chest item were hidden by the stage art.
- No new files. Tests: `tests/juice-83209.test.cjs`.
