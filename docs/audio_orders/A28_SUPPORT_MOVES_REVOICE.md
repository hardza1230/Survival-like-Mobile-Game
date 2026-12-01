# A28 — ท่าตัวช่วย Support + อัดเสียงเล่าเรื่องใหม่ความเร็วปกติ + วงล้อ/Escort · ใบสั่งเสียง

สถานะ: 📦 ส่งแล้ว รอผูก · เขียน 1 ธ.ค. 2026 · โค้ดพร้อมแล้ว v8.3.63 (ตอนนี้ท่ากระโดด/ลง/cut-in/ร่าย/กระโดดออก **เงียบ** · เสียงพูดอ่านเร็วเกินใน 9 ไฟล์)
เครื่องมือ: **ElevenLabs เท่านั้น** (Sound Effects + TTS Eleven v4) · ห้ามเสียงสร้างด้วยโค้ด/Runway
ส่งที่ `assets/incoming/audio_a28/` พร้อม `MANIFEST.json` (`key`, `file`, `bytes`, `sha256`, `duration` ms, `text` + `role` เฉพาะเสียงพูด), `PROMPTS.json`, `QA_REPORT.json`, `AUDITION.html`
คู่กับ: อาร์ตใบ 104 (ท่าตัวช่วย) · A25 (เสียงเรียก/ปล่อยสกิลตัวช่วย มีแล้ว) · A24 (บทเล่าเรื่อง)

## รูปแบบไฟล์
- **ใช้กติการ่วมใหม่ใน `A00_README.md` (1 ธ.ค.)** : สร้าง ≥ 0.5 วิ ห้ามตัดท้าย · SFX −16 LUFS ±2 · **3 take ต่อเสียง** ใส่ AUDITION · ห้าม "Rounded top end" · เสียงพูดห้ามเร่ง
- ความยาวในตารางคือ "ประมาณ" ไม่ใช่เพดาน
- โทน: ขนมหวานน่ารัก เวทมนตร์อบอุ่น · เสียงในด่านต้องสั้น คม ไม่กลบเสียงต่อสู้

## A. ท่าตัวช่วย Support (5 ไฟล์ · ใช้ร่วมทุกฮีโร่)
ในเกม (v8.3.63 ทุก 25 วิ): เสียงเรียก `sfx_a25_sup_call` + เสียงพูดฮีโร่ `vo_a25_sup_<id>` → **กระโดดเข้า** 0.35 วิ → **ลงพื้น** มีฝุ่น → **แถบ cut-in** เฉียงล่างจอ 0.5 วิ (เกมสโลว์) → **ร่าย** 1.0 วิ → ปล่อย Unique (`sfx_a25_sup_<id>` มีแล้ว) → **กระโดดออก** 0.4 วิ
| key | ยาว | เสียง |
|---|---|---|
| `sfx_a28_sup_jump_in` | 0.3–0.4 วิ | กระโดดเข้า: วู้บลมโค้งลง + ผ้าสะบัดเบา ๆ |
| `sfx_a28_sup_land` | ≤ 0.5 วิ | ลงพื้น: ตุ้บนุ่มแบบโมจิ + ฝุ่นแป้งฟุ้ง (ไม่หนักเหมือนระเบิด) |
| `sfx_a28_sup_cutin` | ≤ 0.6 วิ | แถบ cut-in พาดเข้าจอ: ฉึบเฉียงเร็ว + ประกายกริ๊งสั้น (สไตล์อนิเมะ แต่เบา) |
| `sfx_a28_sup_cast` | 1.0 วิ พอดี | ร่าย: พลังเวทสะสมหึ่งสูงขึ้นเรื่อย ๆ จบแบบค้างลอย (ไม่มีเสียงระเบิดท้าย เพราะเสียงปล่อยสกิลตามมาทันที) |
| `sfx_a28_sup_jump_out` | 0.3–0.4 วิ | กระโดดออก: เด้งสปริงนุ่ม + วู้บขึ้น + ประกายจาง |

## B. อัดเสียงเล่าเรื่องใหม่ ความเร็วปกติ (10 ไฟล์)
ชุด Eleven v4 (v8.3.60) 9 ไฟล์ถูกเร่ง (postTempo สูงสุด 1.6×) จนฟังรีบ/ท้ายประโยคเหมือนโดนตัด · ตั้งแต่ v8.3.61 ฉากรอให้เสียงจบเอง → **ห้ามเร่ง ห้ามจำกัดความยาว** (ยาวได้ถึง ~12 วิ) · `vo_story_s00_1` ยังเป็นไฟล์เก่า A07 → อัดใหม่ด้วย v4 ให้โทนเดียวกัน
เสียง: **Ruby เดิมของ A07** (`assets/incoming/audio_voice_acting/VOICES.json` key `ruby`) · Eleven v4 การตั้งค่าเดียวกับชุด v8.3.60 · ข้อความตรงตัวอักษร ใช้ `’`
| key | ใช้ที่ | บท |
|---|---|---|
| `vo_story_s00_1` | บทเปิด ช็อต 1 | Long ago, Mochitopia was a kingdom of people — and every home was full of flavor. |
| `vo_story_s00_2` | บทเปิด ช็อต 2 | One hungry winter, the First Planter set a Crown on the First Tree and wished: “Let no one ever be hungry again.” |
| `vo_story_s00_3` | บทเปิด ช็อต 3 | The Crown granted the wish the wrong way. In one night, everyone became mochi — and mochi never need to eat. |
| `vo_story_s00_4` | บทเปิด ช็อต 4 | So the Crown ate for them. It ate their flavor — their memories, their names, who they were. |
| `vo_story_s00_5` | บทเปิด ช็อต 5 | The more it ate, the hungrier it grew — until its hunger came alive: The Great Hunger. |
| `vo_story_s00_6` | บทเปิด ช็อต 6 | Hundreds of years later, almost no flavor is left. Now the Hunger’s roots reach for the First Tree itself. |
| `vo_story_s00_9` | บทเปิด ช็อต 9 | Where a sprout lands, a curse breaks. Those it chooses become people again — the Seedbearers. |
| `vo_story_s00_10` | บทเปิด ช็อต 10 (Ruby พูดเอง) | “I’m Ruby. Grandma, the royal cook, made me from her last jar of jam to guard this Seed. You must be the Keeper — let’s choose our first Seedbearer!” |
| `vo_ruby_story_02` | เริ่ม C1-3 ครั้งแรก | So hot! This machine burns stolen flavor. Every spark is someone’s memory. |
| `vo_story_s15_2` | คอมิก C3-3 กระจก | In one mirror, a family laughs in the royal kitchen. Everyone here was someone once. |

- เล่าช้า อบอุ่น เหมือนอ่านนิทานก่อนนอน · หยุดหายใจที่ขีด — และจุด
- QA_REPORT ต้องมี `postTempo: 1.0` ทุกไฟล์ (ไม่เร่ง)

## C. เสียงที่ยังเป็นเสียงสร้างด้วยโค้ด / ยังเงียบ (4 ไฟล์)
| key | ยาว | เสียง | ในเกม |
|---|---|---|---|
| `sfx_a28_wheel_tick` | ~0.15 วิ (สร้าง 0.5 แล้วตัดเงียบท้าย) | หมุดไม้แตะวงล้อ ติ๊ก ใส ๆ (ใช้ซ้ำถี่ ต้องสั้นคม) | วงล้อรางวัลในด่าน: ทุกช่องที่ผ่าน (แทน `wheel_clack` เสียงจากโค้ด) |
| `sfx_a28_wheel_roll` | ~2.4 วิ | วงล้อไม้หมุนแล้วช้าลง ติ๊ก ๆ ห่างขึ้นจนหยุด | กด STOP แล้ววงล้อค่อย ๆ ช้าลง (แทน `wheel_roll`) |
| `sfx_a28_wheel_win` | ~1.5 วิ | ได้รางวัล: กระดิ่ง + ประกายขึ้น + ป๊อปหวาน | วงล้อหยุดที่รางวัล (แทน `wheel_win`) |
| `sfx_a28_escort_strike` | ~0.5 วิ | เงาดำฟันเบา ๆ: ฉึบมืด + ฮึ่มต่ำ (เตือน ไม่น่ากลัว) | ภารกิจ Escort: อยู่ห่าง wisp เกินระยะแล้วโดนเงาฟันทุก 0.5 วิ (ตอนนี้เงียบ) · โค้ดเล่นถี่สุดทุก 1 วิ |

**รวม 19 ไฟล์** (A 5 · B 10 · C 4)

## โน้ตสำหรับ AI ที่ผูกเสียง
- แพ็ก: SFX 64k โมโน → `assets/audio/sfx/a28/` · เสียงพูด 48k โมโน **เขียนทับไฟล์คีย์เดิม** (ใช้ `scripts/pack-audio-a24-a26-a27.py` เป็นแบบ) และอัปเดต duration ใน `A07_CATALOG` override · `ASSET_AUDIO` เป็น literal `'assets/…'`
- A → stage-lazy คู่กับ `sfx_a25_sup_*` ใน `ensureStageAudio` (src/22) เฉพาะเมื่อมีตัวช่วย · `supportAssist()` (src/27): เริ่มโค้ง = jump_in · ลงพื้น = land · `supportCutin()` = cutin · เริ่มร่าย (`SUPPORT_CAST_MS`) = cast · เริ่มโค้งออก = jump_out · เสียงเบา (.3–.4) ไม่ทับเสียงพูด `vo_a25_sup_<id>`
- C → `Sfx.wheelTick/wheelRoll/wheelWin` (src/02) เปลี่ยนคีย์เป็น `sfx_a28_wheel_*` (เก็บไฟล์เดิมเป็น fallback แล้วค่อยลบ) · `escortShadowStrike()` (src/24) เล่น `sfx_a28_escort_strike` gap 1 วิ · stage-lazy
- B → ไม่ต้องแก้โค้ดฉาก (ฉากรอเสียงจบเองแล้ว v8.3.61) · `vo_story_s00_1` ย้ายจากไฟล์ A07 เดิมมาเป็นไฟล์ใหม่
- เพิ่มเทสตรวจ key ตรง MANIFEST + sha
- ขนาดแอป: เหลือที่ว่าง ~1.2 MB · ชุดนี้ประมาณ 0.5 MB (take สำรองไม่ใส่ในแอป)

## ส่งมอบ
- 1 ธ.ค. 2026 · ส่งครบ 19 เสียง (57 เทก) ที่ assets/incoming/audio_a28/ · ไฟล์ขาด: ไม่มี
- เสียง Ruby 10 บทใช้ Eleven v4 และเสียงเดิมของ A07 · ความเร็วต้นฉบับ 1.0×
