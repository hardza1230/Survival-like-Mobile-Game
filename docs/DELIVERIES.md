<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.240 — Three-Room Dives
- **เจ้าของ 27 ธ.ค. · Delve เฟส 2A:** ดำ 1 ครั้ง = 3 ห้อง · ห้อง 1–2 จบที่ภารกิจ + มินิบอส แล้วเลือกประตูหรือกลับบ้าน · ห้อง 3 บอสใหญ่ ของบอส ×2 · ชั้น Guardian/Boss Floor = ห้องสุดท้าย (`DELVE_DIVE`, `delveDoors*`, `delveNextRoom`)
- **ถุงรางวัล:** ไปต่อ = Sugar ในถุง +15% และฟื้น 25% · ตาย = เสียครึ่ง Sugar (เกียร์และชั้นไม่หาย · Revive ได้คืน) · แอปปิด = กลับบ้าน ได้ถุงตอนเปิดเกม (`Save.data.delveBag`)
- **ปรับห้อง:** อย่างน้อย 75 วิทุกห้อง · มินิบอสมาก่อนเสมอ · Frozen Pantry 3 ช่วง
- **การ์ดสถานการณ์:** กองและเรทเดียวกับ Story แต้มอัปการ์ดมีผล การ์ดพิเศษ 4 ใบออกได้ · ห้อง 2–3 โชว์บนประตู · การ์ดเปิดห้องใช้ภาพใบ 117 แล้ว (เดิมขึ้นอีโมจิ)
- **บั๊กที่เจอระหว่างทำ:** Sugar ที่เก็บหลัง Revive ด้วยโฆษณาไม่เคยถูกฝากเมื่อจบด่าน (ทุกโหมด) → ฝากแล้ว · มอน Horde Rush ไม่แตกตัวจากม็อด Splitting Jelly
- **เทส:** `tests/delve-dive-83240.test.cjs`, `tests/delve-rooms-83237.test.cjs` · บอทเบราว์เซอร์ดำครบ 3 ห้อง 2 รอบ กลับบ้าน และปิดแอปกลางทาง

# Previous delivery: v8.3.239 — Jelly Split Fix
- **บั๊ก (สถิติเจ้าของ 27 ธ.ค.):** ห้องชั้น 7 รส Sweet + ม็อด Splitting Jelly มอนแตกตัวไม่จบ ฆ่าได้ 13,661 ตัว FPS ต่ำสุด 9 และ Sugar ล้น → ลูกของทั้งสองระบบแตกต่อไม่ได้แล้ว มอน 1 ตัวมีลูกได้ไม่เกิน 4 ตัว (`_splitKid`, `_dvSplitting`)
- **สถิติ Delve:** ชั้นที่บันทึกเคยเป็นของห้องก่อนหน้า → ใช้ห้องที่เล่นจริง และเก็บ `room` = ชนิด รส ภารกิจ ม็อด
- **เทส:** `tests/delve-rooms-83237.test.cjs`, `tests/play-stats.test.cjs`
