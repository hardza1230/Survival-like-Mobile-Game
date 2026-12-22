<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.177 — A prettier Event page and Rift pages

- **Event page (owner picked mockup A, one page):** festival banner with the event art, garland and snow · the 3 goals are chests on one progress bar (tap any chest to see its reward, tap a glowing one to claim) · golden play button · picture tiles for Hunger Rifts and Hunger’s Mouth · Cookie Shop as 5 picture cards. The header shows Cookies instead of Sugar.
- **Rift pages in the same style:** Hunger Rift, Special Gates (Hunts), Heart Seed, Enchant, Jewels and Hunger’s Mouth use the painted background, gold frames, one button style and fragment bars. Buttons keep their order and their functions.
- **Fix:** the Hunger Rift header picture never showed on 780 px tall phones (the height check did not count the bottom bar).
- **Unchanged:** rewards, prices, limits, costs and Rift rules.
- Code: `evPanel/evText/evBtn/evTile/loadEventPageArt` in `src/21`, `EVENT_PAGE_KEYS` in `src/05`, `short`/`art` fields in `src/09`, `tuPanel(…,cap)` in `src/22`. Existing art only, loaded when the page opens; drawn boxes stay as fallback. Test: `tests/event-page-83177.test.cjs`.

# Previous delivery: v8.3.176 — Gear Jewels, easier Rift stones and new Rift sounds

- **Owner (22 Dec):** build permanent Jewels as proposed, from Hunger Cracks and Rift bosses; make Rifts easier to enter, bot-check all of them, add their missing sounds; ship both before 25 Dec.
- **Gear Jewels** (`src/11` `JEWEL_*`, `jewelSocket/jewelFuse/applyGearJewels`): one socket per gear slot (6, tied to the slot, not the item), the same 10 kinds as the Crack jewels, max 2 of a kind. Lv1/2/3 = 50/75/100% of the Crack value. Fuse 3 loose + 10 Twist Cream + 500 Sugar. Opens after Chapter 2. Hunger Crack closed = 1, any Rift boss = 2 (random kind, Lv1). Saved in `sideGates.jewels/sockets` with clean-up of damaged data. Counts in Power. Screen: Event → Rifts → Jewels (`buildJewelPage`), red dot when an empty socket can be filled. The temporary in-run Crack jewels are unchanged.
- **Rift stones:** `HFRAG_PER_STONE` 100 → 60. Saves with 60+ fragments of a colour get their stone at once. Coloured stones also open the Domain, so that gets cheaper too. Ember (red Mouth) fragments stay at 100.
- **Audio A41** (ElevenLabs): gate and boss sounds for Cold Storage, Prism Court and Heart Seed (`Sfx.a41`).
- **Bug fixed:** a Grudge XP mark lowered the Power shown on screen by about 28% (an unset multiplier started at 0 instead of 1 in `sideMod`). Only the number was wrong, not the fight.
- **Bots:** `scripts/qa-bots.cjs --only=gate` plays all 10 Rifts from the Event page to the payout.
- Test: `tests/gear-jewel-83176.test.cjs`. Numbers are not checked on a phone yet.
