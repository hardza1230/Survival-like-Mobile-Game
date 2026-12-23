# 🍡 Mochi Mayhem: FLAVORBOUND

เกม **survival-like สำหรับมือถือแนวตั้ง** สร้างด้วย Phaser 3 + Capacitor ผู้พิทักษ์ Seedbearer ต่อสู้เพื่อกู้รสชาติให้โลก Mochitopia รองรับ Android และเว็บ รวมถึงคีย์บอร์ดบนคอมพิวเตอร์

> ผู้เล่นคือ Keeper ผู้นำเหล่า Seedbearers ทวงคืนรสชาติและความทรงจำจาก The Great Hunger
>
> สถานะเอกสาร: **23 ธันวาคม 2026 · โค้ดเกม v8.3.195** · กำลังเตรียม Closed test บน Google Play (เป้า 25 ธ.ค.) · เวอร์ชันล่าสุดและรายละเอียดดู `CLAUDE.md` บรรทัด Latest delivery

**ล่าสุด (v8.3.159–162 · 14–15 ธ.ค.):** ระดับง่าย/กลาง/ยาก + loot bomb บอส · การ์ดเลเวลอัพน้อยลง ~30% · Hunger’s Mouth มี Elite/มือบอสตามจำนวนฆ่า · เวลาด่านเดินเสมอ · ไอเทมสนามตั้งแต่ C1-2 · ดาเมจโจมตีพื้นฐานฮีโร่เท่า Strawberry · การ์ดโลภ 🍯 · สัญญาต้องสาป ☠️ · เสียงสหาย Yuzu · เพลงหน้าโหลดใหม่ · รายละเอียด `docs/DELIVERIES.md` · รายการรอ QA `docs/STATUS.md`

[เล่นบนเว็บ](https://hardza1230.github.io/Survival-like-Mobile-Game/) · [ดาวน์โหลด APK ทดสอบ](https://github.com/hardza1230/Survival-like-Mobile-Game/releases/download/latest/mochi-mayhem-debug.apk) · [Store-like APK ทดสอบ](https://github.com/hardza1230/Survival-like-Mobile-Game/releases/download/store-apk-latest/mochi-mayhem-store-test.apk) · [GitHub Actions](https://github.com/hardza1230/Survival-like-Mobile-Game/actions) · [สรุปสถานะและงานถัดไป](docs/PROJECT_SUMMARY_TH.md)

**เส้นทางผู้เล่นใหม่:** Ruby สอนต่อสู้และอัปแกน จากนั้นสวม Gear ชิ้นแรก → มีเป้าหมายเคลียร์ C1-2 เพื่อปลด Support → ตั้งตัวช่วยผ่านไกด์เดิม → เห็นคำใบ้ตรงปุ่มเมื่อเกจพร้อมครั้งแรก

## สิ่งที่มีในเกมปัจจุบัน

- **Story 3 Chapter รวม 15 ด่าน** (Rise from Below → The Ferment Garden → Throne of the First Seed) · บทเปิดและฉากเนื้อเรื่องแบบ Full-screen Painted Cinematic พร้อมเสียงพากย์ Ruby · ระบบต่อสู้ต่อเนื่อง (`_v83Run`): ทุกเวฟสุ่ม **Combat Situations** จากกองเดียว 46 ใบ (`SIT_POOL` · 5 เทียร์แบบไอเทม Common/Rare/Epic/Legend/Mythic 60/25/10/4/1 · ท่าประจำด่าน ×2 · v8.3.83) + การ์ดพรีวิวก่อนเริ่ม + วัตถุ **Side Mission** ในแมพให้เดินชนเพื่อเปิดภารกิจเสริม (รวมเตาประกอบ **Grandma’s Golem** แบบ Metamorph · v8.3.92: เริ่มภารกิจบอกรางวัลก่อน 🍬 Sugar โดยประมาณ + ของรางวัล + สีกล่อง · จบภารกิจกล่องตกพร้อมลำแสงสีตามระดับ ขาว/ฟ้า/ม่วง/ทอง + slow-mo สั้น ๆ แล้วเปิดออก · เก็บของทุกชิ้นขึ้นประวัติลอยด้านซ้ายแล้วจางหาย) · มินิบอส (Crossroads · วงล้อรางวัลมีบัพ 30 วิ Sugar Rush/Swift Feet/Magnet/Candy Shield และช่องโทษที่มีของชดเชย Sticky Feet/Ambush/Sour Candy · Sugar ×1.5 · Chapter 1 ไม่มีช่องโทษ · v8.3.91) · บอส 3 เฟสพร้อมกลไกเตะของสวนกลับและ Boss Twist (Ch2–3)
- **6 ฮีโร่ + ระบบตัวช่วย (Support · อาร์ต cut-in/ท่ากระโดด-ร่าย-ปล่อย/ฝุ่น ใบ 104 v8.3.135):** Strawberry/Momo · Mint · Cocoa · Taro · Yuzu · Sesame (เปิดครบทุกตัวตั้งแต่เริ่ม พร้อมป้ายสไตล์และความยาก) คนละ 3 Build Path + Unique + Talent ราย Build · เปลี่ยนตัวหลักได้ทุกเมื่อ (★ Set as Main ในหน้า Heroes · v8.3.89) · หลังผ่าน C1-2 เลือก **Support Hero** ได้ 1 ตัว (+5% โบนัสติดตัว · **กดปุ่มเรียกเอง** ซ้ายปุ่ม Dash: เกจเต็มใน 25 วิ ฆ่าศัตรูเร่งได้ถึง 2 เท่า แล้วกระโดดลงมา**บัพ 8 วิ**ตามนิสัยตัวละคร (Momo ตีเร็ว+คริ · Mint โล่+ชะลอ · Cocoa ลดดาเมจ+กระแทก · Taro วงกว้าง+ดาเมจ · Yuzu ฮีล · Sesame ลดคูลดาวน์) · v8.3.90) · สกินและแฟชั่นเคลื่อนไหวใน Wardrobe
- **ภารกิจและกิจกรรมในสนาม:** ภารกิจ 22 แบบที่ยังใช้ใน `WAVE_OBJECTIVES` (Last Light ยุบรวมกับ Defend Nectar v8.3.130 · C3-5 ใช้ Defend Nectar) (เช่น Hunger Crack, Escort the Wisp, Flavourless (v8.3.93 สภาพอากาศแบบ Delirium: หมอกบางทั้งจอ 45 วิ ไม่มืด · มอน HP +25% ดาเมจ +15% · Fog Wraith ทุก 6 วิ ฆ่าได้รางวัล +10%/ตัว สูงสุด +100% · รอดครบ = ผ่าน), Lure the Crown Root, Grandma’s Pot, Frozen Pantry, Vault Altar) · Pact Relics · Mission Atlas
- **Endgame:** Mochi Delve (Recipe Maps · บอสดุขึ้นตามความลึก) · Rift (60 เศษสีเดียว = หิน 1 ก้อน) · Gear Jewel ถาวร 6 ช่อง หลังจบ Chapter 2 · Pinnacle Boss · ยิ่งลึกยิ่งยาก ยิ่งได้ของดี (Boss Rush ซ่อนไว้)
  - **Delve v8.3.81:** Combat Situation ตามหลอด Hunger 20/45/70% (Floor 10+ Mythic ×2) · Boss Twist · Gold Wave 5%/node · 🔥 Streak เคลียร์ติดกัน +15%/ขั้น สูงสุด 5 (ตาย/ออก = 0) · Risk 💨 Frenzy / 👥 Twin Elites / 💔 Glass Cannon · ⛩️ Shrine เลือก 1 ใน 3 ทุก node · node พิเศษ 🔷 Glaze Vein / ⚔️ Boss Gauntlet / 🌫️ Deep Delirium / 🎰 Golden Vault · ✦ Pinnacle Guardian ทุก 5 ชั้น + เหรียญ 🏅
  - **เล่นซ้ำ Story v8.3.82:** ด่านที่เคลียร์แล้ว (C1–C3) เล่นแบบเดียวกับครั้งแรก (Combat Director + Situations + ภารกิจรอง + บอส · รางวัลตามเวฟเท่าครั้งแรก) · ภารกิจรองเป็นฉบับเต็ม (ไม่หาร 2) · อีเวนต์สุ่มทุก 60–90 วิ (`REPLAY_EV_MIN/MAX`) · ข้ามฉากเล่าเรื่องก่อนบอส · เลิกหลอด Stage progress + Bounty (เหลือเฉพาะ `?combat83=0`)
  - **ระดับความยาก Story v8.3.156 (เจ้าของ 13 ธ.ค.):** ครั้งแรกเล่นระดับง่าย · ด่านที่ผ่านแล้วมี popup เลือก Easy / Medium / Hard ก่อนเข้า (`storyDiffPopup` · ค่า `DIFFS` เดิม: กลาง HP ×1.75 ดาเมจ ×1.18 รางวัล ×1.85 · ยาก ×2.8/×1.38/×3.0 + ม็อดมอน) · v8.3.157: ระดับยาก บอส/มินิบอสได้ม็อด 1 อย่างพร้อมป้ายชื่อ (ไม่มี Swift/Splitter) · ดาว = ระดับที่ผ่าน (1/2/3 ดาว · ดาวเดิมคงไว้) · ภารกิจรอง 3 ใบ/ด่าน (ด่าน C1-1 แจก 2 ใบ · v8.3.157) แจกเป็นการ์ดแถวที่ 2 · การ์ดทั้ง 2 กองออกซ้ำได้ · เสียง Ruby สอนดาวอัดใหม่ด้วย ElevenLabs v4 (A38) · **ดาว = ทรัพยากร (v8.3.158):** ดาวรวม 1 ดวง = เพดานแต้ม Mission Atlas +1 (ยังไม่เกิน 90) · Awards "Star Keeper" รางวัลทุก 5 ดวง 9 ขั้น (Sugar/Thread/หีบทอง สลับ · 45 ดวงได้ฉายา)
  - **v8.3.173 (เจ้าของ 22 ธ.ค.):** ช่วงต้นด่าน Mint ×1.8 · Strawberry ×1.5 · Taro ×1.5 ที่ Lv1 ลดจนเท่าเดิมที่ Lv10 (`HERO_EARLY_DMG`) · Sesame เบาลง .47 → .32 ทุกเลเวล (`HERO_BASIC_DMG`)
  - **v8.3.162 (เจ้าของ 14 ธ.ค.):** เพลงหน้าโหลด/หน้า title (`bgm_title`) เปลี่ยนเป็นเพลง "Morning at the Mochi Gate" ที่เจ้าของส่งมา (176 วิ · 80k · ลดเสียง −8 dB ให้ดังเท่าเพลงเดิม · ต้นฉบับ `assets/incoming/audio_title_v2/`)
  - **v8.3.161 (เจ้าของ 14 ธ.ค.):** ภารกิจข้างไม่หยุดเวลาด่านแล้ว (`SIDE_PAUSE_TIMER=false` เวลาเดินเสมอ) · ไอเทมสนามทั้ง 4 ตกตั้งแต่ C1-2 (`FIELD_ITEM_FROM=1`) · ดาเมจโจมตีพื้นฐานฮีโร่อื่นเท่า Strawberry (`HERO_BASIC_DMG` วัด DPS เป้าเดียว Lv1) · การ์ดโลภ 🍯 (`GREED_CARDS` ตั้งแต่ C1-3 · 25% แทนช่องสุดท้าย · ≤3 ใบ/ด่าน) · สัญญาต้องสาป ☠️ (`OATH_CARDS` หลังผ่าน Ch2 · เลเวล 15 หรือฆ่ามินิบอสตัวแรก · เลือก 1 จาก 2 หรือ Refuse)
  - **v8.3.160 (เจ้าของ 14 ธ.ค.):** การ์ดเลเวลอัพน้อยลง ~30% (EXP ต่อเลเวลใน Story ×1.9 `XP_CARD_MUL` · Recipe ไม่เปลี่ยน) · Hunger’s Mouth นับเฉพาะมอนรอยแยก ไม่ปิดเมื่อครบจำนวน (จบเมื่อหมดเวลา) · ฆ่า 25/40 = Elite · 50/80 = มือบอส · loot bomb บอสตามระดับ (`BOSS_BOMB` ง่าย 12 กอง+Gear 1 · กลาง 20+Gear 2 · ยาก 30+Gear 3 เลื่อนเกรด 1 ชิ้น+Thread 10 · ไอเทมสนามจากมินิบอสระดับกลาง/ยาก) · Legendary ใน Story ใช้สูตรเกรดเดิม + ยาก +1% · ไม่เกิน 1 ชิ้นต่อด่าน · วงล้อเพิ่ม Gear/ไอเทมสนาม/เศษ Rift +5/EXP ก้อนใหญ่ · Sesame คูลดาวน์คาถา +40% + คำอธิบายการ์ดใหม่ · Tidal Serpent ไม่กลับหัว และแยกเป้า · Horde Rush 200 ตัว (ทีละ 50) · Frozen Pantry เป็นป้ายเล็กชิดขวา · การ์ด Situation หยุดเวลาเวฟ · Cocoa อมตะจาก Dash ได้ 1 ครั้ง/วิ · หลุม Crack ขอบนุ่ม · Support เดินเร่ง/ชะลอนุ่ม · เสียงสหาย Yuzu 16 ประโยค (A39 eleven_v4)
  - **v8.3.159 (เจ้าของ 14 ธ.ค.):** ตัวช่วย (บอท) เล่นท่าโจมตีจาก sprite sheet `char_X_attack` และวนรอบเป้าขณะโจมตี (ไม่ยืนนิ่ง) · ภารกิจรอง 1 อันต่อเวฟ (`SIDE_ONE_PER_WAVE` · ไม่นับเวฟบอส/มินิบอส) · Story บอส/มินิบอส HP +2% ต่อการ์ดเลเวลอัพที่เก็บในด่าน (`BOSS_HP_PER_CARD`) · Hunger’s Mouth เริ่ม 16/14 วิ เพดาน 25 วิ
  - **Elite มีคุณสมบัติ v8.3.101:** 8 แบบ (Swift · Armored · Volatile · Vampiric · Splitter · Frost · Warden · Toxic) · Story C3 25% / C4+ 40% / Delve 50% (ชั้น 15+ ได้ 2) · C1–C2 ไม่มี · ป้ายชื่อ + วงสีวาดด้วยโค้ด · XP +50% ต่อคุณสมบัติ + ดรอปมากขึ้น
  - **เสียง Strawberry + เลเวลอัป v8.3.102:** ใบ A31 สร้างผ่าน ElevenLabs API · ยิง 3 แบบ · เด้ง 2 แบบ · เลเวลอัปน่ารักสลับ 2 แบบ (จบด่านใช้เสียงเดิม)
  - **เสียง Elite + Ruby หมอก v8.3.103:** ใบ A32 (ElevenLabs API) · Elite มีคุณสมบัติมีเสียงตอนเกิด, Volatile เตือน/ระเบิด, Warden ให้โล่, แอ่งพิษ, Splitter แตกตัว · Fog Wraith โผล่ · จับโจรทอง · ใบ A30 Ruby พูดบทหมอกใหม่ (เดิมเงียบ) · โหลดตอนเข้าด่าน
  - **จังหวะด่าน v8.3.106:** เวฟ Story ละ 60 วิ (เดิม 30) · ภารกิจรองโผล่รอบตัวผู้เล่น ไม่ต้องเดินไปหา (v8.3.187 ถาม Start / Skip ก่อน) · โต๊ะคุณยายเป็น popup แตะเลือกของ
  - **Ritual v8.3.107:** วงคุณยายกว้าง 300 px อยู่กับที่ เดินออกนอกวงไม่ได้ระหว่างคอร์ส (v8.3.130: ช่วง "ของเหลือคุณยาย" เดินออกได้ แต่อยู่นอกวง 🍲 ลด 1/วิ) · เวลาเวฟหยุดระหว่างภารกิจรองทุกแบบ · โต๊ะคุณยายมีปุ่ม 🎲 Reroll (3 🍲 แล้ว +3) และจานหายาก 🌟 Legend Box (35 🍲 · โอกาส 8%/ช่อง) · คอร์สสุดท้าย "ของเหลือคุณยาย" ปลุก Elite/Miniboss ที่ฆ่าในด่านนั้นกลับมา (สูงสุด 3 ตัว · 6/10 🍲 · ไม่มีที่ฆ่าไว้ = ข้าม)
  - **ไอเทม v8.3.108:** ของตกพื้นใหม่ตั้งแต่ C2 (🍡 Dango Bomb · 🧊 Jelly Freeze · 🌀 Sugar Tornado · C3 🍫 Cocoa Decoy) ตกจากกล่อง 6% / Elite 20% บนพื้นครั้งละ 1 ชิ้น ห่างกัน ≥ 40 วิ · จานคุณยายใหม่ 6 จาน มีผลจนจบด่าน (🍵 6 · 🍙 12 · 🍜 14 · 🧶 15 · C3 🌶️ 16 · 🎂 20) · **ของสวมใส่เปิดทันทีตอนเก็บ** (เด้งชื่อ+สีความหายาก · หน้าสรุปยังแสดงครบ) · ชิ้นส่วนโกเลมขึ้นในรายการเก็บของพร้อมจำนวนในกระเป๋า · ใบสั่งอาร์ต 108 · อาร์ตจริงใบ 108 (ไอคอนของตก/จาน · ลมหมุน · ตุ๊กตาโกโก้) v8.3.135
  - **เสียงจบห้วน v8.3.109 (A33):** ตรวจเสียงทั้งเกม · แพ็กใหม่ 10 ไฟล์ที่ถูกตัดหางตอนแพ็ก · สร้างใหม่ด้วย ElevenLabs 17 ไฟล์ที่ต้นฉบับจบกึก (ยาวขึ้น มีหางเสียง ความดังเท่าเดิม) · คีย์เดิม ไม่แก้โค้ด
  - **เสียงพากย์ถูกตัด v8.3.110 (A33 ภาค 2):** ตรวจเสียงพากย์ทั้ง 576 ไฟล์ (สตอรี่/บอส/ฮีโร่/Ruby) · ถูกตัดจริงไฟล์เดียว `vo_ruby_react_golden` ("…worth double!" คำท้ายขาด) → สร้างใหม่ด้วย ElevenLabs เสียง Ruby เดิม ตรวจครบทุกคำด้วย STT · ที่เหลือปกติ
  - **เสียงพากย์ A34 v8.3.111:** First Planter (พระราชา C3-5) เปลี่ยนเป็นเสียงชายแก่ (ElevenLabs Bill) ทั้ง 7 บรรทัด · ช็อตสุดท้ายหลังล้มบอส 14 ฉาก (แตกหน่อ + ไปไหนต่อ) Ruby พากย์จริงแทนเสียงพิมพ์ชั่วคราว (`vo_ruby_onward_01–14`)
  - **แก้เสียงบอสหาย v8.3.112:** ช็อตคำพูดสุดท้ายของบอสในฉากหลังล้มบอสเลือกเสียงจากบอสของฉากเอง (เดิมใช้ด่านที่เลือกอยู่ ดูซ้ำแล้วเงียบ)
  - **กรอบพูด/คิดหน้า Home v8.3.113:** เอาหัวชื่อ + "thinking/says" ออก (กรอบเมฆ = คิด · กรอบพูด = พูด) · กรอบเมฆเว้นขอบมากขึ้น ข้อความไม่ล้น
  - **v8.3.114:** แก้เกมค้างที่โต๊ะคุณยาย (error 'cut' เพราะป้ายวงถูกลบไปแล้ว + ชื่อ/ราคาจานถูกพื้นการ์ดบัง) · Rank Rewards ถึง Rank 10 (Rank 5+ มี 3 ตัวเลือก · ใหม่: 🎯 Treasure Sense, Ironskin/Big Heart/Rally, Sharp/Reach/Quick, Deep Cut/Helping/Learner, Overdrive/Phantom/Bulwark, Crownbreak/Titan/Rush) · ดาวประกายวิ่งรอบการ์ดที่เลือก · แต้มพลังนับระบบใหม่ (คูลดาวน์ Unique, Support, ดาเมจบอส, Dash, ความเร็ว, ฮีล, ชุบชีวิต) · **พลังผู้เล่นไม่มีผลกับความยากแล้ว** (`POWER_SCALES_ENEMY=false`: เลิกผ่อนมอน C1-1/C1-2 และมอนถึกเมื่อพลังเกิน · รางวัลยังขึ้นตามเดิม)
  - **v8.3.115:** ตัวรอง (Support) ไม่กระโดดออกทันทีแล้ว — อยู่ข้างตัวหลักยิงช่วยสู้ตลอดบัพ 8 วิ แรง 40% ของดาเมจต่อวินาทีของตัวหลัก (`SUPPORT_FIGHT`) · อาร์ตลูกยิงและแสงโดน [ใบ 110](docs/art_orders/110_SUPPORT_FIGHT_SHOTS.md) ส่งต้นฉบับแล้ว รอผูกเข้าเกม
  - **v8.3.116:** Ruby สอนตั้งตัวหลัก/ตัวรอง 3 ขั้นครั้งแรกที่เข้า Heroes หลังปลดตัวช่วย (ชี้ฮีโร่อื่น → ปุ่ม Set as Support → ปุ่มเรียกในด่าน) พร้อมเสียงพากย์ A35
  - **v8.3.117:** ผูกอาร์ตใบ 109 (บทเปิดช่อง 3 ชาวเมือง/โมจิวาดใหม่ไม่แหว่ง · คีย์เดิม + ตำแหน่งครอปใหม่) และใบ 110 (ลูกยิงประจำตัวของตัวรอง 6 ฮีโร่ + แสงโดน Cocoa · stage-lazy เฉพาะตัวรองที่เลือก · ตอนโดนใช้แสง `sup100_hit_*` ของใบ 100) · ไม่มีภาพ = ลูกกลม/วงแหวนเดิม
  - **v8.3.118:** ตัวรองเป็นบอท: กดเรียกแล้วลงมาบัพ 8 วิ แล้วเดินไล่ตีศัตรูรอบตัวหลัก (รัศมี 250 px) เอง 10 วิ แรง 40% ด้วยท่าวิ่ง ลูกยิง และแสงโดนจริงของฮีโร่ตัวนั้น → ร่าย Unique จริง 1 ครั้ง (แรง 40%) แล้วหายไป
  - **v8.3.119:** ชุดแก้บั๊ก/กันโกง: โบนัส Thread +35% ของ Glass Cannon ไม่รั่วออกนอกด่าน · ระเบิด Dango ดาเมจ %HP ไม่คูณพลังผู้เล่น + ตัววัด DPS ไม่นับดาเมจเกินเลือด · บัพตัวรอง/วงล้อไม่ทำให้ค่าลดถาวรเมื่อเลือกการ์ดกลางบัพ · โต๊ะคุณยายเปลี่ยน Recipe Ink เป็น Crystal Glaze
  - **v8.3.120:** แก้ค้างหลังจบ Ritual ที่เป็นภารกิจรอง (ปิดโต๊ะคุณยายแล้วภารกิจรองไม่จบ เวลาเวฟหยุด) · ตัวรองเล่นท่าวิ่งตามการขยับจริง (เดินตามตัวหลักก็วิ่ง) · ทริกหน้าโหลดอัปเดตให้ตรงเกมปัจจุบัน 15 ข้อ (ชุดเดียวกันใน index.html และ `LOAD_TIPS`)
  - **v8.3.121:** ออดิทบั๊กค้าง: แก้ค้างจอ cinematic หลังโต๊ะคุณยาย (ตัวกันค้างของ v8.3.120 สั่งจบภารกิจทั้งที่ป๊อปอัปยังเปิด → ป๊อปอัปถูกเก็บโดยไม่คืนสถานะเกม) · ป๊อปอัปโต๊ะคุณยายคืนสถานะเกมเองทุกครั้งที่ถูกปิดจากที่อื่น · ภารกิจรองแบบหลักไม่หมดเวลาใต้ป๊อปอัป · บอท QA กด Later ที่เตาคุณยาย และเลือกการ์ดคำสาป (Vault Altar/Trial) ได้
  - **v8.3.123:** ออดิท 30 นาทีแรก (เจ้าของเลือก 3 ข้อ): แบนเนอร์ 📖 Codex Rank / 📅 Daily Quest ไม่ขึ้นจนกว่าระบบนั้นจะเปิด (ยังได้ Sugar/นับเควสต์ตามเดิม) · แบนเนอร์ชื่อท่าบอส/มินิบอสขึ้นครั้งแรกของด่านเท่านั้น (วงเตือนสีแดงยังอยู่ครบ) · ภารกิจรองแรกของด่านเริ่มเองหลังวินาทีที่ 20 (`SIDE_AUTO_FIRST=20` เดิม ~5 วิ · ครั้งแรกไม่ต้องรอเวลาเวฟเหลือ 25 วิ เพราะด่าน story ภารกิจข้ามเวฟได้)
  - **v8.3.122:** ออดิทประสิทธิภาพ: tween วนไม่รู้จบ (194 จุด) ไม่หยุดเมื่อวัตถุถูกลบ → สะสมทำงานทุกเฟรม (เจอไอคอนปฏิทินล็อกอินสะสม ~16 ตัวต่อรอบเมนู) · เพิ่มตัวกวาด `tweenSweep` ทุก 2 วิ เอา tween ที่เป้าหมายถูกลบแล้วออก
  - **v8.3.125:** ตามที่เจ้าของเลือกหลัง audit: ชนตัวบอส/มินิบอสแล้วอมตะ 1.0 วิ (เดิม 0.48) + ผลักออก ~94 px (เดิม ~31 px · มอนธรรมดาเท่าเดิม) · โหลดอาร์ตด่านแบบ strict พร้อมกัน 12 ไฟล์ (เดิม 4 · เข้าด่าน Ch2 ครั้งแรกเร็วขึ้น ~2–3 เท่า) · เสียง Ruby ช็อต 4 คอมิก Sesame (ใบ A36)
  - **v8.3.130 (Fun Audit เจ้าของเลือก):** Ultimatum เลือกคำสาปด้วย popup หยุดเวลาแบบ Vault Altar · ป้ายจบภารกิจเอากล่อง/สกุลเงินขึ้นก่อนตัวใหญ่ Sugar ตัวเล็ก · ชื่อการ์ดแจกภารกิจ 11 px · สถิติ `mission_end` ต่อภารกิจ (ชนิด/สำเร็จ/เวลา/ตาย/รางวัล) · รายงาน `SIDE_MECHANIC_FUN_AUDIT.md`
  - **v8.3.131 (ความชัดของภารกิจรอง ตามโน้ตเจ้าของ 9 ธ.ค.):** ป้ายนับเล็กชิดขวาใต้แถบภารกิจ (`sideTag`) ใช้กับ Herald 💜 x/12 · Hunger's Mouth 🔮 x/100 · Vault/Trial ⚖️ รอบ + 🍬 · Hunt/Purge/Capture overtime "⏰ EXP ✕" · Crack คลื่นสุดท้าย "Final wave k/4" · Domain เตือน "ใช้ 1 🪨 แม้แพ้" · Trial ไม่เลือกใน 8 วิ = Take · Frozen Pantry ไอคอนบทบาท 🛡️/🏹 · กระจกที่อ่อนพลังกระพริบ+สั่น · รังผึ้งมีผึ้งบินวน · Golem ป้ายขอบจอชี้ตัวถือชิ้น · การ์ดภารกิจบอกโหนด Atlas · แผนปรับภารกิจรองแบบ Rift: `docs/SIDE_MISSION_REWORK_PLAN.md`
  - **v8.3.139 (บทสอน + แก้บั๊กจากสาขา fix):** การ์ดบทสอนแรกวาดใหม่เมื่อจอเปลี่ยนขนาด · ชี้ทางไป C1-2 และตัวช่วยตัวแรก · บทสอน Talent ไม่ล็อกเมนูบนมือถือ · ปุ่มโหล Frozen Pantry กดติดตอนซ้อนเวฟ
  - **v8.3.137 (ผลภารกิจรอง · รวมงานจากสาขา fix):** หมดเวลา/แพ้ไม่นับเป็นชนะ · Trial แพ้ได้ครึ่งกอง · ชนะรอบ Trial ขึ้นป๊อปอัปเลือก Take & leave / Risk (8 วิ = Take) · Domain แตะยืนยัน · Crack บอกระลอกสุดท้าย · หมอกนับ Fog Wraith · Frozen Pantry นำร่อง C1-4 (`docs/SIDE_MISSION_PHASES.md`)
  - **v8.3.132 (Hunger Rift · Rift Gate เฟสแรก ตามโน้ตเจ้าของ 9 ธ.ค.):** เศษ Hunger 4 สีตามบท (C1 🟡 · C2 🔴 · C3 🔵 · Delve 🟢) · 100 เศษสีเดียว = หินสี · เซฟเก่า: เศษเดิมแบ่งเท่า ๆ กัน 4 สี (เกิน 100 กลายเป็นหิน) · หน้า Event มีการ์ด Hunger Rift → หน้าเลือก 4 สี · ด่าน = Delve run ความลึก = Delve ลึกสุด (ขั้นต่ำ 5) · หลอด Hunger ×3 แบ่ง 3 ชั้น · กติกาตามสี (น้ำผึ้งช้า / ลาวา / เกล็ดน้ำแข็ง / รากรัด) แรงขึ้นทุกชั้น · บอสยูนีค HP ×1.5 (อาร์ต [ใบ 111](docs/art_orders/111_HUNGER_RIFT.md) ผูกแล้ว v8.3.134: บอส 4 ตัว 8 ท่า · พื้น 4 · VFX กับดัก · ไอคอนหิน · หัวหน้า Rift · ไม่มีภาพ = บอสเดิมย้อมสี ส่งครบ 14 ไฟล์และรอผูก) · ชนะ = Sugar ×2 + 💠 ×3 + กล่องเกียร์ 1 · หินใช้ไปแม้แพ้ · Domain ใน Delve รับหินสีได้ด้วย · สถิติ `gate_end` · **เสียง v8.3.133 (A37 ElevenLabs):** เพลงวน `bgm_hr_rift` + SFX 9 (ประตู/ชั้น/กับดัก 4 สี/บอส/รางวัล/หินรวม) + Ruby 5 ประโยค (`eleven_v4`)
  - **v8.3.126:** แก้บั๊ก 5 ข้อแรกจาก `GAME_AUDIT_REPORT.md`: ล้างเพลงจาก RAM แบบ whitelist (เก็บแค่เพลงปัจจุบัน/ที่ต้องใช้/`bgm_main`) · เซฟสำรอง `mochi_save_bak` (≤1 ครั้ง/นาที) + เซฟเสียใช้ตัวสำรองแทนรีเซ็ต (เก็บตัวเสียไว้ `mochi_save_corrupt`) + เตือนเมื่อเขียนเซฟไม่ได้ · สลับแอป/พับจอระหว่างเล่น = เปิดหน้าพักเอง + หยุด tween ที่ขยับวัตถุฟิสิกส์ตอนพัก · มอนจาก pool ล้างค่าภารกิจเก่า (`resetEnemyRuntime`) + เส้นเตือนพุ่งไม่ค้างหลังล้างเวฟ · โหลดอาร์ตซ้อนกันคืนค่าโหลดพร้อมกันเดิม (32) ถูกต้อง
  - **v8.3.127:** เจ้าของเลือกจาก Audit (A+B+C): `scripts/check-release-flags.mjs` กันปล่อยผิดค่า — workflow Release AAB มีตัวเลือก track `testing`/`production` · ทุก track ล้มถ้ายังมี `server.url` (ทั้งไฟล์หลักและในแอปหลัง `cap sync`) · production ล้มถ้า `ADS_TEST=true` และเตือน `BETA_BUILD`/`HEROES_ALL_OPEN` · ตัว store APK ก็ตรวจ · ล็อกกดรัวกลางใน `handleTap` (แตะซ้ำจุดเดิมภายใน `TAP_LOCK_MS=400` ms = ไม่ทำงาน · ปุ่มอื่นกดได้ทันที · `z.rapid` ยกเว้น) · ขอบปลอดภัยจอ: `safeInsets()` อ่าน `env(safe-area-inset-*)`/`--safe-area-inset-*` (จำกัด ≤12%) แล้วย่อ canvas เข้าในกรอบ (`--sa-*`) ตรวจซ้ำที่ 0.4/1.2/3 วิ
  - **v8.3.128:** เจ้าของเลือก (Audit D1/D2/E): ด่าน 3–5 Story HP มอนปกติ ×`C1_LATE_WAVE_HP`=1.1234 ทุกเวฟ (เดิม ×1.35 เฉพาะเวฟ 1–2) → ไต่ 1.12→1.55 HP รวมเท่าเดิม (elite/บอสไม่เปลี่ยน) · คอมเมนต์ `BALANCE.c2*` บอกตรงว่า hp/dmg/speed มีผลเฉพาะ endgame ส่วน maxLive มีผลทั้ง Story · ลูปมอนทุกเฟรมใช้ `BOSS_POSE_FLIP`/`NECTAR_SEEK_ROLES` (Set) แทนสร้าง array ใหม่
  - ต้นฉบับแก้ภาพชาวเมืองบทเปิดช่อง 3 [ใบ 109](docs/art_orders/109_SCROLL_STORY_P03_FIX.md) ส่งครบ 2 ภาพ รอแพ็กเข้าเกม
  - **Combat Situations v8.3.83:** ยุบกองประจำด่าน 60 อันเป็นการ์ดละท่า 16 ใบ รวม `SIT_POOL` 46 ใบ (Common 24 · Rare 12 · Epic 5 · Legend 3 · Mythic 2) · ทุกใบสุ่มได้ทุกด่าน (เลิก `minStage` · Root Lure เฉพาะด่านที่มีหิน) · C1 เทียร์ Epic ขึ้นไป ×0.5 · ท่าประจำด่าน (`SIT_STAGE_THEME`) ×2 · C1-1 เวฟแรกล็อก Ambush · Delve Floor 10+ Legend/Mythic ×2
  - **ฉากหลังชนะบอส v8.3.84 (อาร์ตใบ 106 v8.3.87: Fall ไม่มีมงกุฎ + ภาพหน่องอก):** เรียงใหม่ตาม STORY_CANON: Fall 1 ช็อต (หรี่สีชั่วคราว) → อดีต → คำสุดท้าย (บอสสายราก Hunger C1-5/C2-1/C2-5 = "รากเหี่ยว รสไหลกลับ" ไม่ใช่ปลดปล่อย) → 🌱 รสคืนเมล็ดหัวใจ แตกหน่อ · C3-5 เหลือ 2 ช็อตแล้วต่อคอมิกตอนจบ · ใบ 106 ส่งอาร์ตครบ 19 ไฟล์ · รอผูก
  - **แจ้งเตือน + Daily Streak v8.3.85 (แนว Duolingo):** `@capacitor/local-notifications` 8.3.1 · `Notify` เตือนสวนเสร็จ (ตรงเวลา) · ภารกิจรายวัน 19:00 พรุ่งนี้ · หายไป 48 ชม. / 7 วัน (Ruby พูดกวนขึ้นเรื่อย ๆ `NOTIFY_LINES`) · ขอสิทธิ์หลังชนะ C1-2 โดย Ruby อธิบายก่อน · Settings ⏰ Reminders · `Streak` 🔥 วันที่เคลียร์ด่าน/Delve node ติดกัน · Freeze 1/สัปดาห์ · รางวัล 7/30/100 วัน · Ruby ทักตอนกลับมาหลังหายไป ≥2 วัน
  - **🎪 อีเวนต์รายสัปดาห์ v8.3.86 (อาร์ตใบ 107 v8.3.87: ไอคอน + หิมะเทศกาล):** `Events` (src/09) หมุน 6 อันทุกวันจันทร์ (`WEEK_EVENTS`: Lucky Situations · Gold Rush · Boss Rush Week · Deep Delve Week · Boss of the Week · Invasion Week) · เปิดหลังจบ C1 (`FEATURE_OPEN.event=5`) · เป้า 3 ขั้น `EVENT_GOAL` 3/8/15 แต้ม · 🍪 Cookie + ร้าน `EVENT_SHOP` (จำกัดต่อสัปดาห์) · ❄️ Winter Festival 15 ธ.ค.–5 ม.ค. (`EVENT_FESTIVAL`) · หน้า `buildEvent` + ปุ่ม `lobbyEventBtn` · อาร์ตใบ 107 ส่งครบ 11 ไฟล์ · รอผูก
  - **หน้า Event ใหม่ v8.3.177 (เจ้าของเลือกแบบ A หน้าเดียว):** ป้ายเทศกาล + หีบเป้าหมาย 3 ใบบนหลอดเดียว + การ์ดภาพ Hunger Rifts / Hunger’s Mouth + Cookie Shop 5 การ์ด · หน้าย่อย Rift 6 หน้าใช้กรอบและพื้นหลังชุดเดียวกัน · ใช้อาร์ตเดิม รางวัลและราคาไม่เปลี่ยน
- **แก้ตัวช่วยค้าง / ด่านช้าค้าง / เมมกราฟิกเต็ม v8.3.195:** ลบตัวช่วยเมื่อออกจากด่าน · ความเร็วกลับปกติหลังสโลว์โมเสมอ · Android ใช้ชีตเอฟเฟกต์/มอนสเตอร์ใบใหญ่ที่ครึ่งความละเอียดใน GPU (ในด่าน 485–560 → 280–303 MB) · Taro Sentry Build ดาเมจ −30%
  - **แก้อมตะค้าง v8.3.194:** สปอร์/กำแพงหนาม/วงหดใน Combat Situation เคยให้อมตะเป็นพันวินาทีและติดข้ามด่าน ตอนนี้ 0.4 วิทุกครั้ง
  - **ล็อกอิน Google ในแอป v8.3.193:** Google → หน้าเว็บเกม → เปิดแอปให้เอง + ปุ่มสำรอง (เดิม Chrome ค้างโหลด)
  - **รายงาน Closed test:** `docs/telemetry/CLOSED_TEST_REPORT.md` (คนกลับมาเล่น · โฆษณา · จุดที่เลิกเล่น)
  - **Rankings ซ่อนสนิท v8.3.192:** แท็บซ่อนอยู่แล้ว · หยุดส่งชื่อ/คะแนนขึ้นคลาวด์
  - **Delete Account v8.3.191:** ลบบัญชีและข้อมูลได้ใน Settings → Account
  - **เสียง Ruby A42 v8.3.190:** ประโยคใหม่ของ Grandma’s Pot 2 + Hunger’s Mouth 1 (ElevenLabs)
  - **แผงอบ Golem ขึ้นเอง v8.3.189:** ไม่มีเตาในแมพแล้ว · มีชิ้นส่วนครบ 3 → แผงอบขึ้นเอง 1 ครั้งต่อด่าน · Later เก็บชิ้นไว้ด่านหน้า
  - **ทางเลือกเป็น popup v8.3.188:** Golem ถาม Bake now / Keep gathering + เครื่องเทศแตะเปิดปิด · Vault Altar / Trial เลือกคำสาปทันที · Seasonal Harvest เลือกฤดูถัดไปเมื่อเต็ม
  - **Grandma’s Pot หม้อเดินตาม v8.3.187:** ไม่มีวง ไม่ขัง · ฆ่ามอนเติมหม้อ รอบละ 15 วิ · เต็มแล้ว popup Serve / Salty ×1.3 / Spicy ×1.5 · ภารกิจรองและ Bounty ถาม Start / Skip ก่อนเริ่ม
  - **Settings จัดกลุ่ม v8.3.186:** Sound / Gameplay / Account · แถวสูง 52px · เลื่อนหน้าได้
  - **จุดแดงน้อยลง v8.3.185:** ขึ้นเฉพาะของที่รับหรืออัปได้จริง · หน้า Updates โชว์ 20 เวอร์ชันล่าสุด · แก้ข้อความล้นใน Lobby / Awards / Merge / Event
  - **ฟอนต์เดียวทั้งเกม v8.3.184:** NunitoUI ทุกข้อความ · ตัวหนังสือไม่เล็กกว่า 10px (`uiTextStyle` ใน src/30) · หัวหน้าจอแบบเดียวทุกหน้า
  - **เก็บงานหน้าจอ v8.3.183:** Codex / Bestiary / Recipe Book / Story / News / Heroes / Rank Rewards ไม่มีข้อความทับหรือล้นแล้ว
  - **อีกสักด่าน v8.3.182:** ปุ่ม Next Stage หลังชนะ · หน้าแพ้บอกว่าบอสเหลือเลือดกี่ % · Golden Mochi (ไม่ได้เลเวล 30 วิ → มอนทองให้ EXP 1 เลเวล ≤3/ด่าน) · Unique โดน 10 ตัวขึ้นไปคืนคูลดาวน์ 25% · การ์ดบอก “1 more → Evolution”
  - **การ์ด Mutation / Evolution v8.3.181:** ใช้การ์ดธีมเดียวกับหน้า Level Up แสดงคำอธิบายเต็ม (เลิกใช้สมุดสูตรกับทั่ง) · v8.3.180 เงามอนครบทุกตัว
  - **หน่วยความจำกราฟิก + Garden/Heroes/Bazaar v8.3.178:** Android เปลี่ยนหน้าเมนู = คืนภาพหน้าอื่นทันที และเข้าด่าน = คืนภาพเมนูก่อนโหลดภาพด่าน (วัดบนเครื่องจำลอง: เมนู 399 → ~340 MB · เข้า C1-5 622 → ~525 MB) · ฉาก Mochi Garden กลับมา (คีย์ `pt_*` ถูกตัดผิดใน v8.3.94) · คำอธิบายตัวรองครบ · Sugar Chest เริ่มที่ iLv สูงสุด
- **ความก้าวหน้า:** **Gear แบบ Archero 2** (`GEAR_SIMPLE`: มีแถว Mod ในตัว อัปเลเวลด้วย 🍬 Sugar + 🟢 Twist Cream ไม่ล้มเหลว · Merge เพิ่มแถว Mod และคืนทรัพยากรอัปเกรด 100% · **สุ่ม Mod 1 แถวใหม่ด้วย 🟢10 + 🍬300 หลังจบ Chapter 2 และดรอป Twist Cream ในด่านลดครึ่ง (v8.3.174)** · สกุล Delve `💎 Crystal Glaze` รีโรลแถว / `👑 Crown Icing` ดัน Tier แถวเมื่อปลด Endgame) · Flavor Weave & Rank + Rank Rewards (Rank 1–10 · Rank 1–4 เลือก 1 ใน 2 · Rank 5+ เลือก 1 ใน 3 · v8.3.114) · **🌸 Mochi Garden** (ส่งฮีโร่และโมจิผู้ช่วยเดินเก็บของออฟไลน์ 1/4/8 ชม. แทน Expedition) · Bazaar · Rewards (Login 30 วัน / Daily / Awards) · Codex (Recipe Book / Bestiary)
- **บริการและรายได้:** Cloud Save (Google) · โฆษณา rewarded แบบทดสอบ (`ADS_TEST=true`) · ห้ามขายพลัง (เงินจริงอนาคตได้ 🍭 Lollipops ใช้เฉพาะแฟชั่น/Pass · 🧶 Thread ได้จากการเล่นเท่านั้น) · ปุ่ม 🐞 รายงานบั๊ก/ส่ง error อัตโนมัติ (`BETA_BUILD=true` → Supabase `qa_reports`) · บอท QA เล่นอัตโนมัติทุกคืน
- **ระบบที่ซ่อน/เลิกแล้ว:** หน้า Affix Forge เดิม (`→ Archero Gear` v8.3.33) · Temple Expedition (`→ Mochi Garden` v8.3.34) · Boss Rage & Stage Ambience (ปิด v8.3.31) · Shovels & Ancient Perks (ลบ v8.3.15/20) · Kitchen (ซ่อน v8.2.52) · Reward Inbox / Miners (เลิก v8.2.54) · Dig/Patrol · Overcharge · Midnight Kitchen Endless · ไฟล์อาร์ตของ Expedition/Patrol/Lost Wisps เลิกส่งในแอป (v8.3.94 ECRS ขนาดแอป → 159.7 MB)

## อัปเดตล่าสุด

ดู `CLAUDE.md` (Latest delivery) และ `docs/DELIVERIES.md` (2 รุ่นล่าสุดแบบเต็ม) · ประวัติในเกมอยู่ที่ `CHANGELOG` ใน `src/01-changelog.js` · ประวัติเก่า [CLAUDE_HISTORY](docs/CLAUDE_HISTORY.md)

| ช่วง | สิ่งที่เปลี่ยน |
|---|---|
| v8.3.54–66 | ระบบตัวช่วย Support Hero กระโดดร่าย Unique ทุก 25 วิ · ฉากเปิด/ฉากเรื่อง Full-screen Cinematic + พากย์ Ruby ใหม่ · เสียง ElevenLabs A24–A29 · ล้าง SW cache เก่า + หน่วง Save ขณะสู้ + แก้ป้ายเตือนท่าบอส |
| v8.3.31–45 | Gear แบบ Archero 2 + สกุล Delve (Glaze/Crown) · Mochi Garden แทน Expedition · ปลดทุกฮีโร่ตั้งแต่เริ่ม · เนื้อเรื่อง Draft 4 (Seedbearers) · ปิด Boss Rage |
| v8.3.10–30 | แยกซอร์สโค้ดเป็น `src/00–30` · Continuous Combat + Combat Situations ครบ 15 ด่าน · วัตถุภารกิจรองในแมพ + Grandma’s Golem แบบ Metamorph |

## การควบคุม

- มือถือ: ลากจอยสติ๊กเพื่อเดิน ใช้ปุ่ม Dash และ Unique บน HUD; Unique บางสายต้องกดค้างแล้วปล่อย ดูคำแนะนำ TAP/HOLD ในเกม
- อาวุธหลักโจมตีอัตโนมัติ เก็บ EXP และเลือกอัปเกรดระหว่างรัน (แตะการ์ด 2 ครั้งเพื่อยืนยัน)
- คอมพิวเตอร์: WASD/ลูกศรเดิน, Space/Shift แดช, E/J ใช้ Unique, F สลับ Cocoa Flicker, Esc/P หยุดเกม, 1–4 เลือกการ์ด
- คอมพิวเตอร์แสดงเกมในกรอบแนวตั้ง 9:16; ข้อความที่ผู้เล่นเห็นในเกมเป็นภาษาอังกฤษ

## รันและตรวจงานในเครื่อง

ใช้ Node.js 22 สำหรับ workflow Android; Pages workflow ปัจจุบันใช้ Node.js 20

```sh
npm install
npm run build:game
npm run check
npm run build:www
python3 -m http.server 8080 --directory www
```

เปิด http://localhost:8080/ หรือใช้ `npx serve .` เพื่อดู source โดยตรง การตรวจอัตโนมัติครอบคลุม syntax, content/balance contracts, asset และ regression หลายระบบ แต่ยังต้องเล่นบนมือถือจริงเพื่อยืนยันความสนุก สมดุล การแตะ และ FPS

## Android, เว็บ และการอัปเดต

| รูปแบบ | วิธีทำงาน | ใช้สำหรับ |
|---|---|---|
| Debug APK | Capacitor โหลดเกมจาก GitHub Pages ตาม `server.url` | ทดสอบ; อัปเดตเกมหลัง Pages deploy สำเร็จ ส่วนการเปลี่ยน native shell อาจต้องลง APK ใหม่ |
| Store-like APK | ฝังไฟล์เกมทั้งหมดไว้ในแอปเหมือน Play Store (ไม่มี `server.url` · แจ้งเตือนเมื่อมีรุ่นใหม่) | ทดสอบความครบของอาร์ต/เสียงและขนาดแอปจริงบนมือถือ (`store-apk-latest`) |
| เว็บ / PWA | GitHub Pages พร้อม service worker cache (ล้างไฟล์ hash เก่าอัตโนมัติ) | เล่นผ่านเบราว์เซอร์; ตรวจเลขเวอร์ชันที่มุมจอเทียบกับรุ่นล่าสุดเสมอ |
| Signed AAB | Release workflow ลบ `server.url` แล้ว bundle เกมในแอป | เตรียมขึ้น Play Store; ต้องมี signing และทดสอบ release จริง ไม่ใช้ live update จาก Pages |

### รับ APK ทดสอบ

1. ใช้ลิงก์ APK ด้านบน หรือ Actions → **Build Android APK** → เลือกรันที่สำเร็จ → artifact `mochi-mayhem-debug-apk` (หรือ `mochi-mayhem-store-test-apk`)
2. แตก ZIP แล้วติดตั้ง APK บน Android (ลงทับรุ่นเดิมได้ตั้งแต่ v8.3.18 ที่ใช้ fixed debug keystore)
3. Workflow บนสาขาหลักของเกมอัปเดต rolling release `latest` และ `store-apk-latest`; tag `v*` สร้าง release แยกรุ่น

### เผยแพร่เว็บ

สาขาที่ใช้จริงคือ **`claude/vampire-survival-mobile-game-yo9e8w`** เท่านั้น แม้ workflow จะ trigger จากสาขาอื่น แต่ environment ปัจจุบันไม่ยอมให้สาขาอื่น deploy และรันเหล่านั้นอาจยกเลิกรันหลักผ่าน concurrency group เดียวกัน

ตั้ง Settings → Pages → Source: GitHub Actions แล้วตรวจ **Deploy Web (GitHub Pages)** ของสาขานี้จนสำเร็จ ก่อนอ้างว่าเว็บ/แอป live อัปเดต ตรวจ `version.json` ของเว็บเทียบกับ `GAME_VERSION` เสมอ

ทุกครั้งที่ปล่อยเวอร์ชัน ตรวจว่า run **Deploy Web (GitHub Pages)** และ **Build Android APK** ของสาขานี้สำเร็จก่อนบอกว่า live (ขั้นตอนอยู่ใน skill `release`)

ขั้นตอน signed release: [RELEASE_SIGNING](docs/RELEASE_SIGNING.md) · ร่างข้อมูลสโตร์: [STORE_LISTING](docs/STORE_LISTING.md)

## โครงสร้างและเอกสาร

| ที่อยู่ | หน้าที่ |
|---|---|
| `src/00–30-*.js` | ซอร์สโค้ดจริงของเกม (23 ไฟล์ · แก้ที่นี่แล้วรัน `npm run build:game` · ดู `src/README.md`) |
| `game.js` | ไฟล์รวมที่สร้างจาก `src/` สำหรับรันเกม, สแกน asset และรันชุดเทส |
| `index.html`, `phaser.min.js`, `sw.js` | หน้าเริ่มเกม, เอนจิน Phaser ที่เก็บใน repo และ Service Worker แคชไฟล์ |
| `assets/art/`, `assets/audio/`, `assets/vfx/` | ไฟล์ภาพและเสียง runtime ที่แพ็กแล้ว; ใช้ path ที่ลงทะเบียนจริงในเกมเป็นหลัก |
| `assets/incoming/` | ต้นฉบับอาร์ต/เสียง, manifest, prompts และหลักฐาน QA (ไม่แพ็กลงแอป) |
| `data/forge-mods.json` | แค็ตตาล็อกแถว Mod ของอุปกรณ์ |
| `scripts/`, `tests/` | Build, packing, validation, QA bots และชุดเทส regression 300+ ไฟล์ |
| `capacitor.config.json`, `.github/workflows/` | Native shell และ workflow APK / Store APK / Pages / AAB / QA Bots |
| `docs/PROJECT_SUMMARY_TH.md` · `docs/STATUS.md` | ภาพรวมระบบ · สถานะอาร์ต/เสียง/QA ปัจจุบัน (อัปเดตทุกครั้งที่ปล่อยรุ่น) |
| `docs/art_orders/README.md`, `docs/audio_orders/` | ดัชนีใบสั่งอาร์ตและใบสั่งเสียง ElevenLabs |
| `AGENTS.md`, `CLAUDE.md`, `docs/SESSION_HANDOFF.md` | กติกาทำงานและ checkpoint สำหรับผู้พัฒนาต่อ |
| `docs/GAME_PILLARS.md` · `docs/LAUNCH_RULES.md` · `docs/ECRS.md` | เสาหลักของเกม · กฎทางไปปล่อยเกม · แผนลดและยุบรวมระบบ |

`www/`, `android/` และ `node_modules/` สร้างตอน build ไม่ commit; `build-www.mjs` คัดลอกเฉพาะ runtime assets ที่อ้างอิงและสร้าง `version.json` จากเกม

## งานถัดไป

1. เจ้าของเล่นเทสบนมือถือเพื่อตรวจสมดุลช่วงต้น–กลางเกมและเคลียร์รายการใน `docs/QA_PENDING.md`
2. QA มือถืออาร์ตที่ผูกแล้ว: ใบ 111 Hunger Rift (v8.3.134) · ใบ 104 ตัวช่วย + ใบ 108 ของตก/จานคุณยาย (v8.3.135) · เสียงพากย์เดิม 28 บท Eleven v4 (v8.3.136) (`docs/STATUS.md`)
3. รอตัดสินใจเพิ่มเติม: Seal the Seed Rift สั้นลง · ล็อกอิน Google แบบ native (ตั้ง Android OAuth client SHA-1)
4. Closed test 25 ธ.ค. → ดูตัวเลขผู้เล่นจาก Supabase (D1/D7/screen funnel) → ทำ ECRS ขั้น C/R → Production (`ADS_TEST=false` · `BETA_BUILD=false`)

## จุดเริ่มต้น

สร้าง repository **23 สิงหาคม 2026 เวลา 07:45 น. (ไทย)**; [คอมมิตต้นแบบแรก](https://github.com/hardza1230/Survival-like-Mobile-Game/commit/dc610539d72919d7d9f1efd616fa6dd97cbdf9a7) เวลา 08:32 น. วันเดียวกัน เป็นเวลาปฏิทินต่อเนื่องของการพัฒนาด้วยผู้กำกับ (เจ้าของ) ร่วมกับ AI
