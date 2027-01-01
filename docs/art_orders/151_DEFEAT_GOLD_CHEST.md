# 151 — หน้าแพ้ · Golden Mochi · Sugar Chest · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) · ภาพหน้าแพ้รอเจ้าของเลือกตำแหน่ง · เขียน 1 ม.ค. 2027 (เกม v8.3.296) · ความสำคัญ: สูง · เดิมเกมใช้ภาพเดิมหรือรูปทรงจากโค้ดไปก่อน
ส่งไฟล์ที่ `assets/incoming/misc151/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้: `151_PROMPT.txt`

## ภาพอ้างอิง (ต้องเปิดดูก่อนวาด)
- assets/art/hero_roster/ — หน้าตาฮีโร่ 6 ตัว ต้องตรงแบบ (Strawberry = ไฟล์ momo)
- assets/art/chest/chest_silver.webp และ chest_silver_open.webp — ท่าและขนาดหีบ
- assets/art/special114/ — Golden Thief (ห้ามซ้ำ)

## ระบบในเกม (อ้างอิง)
**หน้าแพ้:** เขียนว่า Your mochi melted! แต่ไม่มีภาพฮีโร่ · **Golden Mochi:** ตัวพิเศษที่ล้มแล้วได้ 1 เลเวล ตอนนี้เป็นมอนธรรมดาย้อมทอง · **Sugar Chest:** หีบเงินย้อมชมพู

## ไฟล์ที่ต้องการ
| ไฟล์ | ขนาด | ภาพ | แสดงจริง |
|---|---|---|---|
| `defeat_heroes.png` | 1536×1024 · 6 ช่อง × 512 (3×2) | ฮีโร่นั่งละลายในแอ่งรสตัวเอง หน้ามึนและงอน น่ารัก: 1 Strawberry · 2 Mint · 3 Cocoa · 4 Taro · 5 Yuzu · 6 Sesame | 120–150 px |
| `gold_mochi.png` | 1024×1024 · 16 เฟรม × 256 (4×4) · เฟรม 1–8 วน · 9–16 เล่นครั้งเดียว | ก้อนโมจิทองวาวมีขาเล็ก หน้าตื่น วิ่งเด้งไปทางขวา · แตกเป็นเหรียญน้ำตาลแล้วจาง | 50 px |
| `chest_sugar.png` | 256×256 · ภาพเดียว | หีบแก้วลูกอมชมพู ไอซิ่งขาวหยด ตัวล็อกรูปลูกกวาด ปิดอยู่ | 100 px |
| `chest_sugar_open.png` | 1536×256 · 6 เฟรม × 256 (6×1) · เล่นครั้งเดียว | หีบใบเดียวกัน: 1–2 สั่น · 3–6 ฝาเปิดจนสุด มีแสงชมพู | 230 px |

**รวม 4 ไฟล์**

## ข้อห้าม
- ฮีโร่ห้ามร้องไห้หนักหรือดูเจ็บ · ไม่มีเลือด
- ไม่มีเงาพื้น (โค้ดวาดเอง) ไม่มีกรอบ ไม่มีลายน้ำ

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth`, `frameHeight`, `frameCount`, `columns`, `loop`, `anchor`, `background` (`transparent` / `opaque`) · แผ่นที่มีหลายช่องใส่ `cells` เป็นชื่อช่องตามลำดับ · จำนวนเฟรมในตารางห้ามน้อยกว่านี้

## โน้ตฝั่งโค้ด
- `defeat_heroes`: `buildOver` src/29-game-bosses-vfx-update และ `dreamDrawResult` · ต้องขยับเลย์เอาต์หน้าแพ้ **ให้เจ้าของดูตำแหน่งก่อน**
- `gold_mochi`: `tickGoldMochi` src/21 ผ่าน `specialFoeArt`, เอา `GOLD_TINT` ออก
- `chest_sugar*`: `buildChestShop`, `openGachaReveal` src/22, เอา `SUGAR_CHEST_TINT` ออก
- ไม่มีภาพ = ของเดิมยังทำงาน · ไม่โหลดตอนบูต

## ส่งมอบ
ส่งต้นฉบับ PNG32 จำนวน 4 ไฟล์ พร้อม MANIFEST.json, PROMPTS.json และ QA_REPORT.json ที่ `assets/incoming/misc151/` บนสาขา `asset-delivery/art147-157`
