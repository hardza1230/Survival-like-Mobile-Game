# A33 — แก้เสียงที่จบห้วน (หางเสียงถูกตัด) · ใบสั่งเสียง

สถานะ: ✅ ผูกแล้ว v8.3.109 (สร้างผ่าน ElevenLabs API 6 ธ.ค. · เจ้าของสั่ง "สร้างใหม่ ไม่ต้องทำ 3 take")
เครื่องมือ: **ElevenLabs Sound Effects** (`eleven_text_to_sound_v2`, prompt_influence 0.5) · ไฟล์ต้นฉบับ `assets/incoming/audio_a33/originals/` · `REQUESTS.json` / `PROMPTS.json`

## ที่มา (เจ้าของ 6 ธ.ค.: "ลองดูเสียงที่สั้นเกินไปมีไหม")
ตรวจไฟล์เสียงทั้งหมด 1,745 ไฟล์ โดยวัดความดัง 30 ms สุดท้ายเทียบกับจุดดังสุด (ดังกว่า −24 dB = เสียงหยุดกึก) แล้วตัดเสียงวนลูป เสียงติ๊ก และเสียงพูดสั้น ๆ ที่ตั้งใจให้สั้นออก เหลือ 2 กลุ่ม:

### กลุ่ม A — ต้นฉบับครบ แต่ตอนแพ็กถูกตัดหาง (แพ็กใหม่จากต้นฉบับ ไม่ต้องสร้างใหม่)
`sfx_yz_bite` · `sfx_forge_no_points` · `sfx_forge_pick` · `sfx_stage_star_1` · `sfx_stage_star_2` · `sfx_merge_select` · `sfx_dq_done` · `sfx_speed_change_x2` · `sfx_speed_change_x4` · `sfx_kill_freeze` (เดิมถูกตัดเหลือ 0.07–0.25 วิ → กลับเป็น 0.27–0.48 วิ ตามต้นฉบับ)
(`sfx_arena_fog` / `sfx_arena_sweep` / `sfx_arena_pod_shield` เป็นเสียงวนลูป — คงไว้ตามเดิม)

### กลุ่ม B — ต้นฉบับเองจบห้วน (สร้างใหม่ 1 take ต่อคีย์ · ยาวขึ้นและมีหางเสียงจางลง)
| key | เดิม | ใหม่ |
|---|---|---|
| `sfx_a23_monster_insect_death_1` | 0.68 วิ | 1.08 วิ |
| `sfx_a23_pattern_last_stand_release_1` | 0.74 | 1.20 |
| `sfx_a23_pattern_last_stand_arrival_1` | 0.93 | 1.36 |
| `sfx_dig_ancient_locked` | 0.40 | 0.80 |
| `sfx_taro_extra_sentry` | 0.60 | 1.00 |
| `sfx_relic_synergy` | 0.90 | 1.36 |
| `sfx_st_barrier_break` | 0.50 | 0.80 |
| `sfx_taro_deploy` | 0.50 | 0.88 |
| `sfx_st_burn` | 0.25 | 0.60 |
| `sfx_st_mark` | 0.30 | 0.60 |
| `sfx_forge_remove_paid` | 0.50 | 0.88 |
| `sfx_st_chill` | 0.25 | 0.60 |
| `sfx_yz_aftershock` | 0.60 | 1.00 |
| `sfx_st_stun` | 0.35 | 0.68 (สร้าง 2 ครั้ง: ครั้งแรกเบาเกิน) |
| `sfx_yz_storm_final` | 0.90 | 1.48 |
| `sfx_a32_warden_shield` | 0.64 | 1.00 |
| `sfx_a18_atlas_remove` | 0.40 | 0.68 |

## การแพ็ก
- SFX 64k โมโน 44.1 kHz · ตัดความเงียบท้าย (< −70 dB) · fade-out 40 ms กันเสียงคลิก
- ปรับความดังให้ช่วงดังสุด 100 ms เท่ากับไฟล์เดิม (± ~1 dB · `sfx_forge_remove_paid` เบากว่าเดิม ~2 dB เพราะเสียงเป็นจังหวะสั้น ๆ) + limiter −1 dBFS
- ใช้คีย์และพาธเดิมทั้งหมด → ไม่ต้องแก้โค้ด
- เครดิต: 17 คีย์ ≈ 87 + stun ใหม่ 4 = **~91 เครดิต**
- Ledger: `assets/RECOMPRESSED.json` maps the 17 re-takes to the old delivered hashes (`replaced_by`) and the 10 re-packs to their new packed hash, so delivery tests still pass.

## ภาค 2 — เสียงพากย์ (v8.3.110)
ตรวจเสียงพากย์ทั้ง 576 ไฟล์ใน `assets/audio/acting/` ทั้งระดับเสียงท้ายไฟล์และความยาวช่วงพูด เทียบกับไฟล์ต้นฉบับที่ส่งมาทุกชุด
- เสียงสตอรี่ บอส และฮีโร่ทุกไฟล์ปกติ ที่ดูสั้นกว่าต้นฉบับใน `audio_voice_acting` เพราะชุด `audio_voice_fix` (ส่ง 22 พ.ย.) อัดใหม่แทน ไม่ได้ถูกตัด · เสียงท่า Unique (a08) แค่ตัดความเงียบหรือลมหายใจท้าย
- **ถูกตัดจริง 1 ไฟล์:** `vo_ruby_react_golden` "A golden wave! Everything’s worth double!" ชุด A18 บีบให้ยาวไม่เกิน 2.2 วิ คำว่า "double" จึงขาด (STT: ยาว 0.34 วิ จบที่ −21 dB)
  - สร้างใหม่ 1 ครั้งด้วย ElevenLabs TTS เสียง Ruby `GVG9R2Ywg9D3iQVsW8Z6` · `eleven_multilingual_v2` · seed 881802 · stability .45 / similarity .8 / style .32 / speed 1.15 · ไม่บีบ tempo
  - ตรวจด้วย STT (scribe_v1) ว่าครบทุกคำ · แพ็ก 32k โมโน 24 kHz · ความดังเท่าไฟล์เดิม · fade-out 80 ms · ยาว 3.50 วิ (catalog `duration` 2170 → 3498)
  - ต้นฉบับ: `assets/incoming/audio_a33/originals/vo_ruby_react_golden.mp3` · เครดิต ≈ 45
