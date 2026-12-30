<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.279 — Battle Outfits Are Back

- เจ้าของ: เปลี่ยนชุดหลักทุกตัวเป็น Battle Outfit · Everyday เป็นชุดรอง · เปลี่ยนให้ทุกคนครั้งเดียว
- `src/08` `SKINS`: `def` ย้ายจาก Everyday ไป Battle Outfit ครบ 6 ตัว (ฟรีทั้งคู่) · `Cos.data` ล้างตัวเลือก Everyday ในเซฟเดิมครั้งเดียว (`cos.main279`) · ชุดพิเศษที่ใส่อยู่และชุดที่บันทึกไว้ไม่เปลี่ยน
- `src/22`: ปุ่มของชุดหลักที่ใส่อยู่ขึ้น "Wearing · Main outfit"
- ลายและสีเสื้อ/กางเกงเห็นเฉพาะตอนใส่ Everyday เหมือนเดิม
- เทสต์: `tests/plain-outfit-83204`, `tests/plain-outfit-83206`

# Previous delivery: v8.3.278 — Heroes Fight Together

- เจ้าของ: ตัวรองยังไม่เด่น (เลือก A+B) · วงล้อของน้อย · Escort สั้น · บอสง่ายเพราะเลเวลสูง (ไม่แตะมอนในด่าน) · Titan Crush ให้ลื่นและกระแทกมากขึ้น
- **A ลูกเล่นตัวรอง** (`src/29-game-support-tricks.js` · `SUPPORT_TRICK` วิที่ 3 ครั้งเดียวต่อการเรียก): Strawberry Mark +20% ดาเมจ 6 วิ · Deep Chill แช่แข็ง 1.5 วิ (รัศมี 210 · บอสช้า 50%) · Come at Me ดึงมอน 4 วิ (รัศมี 280 · ไม่ดึงบอส/มอนแดง) · Spark Link สายฟ้าระหว่างฮีโร่ 6 วิ (40% DPS ทุก .5 วิ) · Juice Toss 3 แก้ว แก้วละ 5% HP อยู่ 8 วิ · Rune Circle 6 วิ สกิลเร็วขึ้น 25% (รัศมี 115)
- **B Duo Unique** (`supportDuo` · `SUPPORT_DUO=1.5`): ใช้ Unique ตอนตัวรองอยู่ → ปล่อย Unique พร้อมกัน ของตัวรอง +50% แถบคู่ แล้วกลับ
- **วงล้อ** (`WHEEL_SLOTS=12`, `WHEEL_X`, `wheelExtras`): บอส 5 → 12 อย่าง · มินิบอสเพิ่ม 5 อย่าง · ของที่ยังไม่ปลดล็อกหรือถุงชิ้นส่วนเต็มไม่ขึ้น · ไม่มี Lollipop
- **Escort** (`WISP_LAN` n 4, hold 8): 4 ตะเกียง ต้องฆ่า 10 และเฝ้าครบ 8 วิต่อดวง · วงแหวนบอกเวลา
- **เลือดบอส** (`BOSS_HP_LV_KNEE=16`, `BOSS_HP_LV_LATE=.06`): เลเวลที่เกิน 16 เพิ่ม 6% ต่อเลเวล (เดิม 2%) · Lv24 ×1.78 · Lv32 ×2.26 · มอน/Elite และดาเมจบอสเท่าเดิม
- **Titan Crush** (`titanHop`, `titanLand`, `TITAN_HOP=26`): ลอยโค้งจริง เงาเล็กลง ลงพื้นตรงจังหวะดาเมจ ตัวยุบ ฝุ่น จอสั่น · ดาเมจเท่าเดิม
- เทสต์: `tests/support-tricks-83278.test.cjs`
