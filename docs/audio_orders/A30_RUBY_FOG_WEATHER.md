# A30 — Ruby เสียงพากย์ Clear the Fog แบบสภาพอากาศ · ใบสั่งเสียง

สถานะ: ✅ ผูกแล้ว v8.3.103 (สร้างผ่าน ElevenLabs API 6 ธ.ค. · เจ้าของเลือก take) · รอฟังบนมือถือ
ส่งที่ `assets/incoming/audio_ruby_a30/` พร้อม `MANIFEST.json` (key, file, text, bytes, sha256, durationMs, peakDbtp), `PROMPTS.json`, `QA_REPORT.json`
เครื่องมือ: **ElevenLabs TTS (Eleven v4)** ใช้ **เสียง Ruby เดิมของ A07** (voice ID ใน `assets/incoming/audio_voice_acting/VOICES.json` key `ruby`) · ห้ามสร้างเสียงใหม่ · ห้ามเสียงสร้างด้วยโค้ด · ตามกติการ่วมใน `A00_README.md` (−16 LUFS ±1 · true peak ≤ −1 dBTP · ห้ามเร่งความเร็ว · 3 take)

## ทำไมต้องสั่ง
v8.3.93 เปลี่ยน Clear the Fog จาก "หาแสง Wisp ในความมืด" เป็น **สภาพอากาศหมอกบาง 45 วิ** (มอนแรงขึ้น · Fog Wraith โผล่ทุก 6 วิ · ฆ่าได้รางวัลเพิ่ม) · เสียงเดิม (A15) พูดเรื่อง "หยิบอากาศดี ปลดปล่อยเพื่อน" ที่ไม่มีแล้ว โค้ดเลือกเสียงจากข้อความจึงเงียบไว้

| key | บท | ยาว (ประมาณ) | อารมณ์ |
|---|---|---|---|
| `vo_ruby_tip_cleanAir` | The fog makes monsters tougher! Hold on, and hunt the Fog Wraiths for more loot! | ~4 วิ | ตื่นเต้น ระวังตัว แล้วฮึกเหิมตอนท้าย |
| `vo_ruby_short_cleanAir` | Survive the fog! | ~1.2 วิ | สั้น ให้กำลังใจ |

**รวม 2 ไฟล์** · ใช้ key เดิม (เขียนทับ `assets/audio/acting/<key>.mp3` ตอนผูก)

## ข้อห้าม
- ห้ามเปลี่ยนคำในบท (โค้ดจับคู่ด้วยข้อความ ตรงตัวอักษร) · ห้ามใส่เสียงประกอบ/ดนตรี · ห้ามเสียงหายใจยาวท้ายไฟล์

## โน้ตฝั่งโค้ด
- ผูก: อัปเดต `text` + `duration` ของ 2 แถวนี้ใน `A07_CATALOG` (src/05) ให้ตรงบทใหม่ · แพ็กแบบ `scripts/pack-audio-a15.py` (48k mono)
- เอาข้อยกเว้น `k!=='cleanAir'` / `if(k==='cleanAir')continue` ใน `tests/ruby-a09-voice.test.cjs` ออก (2 จุด)
- ข้อความต้นทางอยู่ที่ `RUBY_TIPS.cleanAir` (src/10) `say` / `short` — ถ้าเจ้าของแก้บทก่อนอัด ให้แก้ทั้งตารางนี้และ `RUBY_TIPS` พร้อมกัน

## ส่งมอบ
(ฝั่งเสียงกรอกตอนส่ง)
- 6 ธ.ค. 2026 · Claude สร้างผ่าน ElevenLabs TTS API (เสียง Ruby เดิม · Eleven v4 · stability 0.5/0.4/0.6) · 3 take ต่อบท
- เจ้าของเลือก: tip = T2 (5.9 วิ) · short = T2 (1.6 วิ)
- ความดัง: ปรับเป็น **−20 LUFS** (ไม่ใช่ −16 ตามใบ) ให้เท่ากับเสียง Ruby เดิมในเกม (−20 ถึง −22) จะได้ไม่ดังกว่าบทอื่น · peak ≤ −3 dBTP
- แพ็ก 32k mono 24 kHz ตามมาตรฐานเสียงพูดใน CLAUDE.md · เขียนทับ `assets/audio/acting/<key>.mp3` · ลบแถวเก่าใน `assets/RECOMPRESSED.json`
