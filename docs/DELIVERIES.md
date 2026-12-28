<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.244 — Pick Your Playstyle
- **เจ้าของ 28 ธ.ค. · Playstyle เพิ่ม 18 ใบ รวม 24:** ตัวเลขตามตารางที่อนุมัติ (`PS_NUM`) · โค้ด `ps2Tick`, `ps2Kill`, `ps2Dash` · ของในสนามล้างด้วย `psClear`
- **ไม่เลือกก็ได้:** แถบ No Playstyle ใต้การ์ด 3 ใบ → ได้การ์ดธรรมดาของเลเวลนั้นแทน (`psSkip`)
- **Relic สูงสุด 2 ชิ้นต่อด่าน (เดิม 5):** `RELIC_CAP=2` รวม Modifier/Trade-off
- **ไอคอน:** อีโมจิชั่วคราว รออาร์ตใบ 130 · Cocoa ใช้ Sugar Crash แยกค่า (เลือด 1.5% · Dash เร็วขึ้น 1.5 เท่า)
- **เทส:** `tests/playstyle-83244.test.cjs`, `tests/playstyle-83198.test.cjs` · ดูภาพในเบราว์เซอร์

# Previous delivery: v8.3.243 — Root Hollow
- **เจ้าของ 28 ธ.ค. · แผนที่ใหม่:** ชั้นดินแบบเค้กสีตามรส อุโมงค์โค้ง 2–3 ห้องต่อชั้น (เดิมกว้างสุด 25 ช่อง) เต็มจอ เลื่อนขึ้นลงอย่างเดียว · วาดลง canvas ก้อนเดียว (`atlasBand`) · เซฟเดิมเก็บชั้นสูงสุดและเปิดทางถึงชั้นนั้น (`delveMapV2`)
- **ชื่อใหม่ทั้งเกม:** เลิกใช้ชื่อจาก Path of Exile ตาราง `docs/NAMES.md` · Ruby พูดใหม่ 6 ประโยค (A44)
- **ย้ายที่:** Root Hollow ไปหน้า Event ช่อง ENDGAME ปิดไว้ (`ENDGAME_SLOT_ON=false`) · ปุ่มฝึก Cinder Maw ไปหน้า Hunger’s Mouth
- **Ruby สอนครั้งเดียว · บอสใน Root Hollow พูดแล้ว**
- **เทส:** `tests/root-hollow-map-83243.test.cjs`, `tests/names-83243.test.cjs` · ดูภาพในเบราว์เซอร์
