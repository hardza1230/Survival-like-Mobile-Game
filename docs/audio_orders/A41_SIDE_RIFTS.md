# A41 — Rift เสริม 3 แบบ (Cold Storage · Prism Court · Heart Seed) · ใบสั่งเสียง

สถานะ: 🟢 ผูกแล้ว v8.3.176 (ElevenLabs · รอเจ้าของฟังบนมือถือ) · เจ้าของสั่ง 22 ธ.ค. 2026
เดิม 3 ด่านนี้ใช้เสียงเปิดประตูและเสียงบอสของ Hunger Rift 4 สี (A37) ร่วมกัน

- **SFX:** `eleven_text_to_sound_v2` · 3 take ต่อคีย์ (prompt_influence 0.45/0.6/0.75) · −16 LUFS · 64k โมโน
- ต้นฉบับ + 3 take + PROMPTS/MANIFEST/QA: `assets/incoming/audio_a41/` · ไฟล์ในเกม `assets/audio/sfx/a41/`
- สคริปต์: `scripts/generate-audio-a41.py` → `scripts/pack-audio-a41.py [key=take]` (เปลี่ยน take ได้)

| key | ยาว | เสียง | เล่นตอน |
|---|---|---|---|
| `sfx_a41_pantry_open` | 1.8 วิ | ประตูห้องเย็นน้ำแข็งแตก + ลมเย็นฟุ้ง | เข้า Cold Storage |
| `sfx_a41_hunt_open` | 1.8 วิ | ผลึก 7 สีสว่างไล่กัน + ประตูเปิด | เข้า Prism Court (ทุกระดับ) |
| `sfx_a41_seed_open` | 1.8 วิ | หัวใจเมล็ดเต้น + รากคลี่ + กลีบดอกบาน | เข้า Heart Seed |
| `sfx_a41_pantry_boss` | 2.2 วิ | น้ำแข็งแตก + เท้าหนัก + ลมคำราม | Freezer King เกิด |
| `sfx_a41_hunt_boss` | 2.2 วิ | ลมหมุนแบบละครสัตว์ + ผลึก 7 สี + ลงพื้นตูม | The Ringleader เกิด |
| `sfx_a41_seed_boss` | 2.2 วิ | ดินสั่น + รากฉีก + คำรามกลวง | Seed Warden เกิด |

โค้ด: `Sfx.a41(name)` เรียกใน `gateSetupRun` และ `gateBossSetup` · เทส `tests/gear-jewel-83176.test.cjs`
