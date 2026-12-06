<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.114 — Grandma’s Table no longer freezes, Rank Rewards to Rank 10, power score fits today’s systems

- **Crash fix (owner 6 Dec):** Grandma’s Table could stop with "Cannot read properties of null (reading 'cut')". `gpCard` wrote to the ring label after `sigClear` had destroyed it; it now skips a destroyed label. The popup cards also drew their background over the dish name and cost; the background now goes under them.
- **Rank Rewards 1–10:** Ranks 1–4 offer 2 choices, Rank 5 and up offer 3 (26 rewards). New: Treasure Sense, Ironskin, Big Heart, Rally (Support cooldown ×0.75, `supportCdMul`), Sharp, Reach, Quick, Deep Cut, Helping Hand, Fast Learner, Overdrive, Phantom, Bulwark, Crownbreaker, Titan, Rush. Three-card rows use a compact layout. The two sparkles now run around the chosen card.
- **Power score:** `powerExtras()` counts Unique cooldown, Support, boss damage, XP, dash, speed, low-HP guard, healing and revive (a base hero with a Support scores the same as before).
- **Power no longer changes difficulty (owner):** `POWER_SCALES_ENEMY=false` — no C1-1/C1-2 assist when underpowered and no tougher enemies when overpowered. Rewards still follow the gap.
- Tests: `grandma-card-83114`, `power-extras-83114`, updated `rank-rewards` and `c1-situations-8312`.

# Previous delivery: v8.3.113 — Home speech and thought bubbles: no name header, text stays inside

- Owner: the Home hero bubble no longer shows the “Strawberry · thinking / says” header; the cloud vs speech frame already tells them apart (`startLobbyVoice` / `tickLobbyVoice`).
- The thought cloud has thick bumpy edges, so its text wraps 44 px narrower and sits in the upper 80% of the cloud; the panel grows with the text, so 2–3 lines no longer spill out.
- Test: `tests/lobby-dialogue.test.cjs` expects no header.
