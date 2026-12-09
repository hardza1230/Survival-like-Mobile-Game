# A37 — Hunger Rift · ใบสั่งเสียง

สถานะ: ✅ ผูกแล้ว v8.3.133 (สร้างผ่าน ElevenLabs API 9 ธ.ค.) · รอฟังบนมือถือ · เจ้าของสั่ง 9 ธ.ค. 2026 ("สั่ง audio ผ่าน elevenlabs v4")
เครื่องมือ (ElevenLabs เท่านั้น):
- **เสียง Ruby:** `eleven_v4` (TTS รุ่น v4 ตามที่เจ้าของขอ) · เสียง Ruby เดิม `GVG9R2Ywg9D3iQVsW8Z6`
- **SFX:** `eleven_text_to_sound_v2` (v4 เป็นโมเดลเสียงพูด ใช้ทำ SFX ไม่ได้) · 3 take ต่อคีย์ (prompt_influence 0.45/0.6/0.75)
- **เพลง:** `music_v1` · 1 เพลงวน
- ใช้ **กติการ่วม** ใน `A00_README.md` (−16 LUFS · 3 take · ไม่ตัดหางเสียง)

ส่งที่ `assets/incoming/audio_a37/` (`originals/`, `takes/`, `PROMPTS.json`, `MANIFEST.json`, `QA_REPORT.json`)
คู่กับใบสั่งอาร์ต `docs/art_orders/111_HUNGER_RIFT.md` · โค้ดระบบอยู่ใน v8.3.132

## ระบบในเกม (อ้างอิง)
- ผู้เล่นเก็บเศษสีจากภารกิจ Hunger (สีตามบท: C1 🟡 · C2 🔴 · C3 🔵 · Delve 🟢) · ครบ 100 = หิน Rift 1 ก้อน
- หน้า Event → 🖐️ Hunger Rift → เลือกสี → ด่านยาว 3 ชั้น (8–10 นาที) · แต่ละสีมีกับดักของตัวเอง
  - 🟡 Honey: แอ่งน้ำผึ้งทำให้ช้า · 🔴 Chili: ลาวาปะทุ · 🔵 Frost: หินน้ำแข็งตกจากเพดาน · 🟢 Rot: รากโผล่จับเท้า
- จบ 3 ชั้น → บอสยูนีคของสี → ล้มได้รางวัลก้อนใหญ่ (Sugar ×2, 💠 ×3, กล่องเกียร์ 1)
- ตอนนี้ด่าน Rift ยังใช้เพลงด่านปกติ และกับดัก/ประตู/บอส/รางวัลยังเงียบ

## A. เพลง (1)
| key | ยาว | เพลง |
|---|---|---|
| `bgm_hr_rift` | ~90 วิ วนต่อเนื่อง | เพลงในรอยแยกความหิว: เข้มขึ้นกว่าเพลงด่านปกติ แต่ยังน่ารัก · 112 BPM · กลองต่ำหนัก ๆ เป็นจังหวะเหมือนท้องร้อง, เบสซินธ์นุ่ม, ไวโอลินพิซซิกาโต, กล่องดนตรีเพี้ยนเล็กน้อย, คอรัส "อู้" ไม่มีคำ · ใช้ร่วมทั้ง 4 สี (บอสใช้เพลงบอสเดิม) |

## B. SFX (9 × 3 take)
| key | ยาว | เสียง | เล่นตอน |
|---|---|---|---|
| `sfx_a37_gate_open` | 1.6 วิ | รอยแยกฉีกเปิด: ลมดูดเข้า ฮึ่มท้องหิวต่ำ ๆ เศษขนมหมุนวน | เริ่มด่าน Rift (ใช้หินแล้ว) |
| `sfx_a37_layer_up` | 1.2 วิ | ลงชั้นลึกขึ้น: บูมนุ่ม + ประกายน้ำตาลไต่ขึ้น + ฮึ่มใต้ | ขึ้นชั้น 2 และ 3 |
| `sfx_a37_honey_pool` | 0.7 วิ | ก้อนน้ำผึ้งเหนียวตกพื้น: แผละ ยืด หนืด **เบา** (เล่นถี่) | 🟡 แอ่งน้ำผึ้งเกิด |
| `sfx_a37_lava_burst` | 0.8 วิ | ฟองลาวาพริกแตก: ปุด → ฟู่ไฟนุ่ม + ประกายเปรี๊ยะ (ไม่ใช่ระเบิดจริง) | 🔴 ลาวาปะทุ |
| `sfx_a37_ice_shard` | 0.6 วิ | หินน้ำแข็งน้ำตาลตกแตก: หวีดสั้น → แก้วน้ำแข็งแตกกรุ๊งกริ๊ง | 🔵 หินตกถึงพื้น |
| `sfx_a37_root_grab` | 0.8 วิ | รากโผล่รัดเท้า: ดินฉีก กร๊อบไม้ ดึงรัดแน่น | 🟢 โดนรากจับ |
| `sfx_a37_boss_rise` | 2.2 วิ | บอสยักษ์โผล่จากรอยแยก: พื้นสั่นต่ำ คำรามที่ทำจากลม+ท้องร้อง (ไม่ใช่สัตว์จริง) | บอส Rift โผล่ |
| `sfx_a37_rift_clear` | 1.8 วิ | รอยแยกยุบปิด แล้วรางวัลพุ่ง: ดูดเข้า → ระฆังน้ำตาลไล่ระดับ + เหรียญ/อัญมณีกระจาย | ล้มบอส Rift (จ่ายรางวัล) |
| `sfx_a37_stone_form` | 1.0 วิ | เศษสีรวมเป็นหิน: ประกายคริสตัลรวมตัว → "กริ๊ก" แน่น ๆ น่าพอใจ | เศษครบ 100 กลายเป็นหิน |

## C. เสียง Ruby (5 · eleven_v4)
| key (A07_CATALOG) | ประโยค | เล่นตอน |
|---|---|---|
| `vo_ruby_react_hr_open_1` | "A Hunger Rift! Three layers down, and something huge waits at the bottom." | เริ่มด่าน Rift |
| `vo_ruby_react_hr_layer_1` | "We’re going deeper. The Rift is getting hungrier!" | ขึ้นชั้นใหม่ |
| `vo_ruby_react_hr_boss_1` | "That’s the Rift’s heart! Knock it out!" | บอส Rift โผล่ |
| `vo_ruby_react_hr_clear_1` | "The Rift is closed! Look at all that loot!" | ล้มบอส Rift |
| `vo_ruby_react_hr_stone_1` | "A full Rift Stone! Open a Hunger Rift from the Events screen." | เศษครบเป็นหินในด่านปกติ |

**รวม 15 ไฟล์ (เพลง 1 + SFX 9 + เสียงพูด 5)**

## ข้อห้าม
- ห้ามเสียงปืน/ระเบิดจริง/เลเซอร์/เสียงโลหะ · SFX ห้ามมีคำพูด · ห้ามเลียนแบบเกมหรือเพลงที่มีอยู่จริง
- เพลงห้ามมีเนื้อร้อง · ห้ามมีอินโทรค่อย ๆ ขึ้น หรือตอนจบ (ต้องวนได้)
- `honey_pool`, `lava_burst`, `ice_shard` เล่นทุก 4–7 วิ → ต้องเบาและฟังซ้ำไม่รำคาญ
- เสียงบอสต้องน่าเกรงขามแบบการ์ตูน ไม่น่ากลัวแบบสยองขวัญ

## โน้ตฝั่งโค้ด
- แพ็ก: SFX 64k โมโน → `assets/audio/sfx/a37/` · เพลง 80k → `assets/audio/bgm/hr_a37/` · Ruby 32k โมโน 24 kHz → `assets/audio/acting/`
- โหลด: SFX โหลดเบื้องหลังหลังบูตแบบ SFX อื่น · เพลง `bgm_` โหลดตอนใช้ (`_lateTrack`) · เสียง Ruby ผ่าน `A07_CATALOG` (โหลดตอนพูด)
- จุดเล่น (src/23 + src/24):
  - `gateSetupRun` → gate_open + เพลง `bgm_hr_rift` + Ruby hr_open
  - `gateTick` → layer_up + Ruby hr_layer ตอนขึ้นชั้น · honey_pool / lava_burst / ice_shard ตอนกับดักเกิดหรือลง (ลูกแรกของชุดเท่านั้น) · root_grab ตอนโดนจับ
  - `gateBossSetup` → boss_rise + Ruby hr_boss · `gatePayout` → rift_clear + Ruby hr_clear
  - `hmSplinters` → stone_form + Ruby hr_stone ตอนเศษครบเป็นหิน
  - `missionMusicEnd` ใน Rift → กลับไปเพลง Rift ไม่ใช่เพลงด่าน
- ไฟล์ยังไม่โหลด = เงียบเหมือนเดิม (ห้ามใช้เสียงสร้างด้วยโค้ดแทน)

## ส่งมอบ
- 9 ธ.ค. 2026 · Claude สร้างผ่าน ElevenLabs API (`scripts/generate-audio-a37.py`) · แพ็ก `scripts/pack-audio-a37.py` (ตัดหัว · ปรับระดับ · fade · ต่อเพลงวน ไม่สร้างเสียงด้วยโค้ด)
- **เพลง** `bgm_hr_rift`: 112 BPM · ตัดเป็น 32 ห้อง = 68.6 วิ · crossfade 1 ห้องตรงจุดวน · −18.7 LUFS (เท่าเพลงภารกิจ A17) · 80k · 671 KB
- **SFX** 9 × 3 take (−16 LUFS · true peak ≤ −1 dBTP · 64k โมโน) · take ที่เลือกไว้ (Claude เลือกจากความดังใกล้เป้า · เจ้าของเปลี่ยนได้): gate_open T1 · layer_up T3 · honey_pool T1 · lava_burst T1 · ice_shard T3 · root_grab T3 · boss_rise T2 · rift_clear T1 · stone_form T2
  - ทุก take อยู่ที่ `assets/incoming/audio_a37/takes/` · เปลี่ยน take: `python3 scripts/pack-audio-a37.py honey_pool=2 …`
- **Ruby** 5 ประโยค `eleven_v4` · ตรวจ STT (scribe_v1) ครบทุกคำ · −21.5 LUFS เท่า `vo_ruby_story_05` · 32k โมโน 24 kHz
- รวมไฟล์ในแอป ≈ 838 KB · เทส `tests/hunger-rift-audio-83133.test.cjs`
