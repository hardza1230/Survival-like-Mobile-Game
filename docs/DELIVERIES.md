<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.243 — Root Hollow
- **เจ้าของ 28 ธ.ค. · แผนที่ใหม่:** ชั้นดินแบบเค้กสีตามรส อุโมงค์โค้ง 2–3 ห้องต่อชั้น (เดิมกว้างสุด 25 ช่อง) เต็มจอ เลื่อนขึ้นลงอย่างเดียว · วาดลง canvas ก้อนเดียว (`atlasBand`) · เซฟเดิมเก็บชั้นสูงสุดและเปิดทางถึงชั้นนั้น (`delveMapV2`)
- **ชื่อใหม่ทั้งเกม:** เลิกใช้ชื่อจาก Path of Exile ตาราง `docs/NAMES.md` · Ruby พูดใหม่ 6 ประโยค (A44)
- **ย้ายที่:** Root Hollow ไปหน้า Event ช่อง ENDGAME ปิดไว้ (`ENDGAME_SLOT_ON=false`) · ปุ่มฝึก Cinder Maw ไปหน้า Hunger’s Mouth
- **Ruby สอนครั้งเดียว · บอสใน Root Hollow พูดแล้ว**
- **เทส:** `tests/root-hollow-map-83243.test.cjs`, `tests/names-83243.test.cjs` · ดูภาพในเบราว์เซอร์

# Previous delivery: v8.3.242 — Doors & Mirror Shards
- **เจ้าของ 27 ธ.ค. · Delve เฟส 2B:** ประตูทุกบานมีข้อแลกเปลี่ยน (Frenzy · Twin · Glass) แทน Streak/Risk · โบนัสของดี ห้อง 2 +15% ห้อง 3 +30% · กดออกกลางห้อง = เสียครึ่งถุงเหมือนตาย · สัปดาห์ Deep Delve ถุงโต +30% ต่อประตู และตายครั้งแรกของวันไม่เสียถุง (`DELVE_DEALS`, `delveDealSet`, `delveQuitCost`)
- **หน้าเลือกประตูใหม่:** การ์ดใหญ่ มีภาพถ้ำของห้อง แถบแดง = ข้อเสีย แถบเขียว = ของที่ได้ (`delveDoorDraw`)
- **Flavourless · เศษกระจกแบบ Delirium:** เหยียบแล้วกระจกแตก (ไม่ทำดาเมจใคร) 0.4 วิต่อมามอน 4 + Fog Wraith 1 โผล่ล้อม · เริ่ม 4 จุด +1 ทุก 6 วิ ไม่เกิน 6 · Wraith ที่มาเองช้าลง 6 → 12 วิ · ใช้ทั้ง Story และ Delve (`FOG_SHARD`, `fogShard*`)
- **เทส:** `tests/fog-weather-8393.test.cjs`, `tests/delve-dive-83240.test.cjs` · ดูภาพในเบราว์เซอร์
