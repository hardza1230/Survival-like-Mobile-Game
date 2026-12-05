# สรุปโปรเจกต์ Mochi Mayhem: FLAVORBOUND

ตรวจล่าสุด: **5 ธันวาคม 2026 (Asia/Bangkok)** · ตรวจกับโค้ดจริง
ฐานโค้ด: **v8.3.100** · `game.js` ~28.9k บรรทัด (สร้างจาก `src/00–30-*.js` รวม 23 ไฟล์)
สาขาหลัก/เผยแพร่: `claude/vampire-survival-mobile-game-yo9e8w` · เป้า **Closed test บน Google Play 13 ธ.ค.** (แพ็กเกจ `com.oheart.mochimayhem`)

## ขอบเขตปัจจุบัน

เกม survival-like มือถือแนวตั้ง Phaser 3 + Capacitor + GitHub Actions + GitHub Pages · Story **3 Chapter / 15 ด่าน**

| ส่วน | สถานะในโค้ด |
|---|---|
| Story | Rise from Below (0–4) · The Ferment Garden (5–9) · Throne of the First Seed (10–14) · เนื้อเรื่อง Draft 4 (*Seedbearers*) · บทเปิดและฉากเนื้อเรื่องแบบ Full-screen Painted Cinematic พร้อมเสียงพากย์ Ruby (`eleven_v4`) · ระบบต่อสู้ต่อเนื่อง (`_v83Run`) มี **Combat Situations** ทุกเวฟ สุ่มจากกองเดียว `SIT_POOL` 46 ใบ 5 เทียร์แบบไอเทม (v8.3.83) + การ์ดพรีวิวก่อนเข้าด่าน |
| ฮีโร่ & ตัวช่วย | 6 ตัวเปิดให้เล่นครบตั้งแต่เริ่ม (`HEROES_ALL_OPEN=true`: momo, mint, cocoa, taro, yuzu, sesame) พร้อมป้ายสไตล์และความยาก · คนละ 3 Build Path + Unique + Talent ราย Build · เปลี่ยนตัวหลักได้ทุกเมื่อ (★ Set as Main · v8.3.89) · **Support Hero** (ปลดหลังผ่าน C1-2): เลือกตัวช่วย 1 ตัวได้โบนัสติดตัว +5% · ผู้เล่น**กดปุ่มเรียกเอง** (ซ้ายปุ่ม Dash · เกจ 25 วิ ฆ่าเร่ง 0.15 วิ/ตัว สูงสุด 2 เท่า · ไม่มี Auto · v8.3.88) แล้วกระโดดลงมาบัพ 8 วิ (`SUPPORT_BUFF`: Momo +25% ความเร็วตี +15% คริ · Mint โล่ 20% HP + ศัตรูใกล้ช้า 30% · Cocoa รับดาเมจ −35% + กระแทก · Taro วง +30% ดาเมจ +15% · Yuzu ฮีล 15% + 2%/วิ · Sesame คูลดาวน์ Unique ลดครึ่ง + สกิล −30% · v8.3.90 เลิกปล่อย Unique/เลือกแบบ Unique) · สกินและแฟชั่นเคลื่อนไหวใน Wardrobe |
| ภารกิจ | 23 แบบใน `WAVE_OBJECTIVES` · ในโหมดต่อเนื่องมีวัตถุ **Side Mission** ในแมพให้เดินชนเพื่อเริ่มภารกิจเสริม (C1 ฉบับครึ่งเวลา/เป้า · C2–C3 ฉบับเต็มข้ามเวฟ) + เตาประกอบ **Grandma’s Golem** แบบ Metamorph · Pact Relics · Mission Atlas |
| Clear the Fog (v8.3.93) | `CLEANAIR_V3` สภาพอากาศแบบ Delirium แทน Lost Wisps (มืด/ตามหา Wisp): `fogWxSpawn`/`fogWxTick` หมอกสีอ่อน `FOG_COL` ความทึบ `FOG_ALPHA` 0.30 + ก้อนหมอกลอย · ทุกมอน (ไม่รวมบอส) HP +25% ดาเมจ +15% (`fogWxBuff` · ถอดดาเมจคืนตอนจบ) · `fogWraith` ทุก 6 วิ (มอนเดิมย้อมสีหมอก HP ×3 · พร้อมกันสูงสุด 4 · รอใบสั่งอาร์ต) · รอด `FOG_SEC` 45 วิ = ผ่าน · ฆ่า Wraith ตัวละ +10% รางวัลภารกิจ (`o._fogMul` คูณ Sugar + จำนวน Currency · สูงสุด +100%) · ไม่มีมอนเงาและฉากมืดตอนเริ่มแล้ว · โบนัสดาว = โดนไม่เกิน 8 ครั้ง · Delve โหนด Delirium ใช้ระบบนี้ · Ruby เงียบจนกว่าเสียง A30 มา |
| รางวัลภารกิจรอง (v8.3.92) | `missionRewardLine` บอกรางวัลตอนเริ่ม (การ์ดภารกิจ / แบนเนอร์ภารกิจรอง / ภารกิจซ้อน) · จบ = `missionBox`: กล่อง `prize_chest` ตก + ลำแสง `MSN_BOX` ขาว (Sugar อย่างเดียว) / ฟ้า (Currency) / ม่วง (กล่อง Gear) / ทอง (เวฟทองหรือโบนัส) + เสียง `box_reveal_*` + slow-mo 0.6 วิ (`msnSlowMo`) ของซ่อนในกล่องจนเปิดที่ 0.65 วิ · ตัวเลขรางวัลเท่าเดิม · `pickupLog` ประวัติเก็บของด้านซ้าย (รวมชนิดเดียวกัน สูงสุด 5 แถว จางใน 2.6 วิ · Sugar/Currency/กล่อง Gear) |
| บอส | มินิบอสกลางด่านพร้อมทางเลือก Crossroads (แลกเลือดเอาดาเมจ / ฟื้น HP) · วงล้อรางวัลแบบ Dokapon (v8.3.91 · `miniPrizePool`): Sugar ×1.5 (`WHEEL_SUGAR_MUL`) + บัพ 30 วิ น้ำหนัก 5 (`wheelBuff`: Sugar Rush +25% ดาเมจ · Swift Feet +20% ความเร็ว · Magnet ดูด EXP ทั้งจอ · Candy Shield กัน 3 ครั้ง) + ช่องโทษน้ำหนัก 3 (Sticky Feet −20% ความเร็ว 15 วิ +Sugar · Ambush มินิบอส 3 ตัว ฆ่าครบได้กล่อง Gear · Sour Candy −15% HP +Sugar) · Chapter 1 ไม่มีช่องโทษ · บอสใหญ่ 3 เฟสพร้อมท่าสนามและวัตถุให้ Dash เตะสวนกลับ (สตั้น 2 วิ) · บอส Ch2–3 มี **Boss Twist** ที่เลือด 60% และ 30% · ปิด Boss Rage และไม่เร่งคูลดาวน์ท่าใน Story (`STORY_BOSS_AGGRO=1`) · Story: วงเตือนท่าบอส/ลำแสงชาร์จนานขึ้น 0.2 วิ และเข้มขึ้น (`STORY_TELE_ADD_MS` · `teleMs` · Delve เท่าเดิม · v8.3.99) |
| Endgame | Mochi Delve (Recipe Maps · ความดุบอสไต่ตามความลึก `DELVE_AGGRO_STEP`) · Rift · Pinnacle · ห้อง Trial/Siege/Domain · Boss Rush ซ่อน |
| Delve สนุกเท่า Story (v8.3.81) | Situation ตามหลอด Hunger (`DELVE_SIT_AT` 20/45/70% · Floor 10+ Mythic ×2) · Boss Twist (ชั้นตื้นยืมชุด Ch2) · Gold Wave 5%/node · Streak `delveStreak` +15%/ขั้น สูงสุด 5 (Sugar · โอกาส Glaze/Icing · เลื่อนเกรด Gear · ตาย/ออกกลางทาง = 0) · Risk `DELVE_RISKS` (Frenzy มอน +25% เร็ว → Sugar/Glaze +30% · Twin Elites → Epic/Legend +40% · Glass Cannon HP −25% ดาเมจ +20% → Thread/EXP +35%) · Shrine `DELVE_SHRINE` เลือก 1 ใน 3 ต่อ node (ตัวช่วย CD −40% · ศัตรูตายระเบิด · ระยะ +45% วิ่ง +20%) · node พิเศษ Glaze Vein (มอน HP +30% · 💎×2 👑×1) / Boss Gauntlet (ไม่มีฝูง · แชมป์ 3 ตัว · Rare+Epic) / Deep Delirium (ภารกิจหมอกวนทั้ง node) / Golden Vault (หายาก · Piñata/Caravan · Sugar 150+20×ชั้น + Gear 3) · Pinnacle Guardian ทุก 5 ชั้น (อาร์ต Pinnacle · HP ×1.8 · 👑×1 + Epic/Legend · เหรียญ 🏅 ครั้งแรก) |
| เล่นซ้ำ Story (v8.3.82) | ด่าน C1–C3 ที่เคลียร์แล้วเล่นเหมือนครั้งแรก (`storyReplayContinuous` · `_storyReplay`) · ภารกิจรองฉบับเต็ม · อีเวนต์สุ่ม Treasure/Shrine/Rare Elite/Merchant ทุก 60–90 วิ · Run Trait คงเดิม · รางวัลตามเวฟเท่าครั้งแรก · หลอด `REPLAY_GOAL`/Bounty เลิกใช้ใน Story |
| Combat Situations กองเดียว (v8.3.83) | 46 ใบใน `SIT_POOL` · เทียร์ Common/Rare/Epic/Legend/Mythic น้ำหนัก `SIT_RARITY_WEIGHT` 60/25/10/4/1 · Sugar โบนัส 0/12/22/40/60 · XP ×1/1.25/1.5/2/2.5 · C1 Epic+ ×`SIT_C1_HIGH_MUL` 0.5 · ท่าประจำด่าน `SIT_STAGE_THEME` ×2 · แจ็กพอต: Epic = ของ Rare เดิม, Legend/Mythic = ของ Mythic เดิม · กรอบการ์ดพรีวิวใช้สีเทียร์ (วาดด้วยโค้ด) |
| ฉากหลังชนะบอส (v8.3.84 · อาร์ต v8.3.87) | `bossCutscene61`: Fall `cs106_bNN_fall` ใบ 106 ไม่มีมงกุฎ (ไม่มีไฟล์ → `cs61_bNN_fall` + `BOSS_FALL_TINT`) · ช็อตสุดท้าย `cs106_chN_sprout` → `cs_boss_NN_memory` อดีต → release (`cs61_bNN_freed` · บอส `BOSS_HUNGER_ROOT` [4,5,9] ไม่มีรูปจริง + `BOSS_ROOT_LINE`) → onward + `BOSS_SPROUT_LINE` · บอส 15 = 2 ช็อต → s16 · อาร์ต 106 ส่งครบ 19 ไฟล์ · รอผูก |
| แจ้งเตือน + Daily Streak (v8.3.85) | `Notify` (src/09): id 7100–7103 สวน · 7110 รายวัน 19:00 (`NOTIFY_HOUR`) · 7111 +48 ชม. · 7112 +7 วัน · ตั้งใหม่ทุกครั้งที่แอปเข้าพื้นหลัง (`appStateChange`) · ขอสิทธิ์ `lobbyNotifyAsk` หลัง C1-2 · `Streak` (src/09): `STREAK_FREEZE_WEEK` 1 · `STREAK_MILESTONES` 7/30/100 วัน = Sugar 500/2000/6000 + Thread 10/40/120 · ป้าย 🔥 ใต้โปรไฟล์ Lobby · `lobbyRubyReturn` |
| อีเวนต์รายสัปดาห์ (v8.3.86 · อาร์ตใบ 107 v8.3.87: `EVENT_ART_KEYS` menu-lazy `loadEventArt` · `lobbyFestival` หิมะ+พวงมาลัย) | `Events` (src/09): สัปดาห์นับจาก `EVENT_EPOCH` วนครบ 6 อัน (`WEEK_EVENTS`) · เปิดหลังจบ C1 · แต้มจากเคลียร์ด่าน/โหนด Delve (`eventClearCue`) · เป้า `EVENT_GOAL` 3/8/15 รางวัล `EVENT_REWARD` · 🍪 `eventCookies` ร้าน `EVENT_SHOP` · Lucky = `luckyMul` ใน `rollCombatSituation`/`delveSitPick` · Gold Rush = `goldChance` · Deep Delve = `delveStep` + `delveSave` · Boss Rush Week เปิดหน้า `bossrush` ที่ซ่อนไว้ · Boss of the Week = `startBotw` (Boss Rush 1 ตัว Hard · `botwRecord`) · Invasion = `tickThief`/`thiefCaught` · เทศกาลหนาว `EVENT_FESTIVAL` |
| ความก้าวหน้า | **Gear แบบ Archero 2** (`GEAR_SIMPLE=true`: มีแถว Mod ตามระดับ อัปเลเวลด้วย 🍬 Sugar + 🟢 Twist Cream ไม่ล้มเหลว · Merge เพิ่มแถว Mod และคืนทรัพยากรอัปเกรด 100% · สกุล Delve `💎 Crystal Glaze` รีโรลแถว / `👑 Crown Icing` ดัน Tier แถวเมื่อปลด Endgame) · Flavor Weave & Rank + Rank Rewards · **🌸 Mochi Garden** (`GARDEN_ON=true` ส่งฮีโร่ 1–3 ตัว + โมจิผู้ช่วยเดินเก็บของออฟไลน์ 1/4/8 ชม. แทน Expedition) · Bazaar · Rewards (Login 30 วัน / Daily / Awards) · Codex (Recipe Book / Bestiary) |
| ปิด/ซ่อน | หน้า Affix Forge เดิม (`GEAR_SIMPLE=true` v8.3.33) · Temple Expedition (`→ Mochi Garden` v8.3.34) · Boss Rage & Stage Ambience (ปิด v8.3.31) · Shovels & Ancient Perks (ลบ v8.3.15/20) · ฉากช่วยฮีโร่แบบเก่า (`HERO_RESCUE_SCENES_ON=false` v8.3.42) · Kitchen (`KITCHEN_ON=false` v8.2.52) · Reward Inbox / Miners (`v8.2.54`) · Dig/Patrol · Overcharge · Midnight Kitchen Endless |
| รายได้ | โฆษณา rewarded (AdMob + UMP · `ADS_TEST=true` ช่วงทดสอบ) · ห้ามขายพลัง · เงินจริงอนาคตซื้อ **🍭 Lollipops** ใช้ได้เฉพาะของแต่งตัวและ Pass · **🧶 Threads** ได้จากการเล่นเท่านั้น |
| ความรู้สึกตอนเล่น | สกิล Unique พร้อมแล้ววงเรืองแสงชัดขึ้น · ปล่อยไว้ 10 วิ = ปุ่มเด้ง + เสียงเตือน (ไม่เกิน 1 ครั้ง/20 วิ) · กด Unique = หยุดภาพ 60ms + จอสั่นเบา + ซูมเข้า 6% ครึ่งวิ (ไม่เกิน 1 ครั้ง/3 วิ · ตั้งค่าลดเอฟเฟกต์ = ไม่ซูม) (`uniqueNudge` / `uniquePunch` · v8.3.99) |
| QA & ความลื่น | ปุ่มเร่งความเร็ว x1–x4 ในด่าน = เครื่องมือทดสอบ เห็นเฉพาะ GM (`speedBtnOn` · v8.3.98) · ล็อก 60 FPS (`FPS_CAP` ตัวจำกัดเอง กันจอ 90/120Hz ร้อน) · Settings → 🔋 Frame Rate เลือก 30 FPS ประหยัดแบตได้ มีผลทันที (`FPS_CAP_SET` v8.3.97 · เกณฑ์ลดเอฟเฟกต์เทียบเพดาน) · ลดเอฟเฟกต์อัตโนมัติเมื่อ FPS ต่ำ (`PERF`) · เงาของดรอปและเอฟเฟกต์ใช้ pool (v8.3.95) · ปุ่ม 🐞/ส่ง error อัตโนมัติ **เอาออกจากผู้เล่นแล้ว v8.3.95** (`QA_PLAYER_ON=false` เหลือ GM + บอท) · สถิติจบด่าน/เหตุการณ์ (`BETA_BUILD=true` → `run_stats`) เก็บถึงจบ Closed test · บอท QA รันทุกคืน (GitHub Actions) · `bash scripts/ci-checks.sh` · SW ล้างไฟล์ asset hash เก่าอัตโนมัติ · หน่วงการเขียน `Save.save()` เฉพาะขณะต่อสู้แล้วบังคับเขียนทันทีเมื่อพัก/จบด่าน/พับแอป |
| เส้นทางผู้เล่นใหม่ (v8.3.96) | แตะ title → ฉากเปิด s00 (แตะข้ามหน้าได้หลังค้าง 1.2 วิ `CINE_TAP_MIN_MS`) → เลือกฮีโร่แรก (หน้าเผยฮีโร่ใช้อาร์ตการ์ด) → บทสอน Ruby (หลุดมา Lobby ก่อนจบสอน = พาเข้าบทสอนเอง `newPlayerAutoTutorial`) · ปลดระบบทีละนิด (`FEATURE_OPEN`): C1-1 Bazaar + Equipment (บทสอน Gear) + Rewards (Daily Quests · Achievements · ปฏิทินล็อกอิน · v8.3.100 เจ้าของ) · C1-2 Forge/Merge · C1-3 Activities + News · C1-4 Recipe Book/Skills/Bestiary · C2 Mochi Garden + อีเวนต์ · กด Quit ส่งบริบทหน้าจอไปกับสถิติ (`quitContext`) |
| Cloud | Cloud Save (Google sign-in · ตรวจเซฟชนกันข้ามเครื่อง) · Ranking ซ่อนไว้รอเซิร์ฟเวอร์ตรวจคะแนน |

สถานะในโค้ดไม่ได้ยืนยันว่าผ่านบาลานซ์/FPS บนมือถือทุกระบบ — เจ้าของทดสอบบนมือถือเอง รายการรอตรวจอยู่ที่ `docs/QA_PENDING.md`

## งานถัดไป

1. เจ้าของ QA มือถือเพื่อเช็กสมดุลช่วงต้น–กลางเกมหลังเพิ่มระบบ v8.3 และเคลียร์รายการใน `docs/QA_PENDING.md`
2. ตรวจและผูกอาร์ตใบ 104 เมื่อผลิตเสร็จ (`docs/STATUS.md` · `docs/PENDING_ART_AUDIO_ORDERS.md`)
3. รอตัดสินใจ: ปรับ Seal the Seed Rift ให้สั้นลง · ตั้งค่า Android OAuth client SHA-1 สำหรับล็อกอิน Google แบบ native
4. Closed test 13 ธ.ค. → เก็บตัวเลข D1/D7 และหน้าที่มีคนกดจริงจาก Supabase → ทำ ECRS ขั้น C/R (`docs/ECRS.md`) → Production (`ADS_TEST=false`, `BETA_BUILD=false`, ตรวจว่า release ไม่ใช้ `server.url`)

## Build / deployment

- แก้โค้ดใน `src/NN-*.js` แล้วรัน `npm run build:game` · ปล่อยเวอร์ชันด้วย skill `release` (`scripts/bump-version.mjs` ซิงก์เลขเวอร์ชันและวันที่ในเอกสารหลักให้อัตโนมัติ)
- ตรวจ run **Deploy Web (GitHub Pages)** + **Build Android APK** ทุกครั้ง
- Debug APK โหลดเกมจาก Pages (`server.url`) · Store-like APK (`store-apk-latest`) และ release AAB (`release-aab.yml`) ลบ `server.url` แล้วฝังไฟล์ในแอป · ขนาดแอปต้อง < 190 MB (`scripts/check-app-size.mjs` · v8.3.94 = 159.7 MB)
- Store listing ฉบับใช้จริง: `STORE_LISTING.md` · ภาพ `store/screenshots_v8_1/`

## ประวัติย่อ

เริ่ม repo 23 ส.ค. 2026 เวลา 07:45 น. ไทย; root commit `dc61053` เวลา 08:32 น. เป็น Phaser prototype พร้อม joystick/dash, ศัตรู 3 แบบและ level-up · ก.ย. แปลอังกฤษ 100% + ระบบอุปกรณ์และ Android CI · ต.ค. เข้า v6–v7 พร้อม 3 Build Paths ต่อฮีโร่, คีย์บอร์ด, ท่าสนามบอส และระบบใบสั่งอาร์ต/เสียง ElevenLabs · พ.ย. เข้า v8 แก้งบ GPU มือถือ, ตั้งเสาหลัก/ECRS, แยกไฟล์ `src/`, ปรับ Story 15 ด่านเป็น Continuous Combat, เปลี่ยนเป็น Archero Gear + Mochi Garden + ฉากเปิด Cinematic + Support Hero (ครบ **100 วันปฏิทิน** เมื่อ 1 ธ.ค. 2026)

## แหล่งอ้างอิงและวิธีอัปเดต

- Runtime: `src/00-config.js` (`GAME_VERSION`), `src/01-changelog.js` (`CHANGELOG`), `src/README.md`
- อุปกรณ์และสวน: [GEAR_GUIDE](GEAR_GUIDE.html), [PLANS_GEAR_GARDEN](PLANS_GEAR_GARDEN.html), [registry](../data/forge-mods.json)
- ผู้พัฒนา: [CLAUDE](../CLAUDE.md), [workflow](AGENT_WORKFLOW.md), [session handoff](SESSION_HANDOFF.md), [สถานะอาร์ต/เสียง/QA](STATUS.md), [รายการรอ QA](QA_PENDING.md)
- ทิศทาง: [GAME_PILLARS](GAME_PILLARS.md), [LAUNCH_RULES](LAUNCH_RULES.md), [ECRS](ECRS.md), [LESSONS](LESSONS.md), [IDEAS](IDEAS.md)
- Release: [signing](RELEASE_SIGNING.md), [store draft](STORE_LISTING.md)
- ประวัติ: [DELIVERIES](DELIVERIES.md), [CLAUDE_HISTORY](CLAUDE_HISTORY.md), Git commit log

ทุกครั้งที่ปล่อยเวอร์ชัน `scripts/bump-version.mjs` จะอัปเดตเลขเวอร์ชันและวันที่ในไฟล์นี้และ `README.md` ให้อัตโนมัติ และผู้พัฒนาต้องตรวจปรับตารางระบบให้ตรงกับโค้ดจริงใน commit เดียวกันเสมอ (งานแก้เอกสารอย่างเดียวไม่ต้อง bump `GAME_VERSION`)
