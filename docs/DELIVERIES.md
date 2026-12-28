<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.265 — Last Words
Owner (28 ธ.ค.): fewer ranged foes in C1-1, no more spawning in the cleared room, a boss death scene with a line. Recommended options used.
- **C1-1 ranged:** waves 1–3 none (were 10–20%), wave 4 10% (was 25%), wave 5 8% (was 17%). At most 2 on screen during waves; extra shooters from situation cards arrive as melee. Boss summons unchanged.
- **Next room (15 story stages):** after a wave, nothing spawns until the player enters the next room. Wave timer, missions and floor hazards wait too; the top bar shows `Next: <room>`. The opening pack comes in the new room, and wave foes can only appear in the current wave's room (`smapWalking`, `smapWalkTick`, `smapRoomOut`). Hidden-foe props only work in the current room.
- **Boss last words:** on every story boss win, black bars, the boss grows to the middle and says its existing `release` line with voice, then cracks and drops the key. 2.6–5.5s longer, tap after 0.9s skips. Off with the scenes setting. The first-win comic no longer repeats the line (`bossSpokeTrim`); the gallery replay keeps it.
- Picked by AI: zoom up to ×1.7, 0.9s tap guard, bar height 9%.

# Previous delivery: v8.3.264 — Smooth Drains
Owner (28 ธ.ค.) fresh-start feedback on phone.
- **C1-2 lag:** 5 code-drawn room doors were re-tessellated every frame, even off screen. `smapBake` draws each door once into a texture. Headless render time per frame in C1-2: about 28 ms → 4 ms (C1-1 is about 5). Same fix covers C1-3 to C3-5. Real phone FPS not measured yet.
- **Input dead after teaching (C1-3):** not reproduced, exact cause not proven. Three gaps that could cause it are closed: wheel/mystery card/event popups no longer hand back state `cinematic`; `questFocus` returns even if the camera callback is lost; the lobby no longer stays undrawn when a New Discovery flight is cut. `lockWatch` frees an ownerless scene after 3s (run) or 6s (empty lobby) and sends `soft_lock` telemetry.
- **First hero pick:** one big live hero in the middle, others along the bottom (owner chose option A).
- **Opening voice:** shot 3 and 4 now speak their own caption (same take cut in two); hold and swipe lines raised to scene level, plus 7 other quiet story lines.
- **Power page** no longer recommends Talents before they open. **Lobby** shows the worn outfit during teaching. **Popup cards** (`pop126_card`) keep the sweets at both ends in proportion.
- Picked by AI: 3s/6s limits, card end width ×1.55.
