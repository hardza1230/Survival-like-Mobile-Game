<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.238 — Dress Up Any Outfit (part 1)
- **เจ้าของ 27 ธ.ค.:** Outfit ใส่ของแต่งไม่ได้ และท่าโปสเตอร์ขัดกับชุด Everyday → เลือกแบบ: ภาพยืนใหม่ 12 ภาพ · เปิดหมวก/แว่น/แก้มให้ทุก Outfit · ชุดที่มีของบนหัวปิดช่องหมวก · คอ/เสื้อ/กางเกงเป็นของ Everyday
- **ใช้ได้ทันที:** Wardrobe บอก "Everyday only" ตอนลองของที่ Outfit ซ่อน และมีปุ่ม Use Everyday / Wear + Everyday สลับชุดในแตะเดียว (`Cos.wearHidden`, `wardEveryday`)
- **เตรียมไว้ (เปิดเองเมื่ออาร์ตใบ 128 เข้า):** `COS_ANCHOR_OUT` จุดยึดหัว 116 ชีต (Battle 58 + ชุดพิเศษ 58) · `Cos.wearOk` / `Cos.outfitArt` · `SKINS.no` = snow, chef, star, moon ปิดหมวก · summer ปิดหมวกและแว่น
- **ใบสั่งอาร์ต 128:** `docs/art_orders/128_OUTFIT_STANDING.md` + `128_PROMPT.txt` · 12 ภาพ
- **เทส:** `tests/wear-83223.test.cjs` · ลองในเบราว์เซอร์: หมวก/แว่นขึ้นในด่านกับ Battle Outfit และ Sakura (จำลองว่ามีอาร์ตแล้ว)

# Previous delivery: v8.3.237 — The Room Is the Mission

- **Owner (Delve phase 1):** the mission shown on the map is now the room itself instead of a Hunger bar. Ships together with v8.3.236.
- **Room flow** (`DELVE_ROOM`, `delveRoom*` in src/23): 2 situation cards and one merged banner → 15 s opening with light foes → full mission → miniboss at half way (the mission and the swarm keep going) → the boss comes as soon as the mission is done. Foes grow at 35% and 70% (`delvePhaseTick`).
- **8 room types:** Hunt, Escort, Hunger Crack, Flavourless (75 s), Mirror World (75 s), Hunger’s Mouth (3 parts), Frozen Pantry (4 parts), Grandma’s Golem. About 1 in 6 rooms is a **Feast** room with the old Hunger bar. Trial, Siege, Gauntlet, Delirium, Vault, Rift Gate and Pinnacle keep their rules.
- **Time limit 120 s:** the boss still comes, but its loot is halved.
- **Flavor tricks on 30% of plain foes** (`DELVE_TRICK`): Spicy charges, Frosty has a front shield (30% damage from the front), Sweet splits in two, Sour leaps and leaves acid, Fermented bursts after 1 s. A coloured ring marks them.
- **Boss loot boom:** gear boxes and Sugar piles by depth: 1+12 (floors 1–9), 2+20 (10–19), 3+30 (20+) (`delveBossLoot`).
- **Bugs:** Elites never spawned on a timer in the Delve, so Twin Elites and the Elite mods did nothing (now from 70% of the room). Three Depth Track passives without any effect are hidden (`ATLAS_HIDDEN`).
- Speed bonus: 105 s from start to boss call in a room. Big Appetite: +10 s mission time per level. Ravenous Clock: −10 s per rank.
- Test: `tests/delve-rooms-83237.test.cjs`. Browser check of every room type found no errors.
