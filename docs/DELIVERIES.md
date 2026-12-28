<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.245 — The Queen Gets Tired
- **เจ้าของ 28 ธ.ค. · Hornet Queen (C2-3) ตัวเดียวก่อน:** ท่ามาเป็นชุด 3 ท่า (`QUEEN_SETS`) ไม่ซ้ำชุดเดิมติดกัน → เข้ามาใกล้แล้วเหนื่อย 2 วิ รับดาเมจ +25% · ย่อก่อนพุ่ง เงาตาม หยุดภาพ 60 ms · ดาเมจ/HP/คูลดาวน์แต่ละท่าเท่าเดิม
- **อาร์ตใบ 128:** ภาพยืน 12 ชุดใน Lobby และ Wardrobe (`stand128`, menu-lazy) · หมวก/แว่น/แก้มใส่กับชุดอื่นได้ · Sakura Festival ไม่มีช่องหมวก
- **อาร์ตใบ 129:** มอนเฉพาะด่าน C3-1–C3-4 24 ชีต (`late_monsters129`, stage-lazy) · วงชนและค่าสู้เท่าเดิม · ขาด 15 ไฟล์
- **ขนาดแอป 188.7 MB:** บีบชีตมอน Chapter 2 28 ไฟล์ (q50) ลด 1.7 MB
- **เทส:** `tests/queen-combo-83245.test.cjs` · ดูในเบราว์เซอร์

# Previous delivery: v8.3.244 — Pick Your Playstyle
- **เจ้าของ 28 ธ.ค. · Playstyle เพิ่ม 18 ใบ รวม 24:** ตัวเลขตามตารางที่อนุมัติ (`PS_NUM`) · โค้ด `ps2Tick`, `ps2Kill`, `ps2Dash` · ของในสนามล้างด้วย `psClear`
- **ไม่เลือกก็ได้:** แถบ No Playstyle ใต้การ์ด 3 ใบ → ได้การ์ดธรรมดาของเลเวลนั้นแทน (`psSkip`)
- **Relic สูงสุด 2 ชิ้นต่อด่าน (เดิม 5):** `RELIC_CAP=2` รวม Modifier/Trade-off
- **ไอคอน:** อีโมจิชั่วคราว รออาร์ตใบ 130 · Cocoa ใช้ Sugar Crash แยกค่า (เลือด 1.5% · Dash เร็วขึ้น 1.5 เท่า)
- **เทส:** `tests/playstyle-83244.test.cjs`, `tests/playstyle-83198.test.cjs` · ดูภาพในเบราว์เซอร์
