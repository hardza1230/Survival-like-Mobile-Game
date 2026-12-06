<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.115 — Your Support hero stays and fights for the whole buff

- **Owner 6 Dec (idea 1, 40%):** after the call, the Support no longer jumps straight out. It stays beside the main hero for the 8 s buff, shoots the nearest foe within 420 px every 0.5 s in its own colour, then jumps out when the buff ends.
- **Damage = 40% of the main hero's real damage per second** (`SUPPORT_FIGHT_POW=.4`), measured over roughly the last 8 s (`dpsNote`/`mainDps`). Support hits go through `damage()` as a fixed amount (`_supHitAmt`): no second round of buffs, no crits, and they do not count toward the main hero's DPS.
- Config: `SUPPORT_FIGHT=true, SUPPORT_FIGHT_POW=.4, SUPPORT_FIGHT_EVERY=.5, SUPPORT_FIGHT_R=420, SUPPORT_DPS_TAU=8`. The rest of the ideas (fight all stage, role behaviour, tag swap) are in `docs/IDEAS.md`.
- Test: `support-fight-83115`.

# Previous delivery: v8.3.114 — Grandma’s Table no longer freezes, Rank Rewards to Rank 10, power score fits today’s systems

- **Crash fix (owner 6 Dec):** Grandma’s Table could stop with "Cannot read properties of null (reading 'cut')". `gpCard` wrote to the ring label after `sigClear` had destroyed it; it now skips a destroyed label. The popup cards also drew their background over the dish name and cost; the background now goes under them.
- **Rank Rewards 1–10:** Ranks 1–4 offer 2 choices, Rank 5 and up offer 3 (26 rewards). New: Treasure Sense, Ironskin, Big Heart, Rally (Support cooldown ×0.75, `supportCdMul`), Sharp, Reach, Quick, Deep Cut, Helping Hand, Fast Learner, Overdrive, Phantom, Bulwark, Crownbreaker, Titan, Rush. Three-card rows use a compact layout. The two sparkles now run around the chosen card.
- **Power score:** `powerExtras()` counts Unique cooldown, Support, boss damage, XP, dash, speed, low-HP guard, healing and revive (a base hero with a Support scores the same as before).
- **Power no longer changes difficulty (owner):** `POWER_SCALES_ENEMY=false` — no C1-1/C1-2 assist when underpowered and no tougher enemies when overpowered. Rewards still follow the gap.
- Tests: `grandma-card-83114`, `power-extras-83114`, updated `rank-rewards` and `c1-situations-8312`.
