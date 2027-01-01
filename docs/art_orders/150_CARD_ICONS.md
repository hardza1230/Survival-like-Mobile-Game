# 150 — ไอคอนการ์ดเลเวลอัป 16 ใบ · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) · เขียน 1 ม.ค. 2027 (เกม v8.3.296) · ความสำคัญ: สูง · เดิมเกมใช้ภาพเดิมหรือรูปทรงจากโค้ดไปก่อน
ส่งไฟล์ที่ `assets/incoming/cards150/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้: `150_PROMPT.txt`

## ภาพอ้างอิง (ต้องเปิดดูก่อนวาด)
- assets/art/card_icons/ — ไอคอนเดิม ต้องดูเป็นชุดเดียวกัน

## ระบบในเกม (อ้างอิง)
หน้าเลือกการ์ดตอนเลเวลอัป การ์ดพวกนี้ใช้ภาพซ้ำกับใบอื่นใน Build เดียวกัน ผู้เล่นเลือกจากภาพไม่ได้ · ภาพอยู่ในช่องกลม

## ไฟล์ที่ต้องการ
| ไฟล์ | ขนาด | ภาพ | แสดงจริง |
|---|---|---|---|
| `cards150_icons.png` | 1024×1024 · 16 ช่อง × 256 (4×4) | ไอคอนการ์ดตามตารางด้านล่าง | 78 px ในช่องกลม |

**รวม 1 ไฟล์**

### ลำดับ 16 ช่อง
| ช่อง | คีย์หลังตัด | การ์ด | ภาพ |
|---|---|---|---|
| 1 | `ic_mut_cocoa_napalm` | Napalm | แอ่งไฟลุกค้างบนพื้น |
| 2 | `ic_mut_cocoa_ricochet` | Cocoa Ricochet | ลูกไฟเด้งหักมุมสองครั้ง |
| 3 | `ic_mut_cocoa_bloodpact` | Blood Pact | หัวใจเบอร์รีถูกหมัดช็อกโกแลตกำ |
| 4 | `ic_mut_cocoa_quakestun` | Stunning Quake | หมัดทุบพื้นแตก มีเกล็ดน้ำแข็งพุ่ง |
| 5 | `ic_mut_cocoa_afterimage` | Afterimage | เงาหมีซ้อนสามชั้นกำลังต่อย |
| 6 | `ic_mut_cocoa_chainleap` | Chain Leap | รอยกระโดดโค้งสองครั้งลงกระแทกสองจุด |
| 7 | `ic_path_p_ironblood` | Iron Blood | หยดเบอร์รีแดงหุ้มเกราะเหล็ก |
| 8 | `ic_path_p_secondwind` | Blood Mend | หัวใจชมพูเย็บแผล มีลมพัดรอบ |
| 9 | `ic_path_p_fastrage` | Quick Fury | เตาไฟกับเข็มวัดพุ่งสุด |
| 10 | `ic_path_rime` | Rime Mark | เป้าเล็งทำจากน้ำแข็ง |
| 11 | `ic_path_p_froststack` | Frost Stack | เกล็ดหิมะซ้อนกันสามชั้น |
| 12 | `ic_path_p_chainshatter` | Chain Shatter | ผลึกน้ำแข็งแตกต่อกันเป็นลูกโซ่ |
| 13 | `ic_path_p_heavydraw` | Heavy Draw | ทวนน้ำแข็งใหญ่ชาร์จเต็ม แสงรวมที่ปลาย |
| 14 | `ic_path_p_impaler` | Deep Impale | ทวนน้ำแข็งปักทะลุโล่ |
| 15 | `ic_path_s_seek` | Seeking Hearts | เมล็ดรูปหัวใจเลี้ยวโค้งหาเป้า |
| 16 | `ic_card_ecdmg` | Critical Force | ดาวระเบิดใหญ่แตกกลางค้อน |

## ข้อห้าม
- ไม่มีกรอบ วงกลม หรือพื้นหลัง · ไม่มีตัวละครเต็มตัว
- ไม่มีเงาพื้น (โค้ดวาดเอง) ไม่มีกรอบ ไม่มีลายน้ำ

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth`, `frameHeight`, `frameCount`, `columns`, `loop`, `anchor`, `background` (`transparent` / `opaque`) · แผ่นที่มีหลายช่องใส่ `cells` เป็นชื่อช่องตามลำดับ · จำนวนเฟรมในตารางห้ามน้อยกว่านี้

## โน้ตฝั่งโค้ด
- ตัดเป็นไฟล์เดี่ยวตามคีย์ในตาราง → `assets/art/card_icons/` 128 px · `cardArtKey` src/25, `BASIC_PATHS` src/07, `CARD_ICON_KEYS` src/05
- ไม่มีภาพ = ของเดิมยังทำงาน · ไม่โหลดตอนบูต

## ส่งมอบ
ส่งต้นฉบับ PNG32 จำนวน 1 ไฟล์ พร้อม MANIFEST.json, PROMPTS.json และ QA_REPORT.json ที่ `assets/incoming/cards150/` บนสาขา `asset-delivery/art147-157`
