<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.264 — Smooth Drains
Owner (28 ธ.ค.) fresh-start feedback on phone.
- **C1-2 lag:** 5 code-drawn room doors were re-tessellated every frame, even off screen. `smapBake` draws each door once into a texture. Headless render time per frame in C1-2: about 28 ms → 4 ms (C1-1 is about 5). Same fix covers C1-3 to C3-5. Real phone FPS not measured yet.
- **Input dead after teaching (C1-3):** not reproduced, exact cause not proven. Three gaps that could cause it are closed: wheel/mystery card/event popups no longer hand back state `cinematic`; `questFocus` returns even if the camera callback is lost; the lobby no longer stays undrawn when a New Discovery flight is cut. `lockWatch` frees an ownerless scene after 3s (run) or 6s (empty lobby) and sends `soft_lock` telemetry.
- **First hero pick:** one big live hero in the middle, others along the bottom (owner chose option A).
- **Opening voice:** shot 3 and 4 now speak their own caption (same take cut in two); hold and swipe lines raised to scene level, plus 7 other quiet story lines.
- **Power page** no longer recommends Talents before they open. **Lobby** shows the worn outfit during teaching. **Popup cards** (`pop126_card`) keep the sweets at both ends in proportion.
- Picked by AI: 3s/6s limits, card end width ×1.55.

# Previous delivery: v8.3.263 — Something in the Nest
Owner (28 ธ.ค.): hidden foes in Chapter 1 too. All 15 story stages now have them.
- **Props (`SMAP_AMBUSH`):** C1-1 burrows, C1-2 drain covers, C1-3 furnaces, C1-4 ice cages, C1-5 hunger seals. Existing stage art, no new files.
- **Same rule as Chapters 2–3:** walk within 125, the prop shakes for 0.6s, then 3 basic foes climb out, once per prop. One prop per room in rooms 2–5; none in the first or boss room, and none during miniboss warnings.
- No Chapter 1 tricks were added. Up to 12 extra foes a stage.
- Picked by AI: which prop each stage uses.
