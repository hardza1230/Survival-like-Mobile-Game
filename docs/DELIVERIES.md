<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.213 — Mission Charms

Owner request (24 Dec): every side mission should have its own item. The 8 missions without one now drop pieces that make a charm; the other 5 already had theirs.

- **Pieces:** a finished mission gives 5 / 7 / 10 pieces (Easy / Medium / Hard); 20 make 1 charm. Old rewards are unchanged. Pieces count from the start; the UI opens after C1-5. A failed Vault Altar gives none.
- **Charms (1 per Story stage, spent at stage start):** Herald’s Horn, Elite rate ×1.5 · Spice Jar, 1 random dish (tea, onigiri or stew) · Golem Dough, 2 Rare golem parts (kept if the bag is full) · Bottled Fog, +30% stage Sugar on clear (not saved in the Sweep reference) · Seed Pouch, box drops ×1.5 · Mirror Charm, +1 box on clear · Vault Key, +1 Epic or better box on clear · Nectar Vial, heals 30% once below 25% HP. None adds damage.
- **UI:** a charm bar on the stage page opens the picker. On short screens it takes the place of the Support line. The mission start popup shows the pieces to earn.
- **Save and stats:** `Save.data.charms` {frag, n, pick}; run stats record the charm in `mx.charm`.
- **Art:** emoji for now; order 124 (16 icons) is written.
- Tests: `tests/mission-charms-83213.test.cjs`.

# Previous delivery: v8.3.212 — Boss Percent Damage Fix

Follow-up to v8.3.211 (owner, 24 Dec: fix damage more). The owner's Cocoa Titan run at C2-5 showed boss hits of about 12,000 each (6% of 194,364 HP) from an attack set to at most 3.75–7.5%.

- **Cause:** hits meant to take a fixed % of a boss's max HP went through `damage()` and were multiplied again by weapon attack, relics and gear mods.
- **Fix (`pctHit`):** on bosses and minibosses the % is now exact. Colossus Fist (1.5/3/4.5/7.5%) and its ground crack (half), counter objects kicked into a boss (`bossPctHit`), and four field hazards (0.8–1.5% boss, 3–5% miniboss).
- **Sweet Infusion (`SWEET_HEAL`, owner approved):** heals 0.2% of max HP per 0.3 s of hits instead of 0.5%, and the 0.5 HP minimum is gone. With two Deep Flavor cards that is 1.1% per second, was 2.8%. In the C3-1 run healing gave back 1,227 of 1,545 damage taken.
- **Unchanged:** % values, normal monsters and elites, and the slam's own damage. The boss shield still reduces these hits.
- Tests: `tests/titan-pct-slam.test.cjs`.
