# A34 — เสียง First Planter ใหม่ + Ruby พากย์ช็อตสุดท้ายหลังล้มบอส

สถานะ: ✅ สร้างและผูกแล้ว v8.3.111 · เจ้าของสั่ง 6 ธ.ค. 2026 · ElevenLabs TTS (`eleven_multilingual_v2`) · ส่งที่ `assets/incoming/audio_a34/` (`originals/` + `PROMPTS.json`)

## 1. First Planter (บอส C3-5 "พระราชา") — เปลี่ยนเป็นเสียงชายแก่
- เจ้าของ: เสียงตอนพูดว่าไม่อยากให้ใครหิว ควรเป็นเสียงคนแก่หรือเสียงผู้ชายเพื่อให้ได้อารมณ์
- เดิม: เสียง generated `Mochi planter A07 provisional` (`pnxOWvSDwUN2WZ61vdNd`)
- ใหม่: **Bill** (`pqHfZKP75CvOlQylNhV4`, premade · male · old · wise/mature) · stability .4 · similarity .8 · style .35 · speed .92 (เหนื่อย มีศักดิ์ศรี เศร้าใต้ความภูมิใจ)
- 7 บรรทัด คีย์และพาธเดิม: `vo_b15_intro` ("I wanted no one to go hungry. Tell me that was not wrong."), `fight_1/2/3`, `release`, `slip_1/2` · `duration` ใน catalog อัปเดตแล้ว

## 2. Ruby พากย์ช็อต "แตกหน่อ + ไปไหนต่อ" (ช็อตที่ 4 ของฉากหลังล้มบอส C1-1 … C3-4)
- เดิม: ช็อตนี้ไม่มีเสียงพากย์ จึงเล่นแค่เสียงพิมพ์ (`voiceBlip`) ซึ่งเป็นเสียงชั่วคราว
- ใหม่: `vo_ruby_onward_01…14` เสียง Ruby เดิม (`GVG9R2Ywg9D3iQVsW8Z6`, ค่าเริ่มต้นเหมือน `vo_ruby_story_*`)
  - ประโยคร่วม `vo_ruby_onward_sprout` "The flavor flows home to the Heart Seed. A new sprout wakes — someone remembers their name." (สร้างครั้งเดียว)
  - ต่อด้วยเว้น 0.35 วิ + ประโยค "ไปไหนต่อ" ของด่านนั้น (`STAGE_EPILOGUE[i].why`, `vo_ruby_onward_why_NN`)
  - ยาว 7.9–12.5 วิ · ช็อตรอเสียงจบเอง (`shotVoiceMs`) · แตะข้ามได้
- C3-5 ไม่มีช็อตนี้ (ต่อคอมิกตอนจบ s16)
- โค้ด: `bossCutscene61` ช็อต onward `voiceKey:'vo_ruby_onward_'+n` · catalog `Object.assign(A07_CATALOG,…)` ใน src/05

## ตรวจ
- STT (scribe_v1) ทั้ง 22 ไฟล์ต้นฉบับ: ครบทุกคำ
- แพ็ก 32k โมโน 24 kHz · ตัดความเงียบหัว/ท้าย (−50 dB) · fade-out 80 ms · ความดังช่วงดังสุด 100 ms เท่าไฟล์เดิม (Planter = ไฟล์ b15 เดิม · Ruby = `vo_ruby_story_05`)
- เครดิต ≈ 1,325 ตัวอักษร
- เทส `tests/onward-voice-83111.test.cjs`
