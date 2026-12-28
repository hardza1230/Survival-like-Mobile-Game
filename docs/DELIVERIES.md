<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.246 — The Dream Gate
Owner (28 ธ.ค.): build the Hornet Queen sample of the new endgame, ship it without GM, remove GM mode, and make the route layout random like PoE maps.
- **Dream Gate** (Lobby ENDGAME button, Chapter page Endgame card, after the story): dream → Dream Level 1–3 → dream cards → Enter the Dream. Numbers in `src/12-dream.js`, methods in `src/29-game-dream.js`.
- **Run:** three zones walked upward, sleeping packs, guarded gate, one side room per zone, darkness behind, then the round boss arena. Rule Starving: HP −1%/s, nectar heals 3%.
- **Random layout:** `dreamLayout` rolls the bends, the side room (side and height) and the pack spots for every zone; bad rolls are thrown away. 600 seeds tested.
- **Eight dream cards** that already had code: Elite Parade, Bodyguard, Splitting Jelly, Restless Floor, Sugar Rush, Empty Pantry, Volatile, Glutton Boss.
- **Rewards:** first win per level 20/40/70 Thread, 8/12/18% Heirloom of the boss, 2 gear, Sugar, Hero EXP.
- **GM mode removed** from the game and settings; `gmRetire` restores a save stuck in the GM test save. QA bots use `scripts/qa-bot-cheat.cjs`.
- Art order 131: three new dreams (21 files). Test: `tests/dream-gate-83246.test.cjs`.

# Previous delivery: v8.3.245 — The Queen Gets Tired
- **เจ้าของ 28 ธ.ค. · Hornet Queen (C2-3) ตัวเดียวก่อน:** ท่ามาเป็นชุด 3 ท่า (`QUEEN_SETS`) ไม่ซ้ำชุดเดิมติดกัน → เข้ามาใกล้แล้วเหนื่อย 2 วิ รับดาเมจ +25% · ย่อก่อนพุ่ง เงาตาม หยุดภาพ 60 ms · ดาเมจ/HP/คูลดาวน์แต่ละท่าเท่าเดิม
- **อาร์ตใบ 128:** ภาพยืน 12 ชุดใน Lobby และ Wardrobe (`stand128`, menu-lazy) · หมวก/แว่น/แก้มใส่กับชุดอื่นได้ · Sakura Festival ไม่มีช่องหมวก
- **อาร์ตใบ 129:** มอนเฉพาะด่าน C3-1–C3-4 24 ชีต (`late_monsters129`, stage-lazy) · วงชนและค่าสู้เท่าเดิม · ขาด 15 ไฟล์
- **ขนาดแอป 188.7 MB:** บีบชีตมอน Chapter 2 28 ไฟล์ (q50) ลด 1.7 MB
- **เทส:** `tests/queen-combo-83245.test.cjs` · ดูในเบราว์เซอร์
