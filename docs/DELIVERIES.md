<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.233 — Snug Scarves

Owner report (25 Dec, phone screenshot): the Knit Scarf floats on Sesame. The cause was shared by all 6 neck items on all 6 heroes.

- **Cause:** neck items were pasted over the chin, left of the real neck, with the back of the ring in front of the throat and no shadow.
- **Fix (Lobby and Wardrobe figure):** `neckTex` draws each item once per hero: the chin and neck cover its back part, it is centred on the collar (`COS_NECK`, `COS_NECK_FIT`), the chin shades it and it drops a soft shadow on the shirt. The scarf is tucked right under the chin.
- **No new files.** If the canvas cannot be made, the old placement stays as the fallback.
- **In a stage:** unchanged (the item is about 10 px there).
- **Tests:** `tests/wear-83223.test.cjs` checks chin, collar and size for every hero and neck item.

# Previous delivery: v8.3.232 — Ruby in the Mirror

Owner request (25 Dec): make Ruby's Mirror World voice with ElevenLabs (order `docs/audio_orders/A43_RUBY_MIRROR_WORLD.md`).

- **2 lines:** "Step into the mirror! Your reflection will help you." when the mission starts and "Step into the mirror!" as the short reminder.
- **Same Ruby voice and settings as A42** (`eleven_v4`). 3 takes of the long line and 6 of the short one, kept in `assets/incoming/audio_a43/originals/`; every take was checked by speech-to-text.
- **Packed** at 32 kbps mono over the two old charging lines, so the app does not grow. Another take: `python3 scripts/pack-audio-a43.py key=take`.
- **Tests:** `tests/ruby-a09-voice.test.cjs` covers every mission line again, Mirror World included.
