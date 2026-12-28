<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.255 — Ant Tunnels and Drain Pipes
Owner (28 ธ.ค.): give every early stage its own themed layout, starting with C1-1 and C1-2 as sketched, and use the new recommended Power table.
- **Stage maps (`src/13-story-map.js`, `src/29-game-story-map.js`):** C1-1 is an ant nest with round dirt chambers and winding tunnels. C1-2 is a wide drain pipe with right-angle bends and basins. Room 1 = waves 1–2, room 2 = miniboss, room 3 = waves 4–5, last room = boss. The next way opens when a part ends and the arrow leads there along the path.
- **Boss waits in its room:** the miniboss and boss appear when the player walks in. After 40 s they come to the player instead. The boss room closes behind the player.
- **First play is fixed, replays vary:** left/right may be mirrored and the C1-1 side rooms may move.
- **C1-1 side rooms:** one with 4 jars and a loot box, one with 4 jars and three acid pools that only hurt monsters. **C1-2 sewage channel:** 20% slower for the player and for foes.
- **Everything stays inside:** foes, missions, floor hazards, crates and drops use the open area through `inMapPt` (`SMAP`). Foes walk the path to the player.
- **Recommended Power (`STAGE_POWER`):** C1 140/200/260/350/500 · C2 700/950/1100/1300/1600 · C3 1700/1900/2100/2800/3400 · Medium ×1.45 · Hard ×2, shown on the difficulty popup. Label only: enemies and rewards are unchanged.
- **Numbers picked by the AI:** room and tunnel sizes, 20% channel slow, 40 s wait, side room contents. Wave timing, foe counts and foe stats are unchanged. Other stages, Delve, Boss Rush and Nightmare keep their arenas.

# Previous delivery: v8.3.254 — Armor Counts Again
Owner (28 ธ.ค.): apply the boss rules to Nightmare and Story, and make Weave armor matter against bosses.
- **Boss moves are real damage (Nightmare, `DREAM_HIT`):** a normal move deals at least 1.05 × boss damage and a heavy move or body contact at least 2.2 ×, then armor and reductions apply. The forced 12% / 25% of max HP from v8.3.253 is gone.
- **Minimum hit:** 5% of max HP for a normal move and 10% for a heavy move or body contact, in Nightmare and in Story boss fights. C1-1, minibosses, foes and puddles are left out. Story raw damage is unchanged.
- **Share of HP lost, normal / heavy:** Rank 6 at Level 1 = 12% / 25%. Rank 12 = 5% / 10% at Level 1 and 12% / 26% at Level 8 (17% / 36% without Weave armor).
- **Healing in boss fights (`BOSS_HEAL_CAP`):** all steady healing together is at most 1.5% of max HP per second in Story and Nightmare: regen, gear, kills, Berry Leech, Sweet Infusion, hero passives and the Yuzu support aura.
- **Not capped:** nectar, hearts, Unique heals, level-up heals, the 20-kill Harvest heal and the Titan rage heal.
