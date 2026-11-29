<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.53 — Hold and swipe moments fixed

- Owner 🐞 (29 Nov screenshots): the seed was off-centre in the spotlight on HOLD and SWIPE UP; wanted a progress bar running around the circle; swipe needed feedback.
- `cineAskAct`: the camera is frozen first, then the spotlight, ring and labels are placed on the real seed layer's centre; the spotlight is sized from the seed (fits the whole seed).
- HOLD: a faint track circle + bright progress arc with a glowing head runs around the spotlight edge as you hold.
- SWIPE UP: the seed stretches upward and follows your finger, sparkles trail behind the finger, light vibration; past 130 px it launches (flies up, punch flash, sprouts); release early → it springs back. The spotlight follows the seed.
- Side vignette softened (looked like black bars on wide screens).
- Headless bug check found a syntax slip (a comment swallowing code) before release; all 11 scenes, hold, swipe: no errors.

# Previous delivery: v8.3.52 — Cinematic opening polish

- Owner (29 Nov): overall OK; transitions felt light, wants clearer interaction and zoom that focuses on the story.
- Transitions: the old scene punches in fast (×1.45, 0.5 s) and fades, a flash in the scene's colour (`tone` per scene) covers the cut with a whoosh, the new scene starts close (×1.25) and settles back.
- Camera: short wide establishing look → faster push to the scene's focus (1.7 s Cubic) → slow drift; key moments (people→mochi, the Hunger's eyes, SFX words) get a punch-in zoom + flash + small shake (`cinePunch`); edges darken while focused; captions and bubbles wait until the camera lands.
- Interaction (`cineAskAct`): screen dims with a spotlight on the target, pulsing ring, 👆 finger, big HOLD / SWIPE UP label + short instruction; hold progress ring draws around the target; swipe shows arrows running up; finishing gives a punch + flash.
- Scene hold ≥ 4.5 s (longer with more text). Headless bug check: all 11 scenes + hold + swipe, no errors.
