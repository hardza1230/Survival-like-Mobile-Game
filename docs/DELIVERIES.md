<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.91 — Wheel buffs & gambles
- Mini-boss prize wheel: all Sugar slots ×1.5 (`WHEEL_SUGAR_MUL`).
- 4 buff slots (weight 5, 30 s, refresh not stack): Sugar Rush +25% damage · Swift Feet +20% speed · Magnet pulls all EXP · Candy Shield blocks 3 hits.
- 3 penalty slots with compensation (weight 3, `bad:true`): Sticky Feet −20% speed 15 s + Sugar · Ambush 3 elites, kill all → Gear box · Sour Candy −15% HP + Sugar.
- Chapter 1 (`CH1_CALM_UNTIL`) never shows penalty slots.
- Test: tests/wheel-8391.test.cjs.

# Previous delivery: v8.3.90 — Support heroes buff you · boss zoom · Overflow Cream · Taro Sentry

- Owner (5 Dec): Support no longer releases a Unique. After the jump-in + cut-in it grants an 8 s buff (`SUPPORT_BUFF`, `SUPPORT_BUFF_SEC=8`), shown as a coloured ring under the hero (blinks in the last 1.5 s) and the buff name: Momo Berry Rush +25% attack speed, +15% crit · Mint Frost Guard shield 20% max HP + foes within 170 px 30% slower · Cocoa Bear Hug −35% damage taken + knockback · Taro Static Field +30% area, +15% damage · Yuzu Citrus Cheer heal 15% then 2%/s · Sesame Rune Focus Unique cooldown halved, cooldowns −30%. Every stat is undone at the end (`supportBuffEnd`); buffs work with no enemy nearby.
- Heroes: the 3-way Unique picker is replaced by the buff description; Lobby Support pill opens Heroes. Support wins still count in Awards but no Support build is recorded. `supportRelease` removed.
- Aborted casts (cinematic, etc.) always refund the gauge.
- Boss / miniboss camera zoom in 10% (`BOSS_ZOOM_IN=1.10`: 0.64→0.71, 0.76→0.83).
- Overflow Cream no longer turns per-second regen (incl. Phoenix Amulet regen and Quiet Recovery) into barrier.
- Taro Sentry Ball Lightning fires 40% slower at every level (`TARO_SENTRY_SLOW=1.4`, fastest 0.65→0.91 s).
- Test: `tests/support-buff-8390.test.cjs`; old Unique-release tests updated. Headless: all 6 buffs apply and restore stats exactly, Mint slow 0.7 near, 0 errors.
