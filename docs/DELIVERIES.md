<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.294 — Your Garden Is a Town

- **Mochi Garden เป็นเมืองฟาร์ม (เจ้าของ 1 ม.ค. · แบบ Hay Day):** ปลูก → ทำขนม → ขาย แทนการส่งฮีโร่ 1/4/8 ชม. · `src/29-game-town.js`
- **ตัวเลขที่เจ้าของเลือก:** ข้าว 5 นาที · เบอร์รี่ 30 นาที · ถั่วแดง 2 ชม. · ขนม 2–15 นาที · โมจิทำเองล้วนสูงสุด 2 ด่านต่อ 12 ชม. ลงมือด้วย 3 ด่าน (ลูกค้า 24 คน คนละ 1/8 ด่าน)
- **ปลดล็อกทีละด่าน:** C1-5 ย่านไร่ · C2-1 ถั่วแดง · C2-2 บ่อน้ำ (โตเร็วขึ้น 25%) · C2-3 โรงน้ำชา · คนที่ผ่านด่านมาแล้วได้ทีละอย่าง คั่นด้วยลูกค้า 2 คน
- **ของเดิม:** คืน Sugar ของแคมป์และ Bloom เต็ม · ทริปที่ค้างจ่ายให้ทันที · โปสการ์ดและโมจิใช้ต่อ
- **ค่าที่ AI ตั้งเอง (จูนได้ใน `TOWN_*`):** ราคาแปลง 7–12 = 300/500/800/1,200/1,800/2,500 · คลังอย่างละ 20 · ครัว 4 ชิ้น · ค่า 1 ด่าน = Sugar เฉลี่ยที่เคยได้จริง (600–2,500) · ของแถมลูกค้า 40% (ครีม 12 · EXP 12 · Gear 6 · โปสการ์ด 5 · Thread 5)
- ภาพดิน พืช ขนม อาคารวาดจากโค้ดไปก่อน · ใบสั่งอาร์ต 141

# Previous delivery: v8.3.293 — A Card for Every Monster

- Owner, Dec 31: every monster has a card. The owner approved the full table (`docs/CARDS_WARDROBE_PLAN.md`, part D). Live Dec 31. Way back: `cfa8725f` (v8.3.292).
- 124 cards (`MCARDS`): 94 monsters, 15 minibosses, 15 bosses. Monster cards share 20 effects (`MCARD_TX`): the 15 of v8.3.292 plus crit chance +3%, +6% to Elites / minibosses / bosses, max HP +5%, pickup range +12%, hearts +10%. Minibosses have 15 effects of their own.
- Limit is now per effect: two monster cards with the same effect add up, even from two different monsters. Miniboss and boss cards go in once each.
- A monster drops its own card (1 in 6,000, found by its field name, `cardOf`). Minibosses drop 1%, not in Dream, Rift or Pinnacle runs. Foes without a card (mission guests) give a random monster card of the stage. Four monsters that no wave sends out share the kill of a look-alike, half and half (`MCARD_TWIN`).
- Fix: the five Chapter 3 monster cards of v8.3.292 were named after an old monster set that the stages no longer send out. They are now real monsters of those stages. Saved cards keep their id and effect.
- Page: Ch 1 / 2 / 3 tabs and 10 cards per page, names on two lines, name and stage under the effect. The pick-a-card window has the same tabs.
- Portraits: one sheet with 124 cells from art already in the game (568 KB, loaded when the page opens). Art order 140 rewritten: 15 files, 124 pictures.
- Tests: `monster-cards-83292` covers all 124 cards.
