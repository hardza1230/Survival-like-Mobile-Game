<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.281 — Playtest Round 1 Fixes

- Source: owner's PLAYTEST-round1.md, each item checked against the code first.
- Chests: result stored in `Save.data.pendingChest` with the payment (`loginChest` for the login calendar); `chestPendingClaim` (src/22) gives it on the next menu if the app closed before the reveal.
- Cloud: no push while the cloud copy is being read or after a failed read (retry 30 s); a lost local save takes the cloud copy; Reset while offline is remembered per account (`mochi_reset_uid`); pending push cancelled on adopt/resolve.
- Revive (ad): `Stats.resume` continues the same run, so a win counts for daily quests, hero wins and stats; the Delve bag is stored again.
- Quit stage paid hero EXP twice (0.4 + 0.5 per kill) → only the 0.4 shown on the summary.
- Chapter 3: rest wave follows the miniboss (`chapterRestWave`), wave 3 is 60 s like the others (was 45 s).
- A boss queued behind a card waits for any other popup; cards and summary are laid out again after a resize; rotating the phone mid-stage opens Pause; loading tip timer stops.
- Not changed, waiting for the owner: L1–L9, G1, G5, G7 (balance or earlier owner decisions). Not done: U1, U2, U5, T1, P1–P5, G8.
- Test: `tests/playtest-fixes-83281.test.cjs`.

# Previous delivery: v8.3.280 — Three New Nightmares

เจ้าของเลือก: เปิดครบ 3 ฝัน (Dream Level 3 / 5 / 8) · วัตถุดิบบอส 3 ชิ้น = Item Level +5 · เพดานเท่าของที่บอสดรอปใน Dream Level สูงสุดที่ชนะ · ได้ 1/2/3 ชิ้นตามระดับ · บอสใหม่ให้เลือกเองจาก 5 แบบ · กติกาแรงระดับกลาง

- **ฝันใหม่ (ใบ 131):** The Endless Banquet / The Lullaby Garden / The Hollow Crown · พื้น ขอบ ของแต่งเฉพาะที่ (`DREAM_LOOK`) · ยังไม่ปลด = เงาบอส + "Opens at Dream Level N"
- **กติกา:** Served Hot (จานทุก 25 วิ · กินก่อน ฮีล 15% + ดาเมจ +25% 10 วิ · มอนกินหลัง 8 วิ = Elite) · Hush (คลื่นทุก 12 วิ ช้า 35% 3 วิ · Dash ทะลุ เร็ว +40% 3 วิ) · Leftovers (EXP ค้าง 8 วิ บอส HP +1% ต่อเม็ด สูงสุด 30%)
- **บอส 3 ตัว (`src/29-game-dream-bosses.js`):** ท่าละ 3 แบบ · ครบ 3 ท่าแล้วเหนื่อย 2 วิ · Phase 2 ที่เลือด 50% (AI เลือกค่าท่า)
- **วัตถุดิบบอส (ใบ 134):** เก็บใน `Save.data.dream.mats` · ชิปบนการ์ดไอเทมหน้า Equipment → Forge · ชิ้นที่ยังไม่เลือกค้างใน `dream.pick` หน้า Dream Gate ถามใหม่
- อาร์ต 27 ไฟล์ 1.7 MB โหลดเฉพาะตอนเข้าฝันนั้น/ใช้วัตถุดิบ (`scripts/pack-art131-134.py`)
