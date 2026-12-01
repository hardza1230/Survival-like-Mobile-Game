<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.65 — New ElevenLabs sounds: support moves, story re-voice, A25–A27 redo

- Audio A28 (19): support jump in / land / cut-in / cast / jump out, wheel tick/roll/win (replace the code-made files), Escort shadow strike (was silent), and 10 Ruby story lines re-voiced at natural speed (incl. the first "Long ago" panel).
- Audio A29 (41): A25 card/support/side, A26 Taro zap/hop and A27 opening/pick/garden SFX re-made under the new rules (full tails, −16 LUFS, 3 takes) and packed over the same keys.
- Audio A27 part D (3): first time the Hub opens after Support unlocks (C1-2 clear) → toast + unlock sound + Ruby line, once per save; the first support assist of a save adds Ruby’s “Look, a friend came to help!”.
- Pack: `scripts/pack-audio-a28-a29.py` (+0.3 MB). Test: `scripts/check-audio-a28-a29-8365.mjs`.
- QA (phone): support assist sounds in order, wheel and Escort sounds, story voices not rushed, card/cinematic/garden sounds louder and fuller.

# Previous delivery: v8.3.64 — Bells and stingers keep their pitch

- Sfx.playFile no longer randomises pitch (±8%) for bells, jingles, stingers, reveals, rewards, UI and voice keys (`Sfx.NO_PITCH_RE`); hits, shots and punches stay randomised.
- New audio rules in `docs/audio_orders/A00_README.md`: ElevenLabs only, generate ≥0.5 s and never cut a ringing tail, SFX −16 LUFS ±2, 3 takes per sound, no "Rounded top end", voices never sped up.
- Audio order A28 grows to 19 (wheel tick/roll/win replace the code-made files, Escort shadow strike); new order A29 re-makes the 41 A25–A27 SFX under the new rules with the same keys.
- Test: `scripts/check-sfx-pitch-8364.mjs`.
- QA (phone): level-up, chest, cinematic and garden chimes sound the same every time; hits still vary.
