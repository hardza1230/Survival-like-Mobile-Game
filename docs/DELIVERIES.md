<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.280 — Three New Nightmares

เจ้าของเลือก: เปิดครบ 3 ฝัน (Dream Level 3 / 5 / 8) · วัตถุดิบบอส 3 ชิ้น = Item Level +5 · เพดานเท่าของที่บอสดรอปใน Dream Level สูงสุดที่ชนะ · ได้ 1/2/3 ชิ้นตามระดับ · บอสใหม่ให้เลือกเองจาก 5 แบบ · กติกาแรงระดับกลาง

- **ฝันใหม่ (ใบ 131):** The Endless Banquet / The Lullaby Garden / The Hollow Crown · พื้น ขอบ ของแต่งเฉพาะที่ (`DREAM_LOOK`) · ยังไม่ปลด = เงาบอส + "Opens at Dream Level N"
- **กติกา:** Served Hot (จานทุก 25 วิ · กินก่อน ฮีล 15% + ดาเมจ +25% 10 วิ · มอนกินหลัง 8 วิ = Elite) · Hush (คลื่นทุก 12 วิ ช้า 35% 3 วิ · Dash ทะลุ เร็ว +40% 3 วิ) · Leftovers (EXP ค้าง 8 วิ บอส HP +1% ต่อเม็ด สูงสุด 30%)
- **บอส 3 ตัว (`src/29-game-dream-bosses.js`):** ท่าละ 3 แบบ · ครบ 3 ท่าแล้วเหนื่อย 2 วิ · Phase 2 ที่เลือด 50% (AI เลือกค่าท่า)
- **วัตถุดิบบอส (ใบ 134):** เก็บใน `Save.data.dream.mats` · ชิปบนการ์ดไอเทมหน้า Equipment → Forge · ชิ้นที่ยังไม่เลือกค้างใน `dream.pick` หน้า Dream Gate ถามใหม่
- อาร์ต 27 ไฟล์ 1.7 MB โหลดเฉพาะตอนเข้าฝันนั้น/ใช้วัตถุดิบ (`scripts/pack-art131-134.py`)

# Previous delivery: v8.3.279 — Battle Outfits Are Back

- เจ้าของ: เปลี่ยนชุดหลักทุกตัวเป็น Battle Outfit · Everyday เป็นชุดรอง · เปลี่ยนให้ทุกคนครั้งเดียว
- `src/08` `SKINS`: `def` ย้ายจาก Everyday ไป Battle Outfit ครบ 6 ตัว (ฟรีทั้งคู่) · `Cos.data` ล้างตัวเลือก Everyday ในเซฟเดิมครั้งเดียว (`cos.main279`) · ชุดพิเศษที่ใส่อยู่และชุดที่บันทึกไว้ไม่เปลี่ยน
- `src/22`: ปุ่มของชุดหลักที่ใส่อยู่ขึ้น "Wearing · Main outfit"
- ลายและสีเสื้อ/กางเกงเห็นเฉพาะตอนใส่ Everyday เหมือนเดิม
- เทสต์: `tests/plain-outfit-83204`, `tests/plain-outfit-83206`
