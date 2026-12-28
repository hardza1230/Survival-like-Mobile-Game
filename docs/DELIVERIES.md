<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.242 — Doors & Mirror Shards
- **เจ้าของ 27 ธ.ค. · Delve เฟส 2B:** ประตูทุกบานมีข้อแลกเปลี่ยน (Frenzy · Twin · Glass) แทน Streak/Risk · โบนัสของดี ห้อง 2 +15% ห้อง 3 +30% · กดออกกลางห้อง = เสียครึ่งถุงเหมือนตาย · สัปดาห์ Deep Delve ถุงโต +30% ต่อประตู และตายครั้งแรกของวันไม่เสียถุง (`DELVE_DEALS`, `delveDealSet`, `delveQuitCost`)
- **หน้าเลือกประตูใหม่:** การ์ดใหญ่ มีภาพถ้ำของห้อง แถบแดง = ข้อเสีย แถบเขียว = ของที่ได้ (`delveDoorDraw`)
- **Flavourless · เศษกระจกแบบ Delirium:** เหยียบแล้วกระจกแตก (ไม่ทำดาเมจใคร) 0.4 วิต่อมามอน 4 + Fog Wraith 1 โผล่ล้อม · เริ่ม 4 จุด +1 ทุก 6 วิ ไม่เกิน 6 · Wraith ที่มาเองช้าลง 6 → 12 วิ · ใช้ทั้ง Story และ Delve (`FOG_SHARD`, `fogShard*`)
- **เทส:** `tests/fog-weather-8393.test.cjs`, `tests/delve-dive-83240.test.cjs` · ดูภาพในเบราว์เซอร์

# Previous delivery: v8.3.241 — World Without Colour
- **เจ้าของ 27 ธ.ค. · Flavourless:** หมอกขาวบังจอมองไม่เห็น → ทั้งโลกเป็นภาพขาวดำ เหลือสีที่ฮีโร่ ของแต่งตัว วงเตือนอันตราย กระสุนศัตรู และ HUD (`grayInstall`, `graySet`, `fogGray*`) · กติกาและรางวัลเดิม
- **เบาเครื่อง:** ใส่ในเชเดอร์ปกติ ไม่มีภาพเต็มจอเพิ่ม (หมอกเดิมวาดภาพใหม่ราว 15 ครั้ง/วิ)
- **หลอด Hunger ทับเลือดบอส:** หลอดจองแถวของตัวเอง แผงบอสต่อข้างล่าง · คำใบ้ท่าบอสเลื่อนลงมาไม่โดนหลอดบัง
- **เทส:** `tests/fog-gray-83241.test.cjs`, `tests/fog-weather-8393.test.cjs` · ดูภาพในเบราว์เซอร์ทั้งโหมดเดสก์ท็อปและจำลอง Android
