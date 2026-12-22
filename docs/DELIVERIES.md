<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.180 — Monster shadows and quieter gear marks

- **Shadows:** monsters drawn by an overlay picture (Juggernaut, Commander, Shield Bearer, Mine Layer, Golden Thief, Fog Wraith, Golem, Hunger Hand foes, hunters…) hide their base sprite, so `drawFoeShadows` skipped them. It now measures the overlay. All foe shadows sit at the feet (.40 → .44 of height), are a little wider (.72 → .80) and darker (.62 → .80 centre), so they are no longer hidden behind the body.
- **Ringing sound:** the gear Mod Hunter’s Mark moves to every new target hit, and each move played `sfx_st_mark` (loud, high bell). Gear marks are now silent; the icon and ring stay. Cocoa’s Titan mark and all other statuses still ring.
- Unchanged: damage, hitboxes, rewards, mark effect, art files, app size.
- Code: `src/29` `drawFoeShadows`, `src/27` `tickStatusArt`. Test: `foe-shadow`, `status62-art`. Owner to confirm on the phone that the sound is the right one.

# Previous delivery: v8.3.179 — Clearer Yuzu Support text

- **Heroes → Yuzu as Support:** the passive now reads “+0.3 HP/s or more” instead of “+5% HP regen”. The game gives at least 0.3 HP per second, and more once max HP is above 600.
- **Unchanged:** the healing itself and every other Support.
- Code: `SUPPORT_KIT.yuzu.bonus` (`src/00`). Test: `tests/garden-support-shop-83178.test.cjs`.
