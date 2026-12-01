<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.66 — v8.3.66 โ€” Accurate boss banners, SW cache cleanup, combat Save debounce, and synced docs

- Boss banners vs `v6.55.2` no-pull rule (owner choice A): removed the 12 dead `drainPull` assignments and updated the misleading pull hints in C1-2 (`Suction Valve`), C1-4 (`Frost Prison Storm`), C1-5 (`The Feast`, `Maw of the Void`), C2-2 (`HEARTSTORM`), C2-5 (`Crown Recall`), C3-2/4/5 (`dryWind`, `witherWind`, `emptyHeart`, `lastSeed`, `firstBloom`) and Pinnacle (`devour`, `eclipse`) to match actual in-game effects while preserving `bossSig` durations (`src/10`, `src/23`, `src/28`, `src/29`).
- Service worker cache cleanup (`sw.js`, `src/20`): added a `prune-assets` message handler (guarded for single-window sessions) triggered 6 s after `Game.create` with `ASSET_FILE_VERSIONS`, deleting stale asset hashes and retired `/assets/*?v=*` entries from `mochi-assets-v1` while keeping all current assets and unversioned shell files untouched.
- Safe combat `Save.save()` debounce (`src/09`, `src/29`, `src/30`): coalesces `localStorage` serialization over 2 s only while live `Game.state === 'play'`, with immediate synchronous writes in menus/tests, immediate `flushSave()` on leaving `play` (`levelup`, `pause`, `clear`, `dead`, `menu`) or `pagehide`/`beforeunload`/`visibilitychange`/`appStateChange`, `Save.save(true)` on WebGL context loss, and `cancelSave()` on `load`/`reset`/`adoptCloud`/`GM` transitions.
- Core docs & auto-sync rule (`README.md`, `docs/PROJECT_SUMMARY_TH.md`, `docs/ECRS.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/release/SKILL.md`, `scripts/bump-version.mjs`): refreshed project docs to v8.3.66 systems (Archero Gear, Delve currencies, Mochi Garden, Continuous Combat, Seedbearers Cinematic, Support Heroes) and made `bump-version.mjs` auto-sync version/Bangkok date stamps in `README.md`, `PROJECT_SUMMARY_TH.md` and `STATUS.md`.
- Test: `tests/polish-save-sw-8366.test.cjs`.

# Previous delivery: v8.3.65 — New ElevenLabs sounds: support moves, story re-voice, A25–A27 redo

- Audio A28 (19): support jump in / land / cut-in / cast / jump out, wheel tick/roll/win (replace the code-made files), Escort shadow strike (was silent), and 10 Ruby story lines re-voiced at natural speed (incl. the first "Long ago" panel).
- Audio A29 (41): A25 card/support/side, A26 Taro zap/hop and A27 opening/pick/garden SFX re-made under the new rules (full tails, −16 LUFS, 3 takes) and packed over the same keys.
- Audio A27 part D (3): first time the Hub opens after Support unlocks (C1-2 clear) → toast + unlock sound + Ruby line, once per save; the first support assist of a save adds Ruby’s “Look, a friend came to help!”.
- Pack: `scripts/pack-audio-a28-a29.py` (+0.3 MB). Test: `scripts/check-audio-a28-a29-8365.mjs`.
- QA (phone): support assist sounds in order, wheel and Escort sounds, story voices not rushed, card/cinematic/garden sounds louder and fuller.
