<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.239 — Jelly Split Fix
- **บั๊ก (สถิติเจ้าของ 27 ธ.ค.):** ห้องชั้น 7 รส Sweet + ม็อด Splitting Jelly มอนแตกตัวไม่จบ ฆ่าได้ 13,661 ตัว FPS ต่ำสุด 9 และ Sugar ล้น → ลูกของทั้งสองระบบแตกต่อไม่ได้แล้ว มอน 1 ตัวมีลูกได้ไม่เกิน 4 ตัว (`_splitKid`, `_dvSplitting`)
- **สถิติ Delve:** ชั้นที่บันทึกเคยเป็นของห้องก่อนหน้า → ใช้ห้องที่เล่นจริง และเก็บ `room` = ชนิด รส ภารกิจ ม็อด
- **เทส:** `tests/delve-rooms-83237.test.cjs`, `tests/play-stats.test.cjs`

# Previous delivery: v8.3.238 — Dress Up Any Outfit (part 1)
- **เจ้าของ 27 ธ.ค.:** Outfit ใส่ของแต่งไม่ได้ และท่าโปสเตอร์ขัดกับชุด Everyday → เลือกแบบ: ภาพยืนใหม่ 12 ภาพ · เปิดหมวก/แว่น/แก้มให้ทุก Outfit · ชุดที่มีของบนหัวปิดช่องหมวก · คอ/เสื้อ/กางเกงเป็นของ Everyday
- **ใช้ได้ทันที:** Wardrobe บอก "Everyday only" ตอนลองของที่ Outfit ซ่อน และมีปุ่ม Use Everyday / Wear + Everyday สลับชุดในแตะเดียว (`Cos.wearHidden`, `wardEveryday`)
- **เตรียมไว้ (เปิดเองเมื่ออาร์ตใบ 128 เข้า):** `COS_ANCHOR_OUT` จุดยึดหัว 116 ชีต (Battle 58 + ชุดพิเศษ 58) · `Cos.wearOk` / `Cos.outfitArt` · `SKINS.no` = snow, chef, star, moon ปิดหมวก · summer ปิดหมวกและแว่น
- **ใบสั่งอาร์ต 128:** `docs/art_orders/128_OUTFIT_STANDING.md` + `128_PROMPT.txt` · 12 ภาพ
- **เทส:** `tests/wear-83223.test.cjs` · ลองในเบราว์เซอร์: หมวก/แว่นขึ้นในด่านกับ Battle Outfit และ Sakura (จำลองว่ามีอาร์ตแล้ว)
