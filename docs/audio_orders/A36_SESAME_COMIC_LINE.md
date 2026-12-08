# A36 — Ruby พากย์ช็อต 4 คอมิก Sesame (s10)

สถานะ: ✅ สร้างและผูกแล้ว v8.3.125 · เจ้าของสั่ง 8 ธ.ค. 2026 (จาก audit ภาพ/เสียง) · ElevenLabs TTS (`eleven_multilingual_v2`) · ส่งที่ `assets/incoming/audio_a36/` (`originals/` + `PROMPTS.json` + `MANIFEST.json`)

## ที่มา
- Audit 8 ธ.ค.: คอมิก "A FRIEND RETURNS" ของ Sesame (s10) ช็อต 4 ไม่มีเสียงพากย์ (s06–s09 มีครบ)
- s01 ช็อต 11 ที่ audit เจอด้วย: **ไม่ต้องสั่ง** — คอมิก s01 เลิกใช้ตั้งแต่ v8.3.43 (ไม่อยู่ใน `MC_STAGE_STORY` และ `MC_GALLERY` ผู้เล่นไม่มีทางเห็น)

## รายการ
| key | ที่เล่น | บท |
|---|---|---|
| `vo_story_s10_4` | คอมิกปลดล็อก Sesame ช็อต 4 | Sesame steps free of the glass, ready to weave the elements into spells. |

- เสียง Ruby เดิม (`GVG9R2Ywg9D3iQVsW8Z6`) ค่าเริ่มต้นเหมือน `vo_story_s06_4…s09_4`
- โค้ด: catalog `Object.assign(A07_CATALOG,…)` ใน src/05 · คอมิกหาเสียงจาก `vo_story_<id>_<n>` เมื่อข้อความตรงกัน (ไม่ต้องแก้ฉาก)

## ตรวจ
- STT (scribe_v1): ครบทุกคำ
- แพ็ก 32k โมโน 24 kHz · ตัดความเงียบหัว/ท้าย (−50 dB) · fade-out 80 ms · ความดังสูงสุดเท่า `vo_story_s09_4` (≈ −4.5 dB) · ยาว 4.44 วิ
- เครดิต ≈ 72 ตัวอักษร
