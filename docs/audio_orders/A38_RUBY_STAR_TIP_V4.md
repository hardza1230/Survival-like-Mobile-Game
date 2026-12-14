# A38 — Ruby star tip re-record (ElevenLabs v4)

Status: ✅ generated and wired v8.3.157 · owner 14 Dec 2026 ("ใช้ eleven lab v4 สร้างเสียงใหม่ให้เลย")

Story stars changed in v8.3.156 (1/2/3 stars = clear on Easy/Medium/Hard), so Ruby's star tip (`starTeach`) got new text and played silent.
Both lines were re-recorded with the same keys and paths, so no code path changed — only the catalog text and durations.

| Key | Text | Duration |
|---|---|---|
| `vo_ruby_guide_stars_1` | Each floor has three stars: clear it on Easy, Medium and Hard. | 5.1 s |
| `vo_ruby_guide_stars_2` | Replay a cleared floor to pick a harder level. New stars give bonus Sugar. | 5.2 s |

- Generator: `scripts/generate-audio-a38-stars.py` — ElevenLabs TTS `eleven_v4`, Ruby voice (same id as A37), up to 3 takes per line, keeps the best `scribe_v1` speech-to-text word match (both 100% on take 1).
- Pack (same as A37 voice): trim −50 dB, 80 ms fade-out, −21.5 LUFS, true peak ≤ −1 dBTP, MP3 32k mono 24 kHz → `assets/audio/acting/`.
- Ledger: `assets/incoming/audio_a38/PROMPTS.json` (request ids, STT text, sha256) + `MANIFEST.json` (shipped sha256, LUFS). Raw API files in `originals/`.
- Test: `tests/legacy-voice-v4.test.cjs` checks the A38 pack for these two keys.
