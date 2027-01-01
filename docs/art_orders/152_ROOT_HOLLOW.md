# 152 — Root Hollow: ห้องพิเศษ · The Ravenous One · ดวงตา · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) · เขียน 1 ม.ค. 2027 (เกม v8.3.296) · ความสำคัญ: กลาง · เดิมเกมใช้ภาพเดิมหรือรูปทรงจากโค้ดไปก่อน
ส่งไฟล์ที่ `assets/incoming/hollow152/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้: `152_PROMPT.txt`

## ภาพอ้างอิง (ต้องเปิดดูก่อนวาด)
- assets/art/delve/delve_node_vault.webp, delve_node_elite.webp — มุมกล้องและขนาดของห้อง
- assets/art/cinestory102/cf_s17_p1_eye_closed.webp, cf_s17_p1_eye_open.webp — ดวงตาเดิม
- assets/art/late_monsters129/ — แนวมอนด่านหลัง

## ระบบในเกม (อ้างอิง)
แผนที่และหน้าเลือกประตูของ Root Hollow มีห้อง 4 แบบที่ยังเป็นอีโมจิ · The Ravenous One คือมอนพิเศษที่มาเมื่อมาตรความหิวเต็ม · ดวงตาคือภาพเปิดเรื่อง Root Hollow ที่ขอบมีคราบและแตก

## ไฟล์ที่ต้องการ
| ไฟล์ | ขนาด | ภาพ | แสดงจริง |
|---|---|---|---|
| `delve_node_glaze.png` | 192×192 · ภาพเดียว | Glaze Vein: สายแร่ไอซิ่งฟ้าผลึกโผล่จากหิน | 40 px |
| `delve_node_gauntlet.png` | 192×192 · ภาพเดียว | Boss Gauntlet: ลานประลองเล็ก มีไม้คลึงแป้งไขว้กับส้อมใหญ่ | 40 px |
| `delve_node_delirium.png` | 192×192 · ภาพเดียว | Deep Fog: ปากถ้ำมีหมอกม่วงขาวไหลออก มีโคมดวงเดียว | 40 px |
| `delve_node_goldvault.png` | 192×192 · ภาพเดียว | Golden Vault: ประตูห้องนิรภัยทองแง้ม มีเหรียญน้ำตาลล้น | 40 px |
| `ravenous_one.png` | 1024×1280 · 20 เฟรม × 256 (4×5) | ปากกลวงใหญ่เดินได้ ลำตัวรากแห้ง ควันม่วงหม่น ร่องแตกม่วง · เฟรม 1–8 เดินวน · 9–16 โจมตี (งับ) · 17–20 ตาย | 62 px |
| `cf_s17_p1_eye_closed.png` | 1066×658 · ภาพเดียว | ดวงตารากม่วงยักษ์หลับ วาดใหม่ตามแบบเดิม ขอบสะอาด | เต็มความกว้างจอ 390 px |
| `cf_s17_p1_eye_open.png` | 1066×658 · ภาพเดียว | ดวงตาเดียวกันเปิดอยู่ วางซ้อนกับภาพหลับได้พอดี | เต็มความกว้างจอ 390 px |

**รวม 7 ไฟล์**

## ข้อห้าม
- มอนห้ามมีมงกุฎ เขา หรือกะโหลก · ดวงตาสองภาพต้องซ้อนกันตรงทุกพิกเซลที่ขอบ
- ไม่มีเงาพื้น (โค้ดวาดเอง) ไม่มีกรอบ ไม่มีลายน้ำ

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth`, `frameHeight`, `frameCount`, `columns`, `loop`, `anchor`, `background` (`transparent` / `opaque`) · แผ่นที่มีหลายช่องใส่ `cells` เป็นชื่อช่องตามลำดับ · จำนวนเฟรมในตารางห้ามน้อยกว่านี้

## โน้ตฝั่งโค้ด
- ห้อง: ลงทะเบียนข้าง `delve_node_vault` (src/03), `loadRootMapArt` src/21 · `delveDoorDraw` src/23 เปลี่ยนจากอีโมจิเป็นภาพ
- `ravenous_one`: `hungerHerald` src/23 ผ่าน `specialFoeArt`
- ดวงตา: คีย์เดิม ทับไฟล์เดิม
- ไม่มีภาพ = ของเดิมยังทำงาน · ไม่โหลดตอนบูต

## ส่งมอบ
ส่งต้นฉบับ PNG32 จำนวน 7 ไฟล์ พร้อม MANIFEST.json, PROMPTS.json และ QA_REPORT.json ที่ `assets/incoming/hollow152/` บนสาขา `asset-delivery/art147-157`
