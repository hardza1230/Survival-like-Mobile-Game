# A40 — การ์ดโลภ · สัญญาต้องสาป · มอนพิเศษใหม่ · ใบสั่งเสียง

สถานะ: 🟢 ผูกแล้ว v8.3.170 (ElevenLabs · รอ QA มือถือ) · เขียน 15 ธ.ค. 2026 (เกม v8.3.162) · ตอนนี้การ์ดโลภ/สัญญาต้องสาป **เงียบทั้งหมด** · Fog Wraith และ Golden Thief มีเสียงตอนโผล่/โดนจับ (A32) แต่ไม่มีเสียงตาย/หนี
เครื่องมือ (ElevenLabs หรือไฟล์ที่เจ้าของส่งมาเอง ตามกฎ 15 ธ.ค.):
- **SFX:** `eleven_text_to_sound_v2` · 3 take ต่อคีย์ (prompt_influence 0.45/0.6/0.75)
- **เสียง Ruby:** `eleven_v4` · เสียง Ruby เดิม `GVG9R2Ywg9D3iQVsW8Z6` · ห้ามเร่งความเร็ว
- ใช้ **กติการ่วม** ใน `A00_README.md` (SFX −16 LUFS ±2 · สร้าง ≥ 0.5 วิ ห้ามตัดหางเสียง · ห้าม "Rounded top end")

ส่งที่ `assets/incoming/audio_a40/` (`originals/`, `takes/`, `PROMPTS.json`, `MANIFEST.json`, `QA_REPORT.json`)
คู่กับใบสั่งอาร์ต `docs/art_orders/114_SPECIAL_MONSTERS.md` และ `115_GREED_OATH.md` · โค้ดระบบอยู่ใน v8.3.161

## ระบบในเกม (อ้างอิง)
- **การ์ดโลภ 🍯** (ตั้งแต่ C1-2): การ์ดเลเวลอัปใบขวาสุดมีโอกาส 25% เป็นการ์ดโลภ ทำให้ด่านยากขึ้นแลกรางวัลมากขึ้น · สูงสุด 3 ใบต่อด่าน
- **สัญญาต้องสาป ☠️** (หลังผ่าน C2-5): ด่านละครั้ง ตอนเลเวล 15 หรือล้ม Miniboss ตัวแรก เด้งหน้าเลือก 2 สัญญา + ปฏิเสธ · พลังแรงแต่มีคำสาปทั้งด่าน
- **Fog Wraith** (ภารกิจ Clear the Fog) · **Golden Thief** (อีเวนต์โจรทอง วิ่งหนี 20 วิ) · **Shadow Twin** (เงาที่บอสเรียก)

## A. SFX (10 × 3 take)
| key | ยาว | เสียง | เล่นตอน |
|---|---|---|---|
| `sfx_a40_greed_offer` | 0.8 วิ | เหรียญน้ำตาลกลิ้งบนจาน + เสียงท้องหิวฮึ่มต่ำ ๆ เบา ๆ (ยั่วยวน ไม่น่ากลัว) | การ์ดโลภโผล่ในหน้าเลเวลอัป |
| `sfx_a40_greed_take` | 1.3 วิ | น้ำผึ้งข้นเทลงโถ "อึก" + เหรียญทองไหลกราว + บูมต่ำนุ่ม (รู้สึก "เสี่ยงแต่คุ้ม") | เลือกการ์ดโลภ |
| `sfx_a40_greed_payout` | 2.0 วิ | แจ็กพอต: ระฆังน้ำตาลไล่ขึ้น 3 โน้ต + เหรียญทะลักเป็นสาย + ประกาย | ล้มบอสในด่านที่มีการ์ดโลภ (เล่นทับเสียงล้มบอสเดิมเบา ๆ) |
| `sfx_a40_oath_appear` | 2.0 วิ | คอรัสเสียงฮัมต่ำลึกลับ (ไม่มีคำ) ค่อย ๆ ดังขึ้น + ระฆังแก้วสั่น · มืดแต่ยังเข้าธีมขนม | หน้าเลือกสัญญาเด้งขึ้น |
| `sfx_a40_oath_swear` | 1.6 วิ | ตราประทับคำสาป: กระซิบลมหายใจสั้น → "ตึ้ม" ทุ้มหนัก + วงแก้วม่วงสั่นก้อง | เลือกสัญญา |
| `sfx_a40_oath_refuse` | 0.8 วิ | ม้วนกระดาษพับ + ระฆังเล็กใส 1 โน้ต (ปลอดภัย โล่งใจ) | กดปฏิเสธ |
| `sfx_a40_wraith_die` | 0.9 วิ | ผีหมอกสลาย: ถอนหายใจโปร่ง ๆ "ฟู่ว" + เกล็ดน้ำตาลวาวกริ๊ง ๆ จางหาย | Fog Wraith ตาย |
| `sfx_a40_thief_escape` | 1.0 วิ | หัวเราะคิกสั้น ๆ แบบตัวการ์ตูน (ไม่มีคำ) + "ป๊อฟ" ควัน + เหรียญเดียวกลิ้ง | Golden Thief หนีหาย |
| `sfx_a40_twin_rise` | 1.2 วิ | หมึกเหลวพุ่งจากพื้น "บลุบ" ยืดตัว + ฮัมต่ำ | Shadow Twin เกิด (เล่นครั้งเดียวต่อกลุ่ม ไม่ใช่ทุกตัว) |
| `sfx_a40_twin_die` | 0.9 วิ | หมึกละลายเป็นแอ่ง "ฉ่า" เบา ๆ + ระเหย | Shadow Twin ตาย |

## B. เสียง Ruby (2 · eleven_v4 · ครั้งแรกที่เจอเท่านั้น)
| key (A07_CATALOG) | ประโยค (อังกฤษ) | เล่นตอน |
|---|---|---|
| `ruby_greed_first` | "Ooh, a Greed card! Tougher foes… but way better loot. Your call, Seedbearer!" | เห็นการ์ดโลภครั้งแรกในเซฟ |
| `ruby_oath_first` | "A Cursed Oath… huge power, but it bites back all stage. Choose carefully — or just say no!" | หน้าสัญญาต้องสาปครั้งแรกในเซฟ |
น้ำเสียง Ruby ปกติ (ขี้เล่น กระตือรือร้น) · ห้ามเร่ง · ความยาวตามธรรมชาติ

**รวม 12 คีย์** (SFX 10 × 3 take + เสียงพูด 2)

## โน้ตฝั่งโค้ด (สำหรับ AI ที่ผูกงาน)
- แพ็ก SFX 64k โมโน · เสียงพูด 32k โมโน 24 kHz (มาตรฐาน §3) → `assets/audio/a40/` · ลงทะเบียน `ASSET_AUDIO`
- จุดผูก: `greedSlot` (offer · เล่นเมื่อการ์ดถูกแทนจริง) · `greedTake` · ล้มบอสเมื่อ `_greed?.n>0` · `oathCheck` (appear) · `oathTake` (swear) · ปุ่ม `oath_skip` (refuse) · `fogWraith` ตาย · `tickThief` หนีหาย · `bossTwistShadows` (rise ครั้งเดียว) และ Twin ตาย
- เสียง Ruby ผ่าน `rubyTip`/ครั้งแรกในเซฟ (เก็บธงใน Save) · ไม่มีไฟล์ = เงียบเหมือนเดิม
- เทส `tests/a40-audio.test.cjs` (คีย์ · ไฟล์ · จุดผูก)

## ส่งมอบ
- 19 ธ.ค. 2026 · สร้างด้วย ElevenLabs (`scripts/generate-audio-a40.py`) · ต้นฉบับ 30 take SFX + Ruby 2 อยู่ `assets/incoming/audio_a40/originals/` (`PROMPTS.json`)
- แพ็ก `scripts/pack-audio-a40.py` (เลือก take ที่ใกล้ −16 LUFS สุด · เปลี่ยนได้ด้วย `key=take`) → `assets/audio/sfx/a40/sfx_a40_<k>.mp3` 64k โมโน · Ruby → `assets/audio/acting/vo_ruby_react_{greed_first,oath_first}.mp3` 32k โมโน 24 kHz · รวม 12 ไฟล์ 161 KB
- เบากว่าเป้าเพราะชนเพดาน peak: greed_take −19.2 · oath_refuse −19.3 · twin_die −20.8 LUFS
- Ruby ตรวจด้วย STT: greed 0.92 (STT ได้ยิน "Seedbearer" เป็น "seed bearer") · oath 1.0
- ผูก: `Sfx.a40(name)` · Ruby ผ่าน `rubyFirstVo(ev)` (ธง `Save.data.rubySeen['vo_'+ev]` ครั้งเดียวต่อเซฟ) · Twin ตายผ่าน `sigOnKill` · payout ใน sugar ตอนล้มบอส
