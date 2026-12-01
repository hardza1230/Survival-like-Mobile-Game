# A27 — ฉากเปิด cinematic · เลือกฮีโร่แรก · Mochi Garden · ปลดล็อกตัวช่วย · ใบสั่งเสียง

สถานะ: 🟡 ส่วน A–C ผูกแล้ว v8.3.59 (เสียงพากย์เลือกฮีโร่ v4 แพ็กแทนแล้ว v8.3.60) · **ส่วน D (3 ไฟล์) ยังไม่ส่ง**
เครื่องมือ: **ElevenLabs เท่านั้น** (Sound Effects + เสียงพากย์ที่บันทึกไว้แล้ว) · ห้ามเสียงสร้างด้วยโค้ด · ห้ามสร้างเสียงพากย์ใหม่
ส่งที่ `assets/incoming/audio_a27/` พร้อม `MANIFEST.json` (`key`, `file`, `bytes`, `sha256`, `duration` ms, `text` + `role` เฉพาะเสียงพูด), `PROMPTS.json`, `QA_REPORT.json`, `AUDITION.html`
คู่กับ: `A24_STORY_DRAFT4_REVOICE.md` (เสียงเล่าเรื่องของฉากเปิด สั่งแยก)

## รูปแบบไฟล์
- MP3 mono 44.1 kHz 128 kbps · true peak ≤ −1 dBTP · เงียบต้นไฟล์ ≤ 40 ms (SFX) / ≤ 60 ms (เสียงพูด)
- โทน: ขนมหวานน่ารัก เวทมนตร์อบอุ่น · ฉากเปิดลึกลับนุ่ม ๆ ไม่น่ากลัว
- เสียงพูดใช้ **Ruby เสียงเดิม A07** (`assets/incoming/audio_voice_acting/VOICES.json` key `ruby`) · ข้อความต้องตรงตัวอักษร ใช้ `’`

## A. ฉากเปิด cinematic s00 (9 ไฟล์)
ในเกม: ภาพเต็มจอ 11 ช่อง ค่อย ๆ ปรากฏเป็นชั้น + กล้องซูม · บางช่องให้ผู้เล่น **กดค้าง** (วงชาร์จวิ่งรอบวงกลม) หรือ **ปัดขึ้น** · ตอนนี้เสียงเปลี่ยนภาพ (`pow_whoosh`) ไม่มีไฟล์ = เงียบ และกดค้าง/ปัดยืมเสียง `story_title`
| key | ยาว | เสียง |
|---|---|---|
| `sfx_a27_cine_whoosh_1` · `_2` | 0.5–0.8 วิ | เปลี่ยนช่องภาพ: ลมผ่านนุ่ม ๆ + ประกายเล็ก (2 แบบสลับ) |
| `sfx_a27_cine_reveal` | ≤ 1.2 วิ | ชั้นภาพค่อย ๆ ปรากฏ/กล้องซูมเข้า: เสียงเวทลอยขึ้นเบา ๆ |
| `sfx_a27_cine_hold_loop` | 2.0 วิ **วนได้ไร้รอยต่อ** | ระหว่างกดค้าง: พลังสะสมหึ่ง ๆ ค่อย ๆ สูงขึ้น (โค้ดปรับ rate ตามความคืบหน้า) |
| `sfx_a27_cine_hold_done` | ≤ 1.0 วิ | กดค้างครบ: แสงแตกออก กริ๊งใส |
| `sfx_a27_cine_swipe` | ≤ 0.6 วิ | ปัดขึ้นสำเร็จ: วู้บพุ่งขึ้น + ประกาย |
| `sfx_a27_cine_seed_wake` | ≤ 2.0 วิ | เมล็ด Heart Seed ตื่น: หัวใจเต้น 2 ครั้ง + แสงอุ่นบาน |
| `sfx_a27_cine_sprouts` | ≤ 1.5 วิ | เมล็ดแตกเป็นต้นอ่อนแสงบินกระจาย: กระดิ่งเล็ก ๆ หลายเสียงไล่กัน |
| `sfx_a27_cine_end` | ≤ 2.5 วิ | จบฉากเปิด: คอร์ดสั้นอบอุ่น (ไม่ใช่เพลง) ส่งต่อไปหน้าเลือกฮีโร่ |

## B. เลือกฮีโร่แรก (Seedbearer แรก) (9 ไฟล์)
ในเกม: เลือกการ์ดฮีโร่ 1 ใน 6 → กดเริ่ม → เงาย้อนแสงเรืองสีของฮีโร่ + ชื่อ แล้วเข้าโหมดสอน · ตอนนี้ยืม `story_title` และ Ruby ไม่ได้พูด
| key | ยาว | เสียง / บท |
|---|---|---|
| `sfx_a27_pick_card` | ≤ 0.3 วิ | แตะการ์ดฮีโร่: ป๊อปนุ่ม + ประกาย |
| `sfx_a27_pick_confirm` | ≤ 0.8 วิ | กดเริ่ม: ต้นอ่อนแสงพุ่งเข้าหาฮีโร่ |
| `sfx_a27_pick_reveal` | ≤ 2.0 วิ | เงาฮีโร่เรืองขึ้น: แสงบาน + คำสาปแตก (กริ๊งแก้วแตกนุ่ม ๆ) |
| `vo_a27_pick_momo` | ≤ 2.5 วิ | Ruby: “Strawberry! The sprout chose you!” |
| `vo_a27_pick_mint` | ≤ 2.5 วิ | Ruby: “Mint! The sprout chose you!” |
| `vo_a27_pick_cocoa` | ≤ 2.5 วิ | Ruby: “Cocoa! The sprout chose you!” |
| `vo_a27_pick_taro` | ≤ 2.5 วิ | Ruby: “Taro! The sprout chose you!” |
| `vo_a27_pick_yuzu` | ≤ 2.5 วิ | Ruby: “Yuzu! The sprout chose you!” |
| `vo_a27_pick_sesame` | ≤ 2.5 วิ | Ruby: “Sesame! The sprout chose you!” |

> Momo แสดงชื่อในเกมว่า "Strawberry" · บทจึงใช้ Strawberry

## C. Mochi Garden (6 ไฟล์)
ในเกม: ส่งผู้ช่วยออกทริปเก็บของ (มีเวลานับถอยหลัง) · ทริปจบแล้วกดรับของ · อัปเลเวลผู้ช่วย · เลือกรางวัลแรงก์ · ตอนนี้ใช้แค่เสียงปุ่มทั่วไป
| key | ยาว | เสียง |
|---|---|---|
| `sfx_a27_garden_send` | ≤ 0.8 วิ | ส่งผู้ช่วยออกทริป: ฝีเท้าโมจิตุ๊บ ๆ วิ่งออก + ใบไม้ไหว |
| `sfx_a27_garden_ready` | ≤ 0.8 วิ | ทริปกลับมาแล้ว (มีของให้รับ): กระดิ่งสวนสองโน้ต |
| `sfx_a27_garden_collect` | ≤ 1.0 วิ | กดรับของ: ตะกร้าเทผลไม้/ขนมกรุบกริบ + ประกาย |
| `sfx_a27_garden_levelup` | ≤ 1.0 วิ | อัปเลเวลผู้ช่วย: ต้นไม้โตเด้ง + ระฆังสูงขึ้น |
| `sfx_a27_garden_plant` | ≤ 0.6 วิ | แตะแปลง/ช่องว่าง: ดินนุ่ม ๆ ปุ |
| `sfx_a27_garden_ambient` | 20 วิ **วนได้** · −26 LUFS | สวนสงบ: นกเล็ก ลมใบไม้ ลำธารไกล ๆ (เล่นเบามากตอนอยู่หน้า Garden) |

## D. ปลดล็อกตัวช่วย (Support) (3 ไฟล์)
ในเกม: ชนะ C1-2 ครั้งแรก = เลือกตัวช่วยได้ที่หน้า Heroes · ตอนนี้ไม่มีอะไรบอก
| key | ยาว | เสียง / บท |
|---|---|---|
| `sfx_a27_support_unlock` | ≤ 1.5 วิ | ปลดล็อก: ประตูเวทเปิด + มือแตะกัน (high five ใส ๆ) |
| `vo_a27_support_unlock` | ≤ 5 วิ | Ruby: “Great news, Keeper! Seedbearers can fight together now. Pick a Support hero in Heroes!” |
| `vo_a27_support_first` | ≤ 3 วิ | Ruby (ตัวช่วยโผล่ครั้งแรก): “Look, a friend came to help!” |

**รวม 27 ไฟล์** (A 9 · B 9 · C 6 · D 3)

## โน้ตสำหรับ AI ที่ผูกเสียง
- แพ็ก: SFX 64k โมโน · เสียงพูด 48k โมโน · ambient 64k · `ASSET_AUDIO` เป็น literal `'assets/…'` → `assets/audio/sfx/a27/` · A/B โหลดตอนเปิดฉากเปิด/หน้าเลือกฮีโร่ · C โหลดตอนเข้าหน้า Garden · D โหลดกับด่าน C1-2/ด่านถัดไป · ห้าม boot
- A → `cineNext()` (src/23): `orderCue('pow_whoosh')` → whoosh สลับ 2 แบบ · ชั้นภาพ/ซูม → reveal · `cineAct()/cineAskAct()` กดค้าง = hold_loop (ปรับ rate 0.9→1.3 ตามวงชาร์จ, หยุดเมื่อปล่อย) + hold_done · ปัด = swipe · ช่อง seed glow = seed_wake · ช่องต้นอ่อน = sprouts · `cineEnd()` = end
- B → `heroPickIntro()` แตะการ์ด = pick_card · ปุ่มเริ่ม = pick_confirm · `heroPickReveal()` แทน `story_title` ด้วย pick_reveal แล้วตามด้วย `vo_a27_pick_<id>` (ไม่ทับ VoiceActing)
- C → `buildGarden()` และปุ่มส่ง/รับ/อัปเลเวล (src/22) · ambient เล่นตอนเข้า หยุดตอนออก
- D → ตอนชนะ C1-2 ครั้งแรก (`Save.supportOpen()` เปลี่ยนเป็น true) เล่น unlock + vo_unlock · `supportAssist()` ครั้งแรกของเซฟเล่น vo_support_first (ตั้ง flag ใน Save)
- เพิ่มเทสตรวจ key ในเกมตรง MANIFEST

## ส่งมอบ
- วันที่ 30 พ.ย. 2026 · ส่งส่วน A–C รวม 24 ไฟล์ที่ assets/incoming/audio_a27/ พร้อม MANIFEST, PROMPTS, QA_REPORT และ AUDITION
- ส่วน D รอคำสั่งแยก

### ส่งมอบส่วน D
- 1 ธ.ค. 2026 · ส่งครบ 3 เสียง (9 เทก) ที่ assets/incoming/audio_a27/support/ · ไฟล์ขาด: ไม่มี
- เฉพาะส่วน D · ใช้ MANIFEST แยกสำหรับผูก 3 คีย์นี้ · A–C ใช้ MANIFEST ที่โฟลเดอร์แม่
