<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.277 — Hunger Crack Runs Free

- เจ้าของ: รอยแยกไม่กลืนกับด่าน · ต้องลามเองไม่ต้องยืนใกล้ · อยู่ในห้อง · ไปจนจบแม้เวฟจบแล้ว
- `src/23`: ลามเอง (`HC_CRAWL` เดิม 60–72 px/วิ · ตัด `HC_FOLLOW`) · เส้นทางอยู่ในห้องที่เกิด (`hungerCrackRoom` ห่างขอบ 90 px) · `crackLive`/`crackTail` เดินต่อตอนเดินไปห้องถัดไปและตอนรอมินิบอส/บอส
- `src/24`: ไม่มีเวลาหมด 115 วิ สำหรับรอยแยก · เวฟแบบภารกิจหลักไม่จบจนกว่ารอยแยกจบ · `src/29-game-story-map` `smapWait`: มินิบอส/บอสรอจนปิดรอยแยก · `src/25`: มอนรอยแยกไม่ถูกลบตอนจบเวฟ
- `drawHungerCrack`: ร่องดินแตกปากหยัก ใช้สีพื้นของด่าน (`SMAP_LOOK`) แสงม่วงเหลือเฉพาะก้นร่อง มีเศษหินและรอยร้าวแขนง
- ข้อความและเสียง Ruby: ตัดคลิปเดิมเหลือครึ่งหลัง "It races to the next hole!" / "Clear the holes!" (`vo_ruby_*_capture2.mp3`)
- เทสต์: `tests/hunger-crack.test.cjs`

# Previous delivery: v8.3.276 — Tidier Upgrade Page
Owner (29 ธ.ค.): the Upgrade page text was getting cluttered; picked "redo 4 tabs". Prices, stats and rules are unchanged.
- **Shared parts (src/21):** `upgHead` (title + ? button), `helpBtn`, `pageHelp` (popup, tap anywhere to close), `upgSlot` (gear slot as a picture, 3×2), `jewelBall` (code-drawn Gumdrop, `JEWEL_COL`).
- **Gumdrops:** slots show the slot picture and its Gumdrop; only owned Gumdrops are listed (`jewelOwned`, 9 per page); rules and all 10 kinds are in the ? popup.
- **Enchant / Heart Seed:** only owned marks and gems are listed; "Empty" labels and repeated hints removed; rules in ?.
- **Equipment:** short mod text (`MOD_SHORT`, `modShort`), full sentences, color key and level cap in ?; the cost sits on its own line inside the Upgrade and Salvage buttons; the upgrade preview is one 12px line and hides on short screens where it would cover the mods.
- **Weave:** unchanged. **Art:** Gumdrops have no painted art yet.
- **Tests:** new `tests/upgrade-tidy-83276.test.cjs`; `equipment-redesign` and `gear-simple-8333` updated for the new button text.
