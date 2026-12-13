<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.151 — Story monsters without extra caps

Owner (13 Dec): "let it be natural" — remove the extra Story monster limits; keep only the anti-lag ceiling.

- **Story on-screen cap removed:** Story used its own live cap (18–34 + chapter×4, ×0.8 on mission waves) plus a shooter cap (2–4) and hunt −1. Story now uses the same stage `maxLive` as other modes (88–115 × `PERF_LIVE_MUL` 0.8, auto −15% per lag level, +24 overflow, pools). Early stages stay close to before (~20–30); Chapter 2–3 waves get much denser (~70).
- **Mini-boss / boss phases:** caps 8/10/12 (mini) and 4/6/8 (boss) removed, boss-add quota 8/12/16 ignored — adds keep flowing up to `maxLive`.
- **Swarm every Story wave:** the 14 s swarm surge was only in timed survive waves; now in every Story wave.
- **EXP:** Overtime no longer stops EXP drops (all modes) and the `⏰ EXP ✕` tag is gone; the banner now says hunt targets stop fleeing. Herald gate spawns give full EXP (was ¼).
- Flag `STORY_LIVE_CAP_OFF=true` in src/00 (false = old behaviour). Test `tests/story-live-cap-off-83151.test.cjs`.

# Previous delivery: v8.3.150 — Story waves without a monster quota

Owner decision: Story waves no longer stop spawning after 50/56/64/72/80 monsters. The field refills to the on-screen live cap for the whole wave. Live caps, Overtime (no EXP when an untimed objective drags on) and boss-add quotas are unchanged. The "Left N" wave counter is removed. Expect higher levels by the end of a stage, especially in slow runs and during side missions that pause the wave timer. Switch back with STORY_WAVE_QUOTA_OFF=false. Device QA pending.
