> สถานะตรวจ 22 พ.ย. 2026 · runtime v8.2.53 · ตารางด้านล่างคือสถานะจริงของแต่ละใบ (ล่าสุด 92/93 รออาร์ต) · งานค้างให้ AI อีกตัว: `docs/PENDING_ART_AUDIO_ORDERS.md` · 16_CURRENT_ART_BACKLOG.md เป็นประวัติ (18 ต.ค.)

# 🎨 Art Orders — ใบสั่งงานอาร์ตจริงแทนของชั่วคราว

โฟลเดอร์นี้คือ "สัญญา" ระหว่าง **AI ทำอาร์ต** กับ **AI เขียนโค้ด** ของ Mochi Mayhem
เกมตอนนี้ยังใช้ของชั่วคราว (ภาพวาดด้วยโค้ด canvas / อีโมจิ) ในหลายจุด — แต่ละไฟล์ในโฟลเดอร์นี้คือ 1 ชุดงาน

> ⚠️ เกมไม่มีไฟล์ `.svg` แล้ว (release gate ห้าม SVG) — ของชั่วคราวทั้งหมดเป็น canvas/อีโมจิ · ทุกชิ้นใหม่ต้องเป็น **PNG** (พื้นหลังทึบใช้ **WEBP/PNG** ได้)

## ลำดับการอ่าน
1. `00_STYLE_GUIDE.md` — สไตล์/สี/มุมมอง/กฎเทคนิค (**อ่านก่อนทุกชุด**)
2. ตารางสถานะในไฟล์นี้ + `docs/PENDING_ART_AUDIO_ORDERS.md` (16_CURRENT_ART_BACKLOG.md = ประวัติ 18 ต.ค.)
3. `14_REMAINING_ART.md` และ `NEXT_BATCH_REQUEST.md` เป็นประวัติชุดเดิมที่ส่งครบแล้ว; ใช้อ้างอิงสเปก ไม่ใช้เริ่มสร้างซ้ำ
3. ใบสั่งรายชุด (01–12) = สเปกละเอียดของแต่ละ key

> 💰 **กฎประหยัดโควต้า:** ห้ามสร้างทีละภาพถ้ารวมได้ — ไอคอน/ของในฉาก/แผ่น node/เฟรมอนิเมชัน ให้สร้างเป็น **แผ่นรวม (sheet) ครั้งเดียว** แล้วฝั่งโค้ดตัดเอง · ดูกติกาใน `NEXT_BATCH_REQUEST.md` §0

## 🎞️ กฎจำนวนเฟรม (เจ้าของ 22 พ.ย. 2026)
ทุกภาพเคลื่อนไหวในใบสั่งต้องระบุจำนวนเฟรมชัดเจน **ห้ามทำน้อยกว่าที่ระบุ** (ช่วงหลังได้แค่ 4 เฟรม → ดูกระตุก)
- ประกายเล็ก/โดนตี/วิ้ง UI = 6 · VFX ทั่วไป (ฟัน/ระเบิดเล็ก/ร่าย) = 8 · VFX ใหญ่ (ท่าบอส/Unique/ระเบิดใหญ่) = 12
- วนลูป (ออร่า/บ่อพื้น/ประตู) = 8–12 ต่อกันเนียน · ท่าตัวละคร (ตี/Dash/โดนตี) = 6–8 · เดิน = 8 · ท่าโชว์เต็มจอ = 12–16
- 4 เฟรมได้เฉพาะท่าค้างแบบตั้งใจ และต้องเขียนเหตุผลในใบ

## ชุดงาน (Batch) และสถานะ
| # | ไฟล์ | เนื้อหา | จำนวน | ลำดับความสำคัญ | สถานะ |
|---|---|---|---|---|---|
| 65 | `65_DAILY_LOGIN_30.md` | Daily Login 30 วัน: กรอบ ริบบิ้น Ruby ช่องวัน รางวัล ปุ่มและเอฟเฟกต์ | 11 | 🟠 | 🟢 ผูกแล้ว v8.1.43 · รอ QA มือถือ |
| 66 | `66_WARDROBE_COSMETICS.md` | Wardrobe: ปีก 3 · สัตว์เลี้ยง 3 · หางประกาย · ไอคอนร้าน | 8 | 🟠 | 🟢 ผูกแล้ว v8.1.56 · รอ QA มือถือ |
| 67 | `67_WARDROBE_MORE.md` | Wardrobe ชุด 2: ฮาโล · วงใต้เท้า · เอฟเฟกต์พุ่ง · เอฟเฟกต์มอนตาย · ปีก/สัตว์เลี้ยง/หางเพิ่ม · ไอคอน | 18 | 🟠 | 🟢 ผูกแล้ว v8.1.56 · รอ QA มือถือ |
| 68 | `68_SESAME_RUNES_PART2.md` | Sesame ชุด 2: ปุ่มรูน · ลูกแก้ว 3 สี · ไอคอนเวท 10 · ตราร่ายเวท 10 · ไอคอน Talent Runes | 16 | 🟠 | 🟢 ผูกแล้ว v8.1.65 · รอ QA มือถือ |
| 69 | `69_HERO_SKINS.md` | สกินเต็มตัว Festival 6 ฮีโร่ (ภาพ Lobby/roster/ชีตในด่านครบ 49) + ไอคอน/แบนเนอร์ + สัตว์เลี้ยง HD 5 · เลิกขายปีก/ฮาโล/วงแยกชิ้น | 68 | สูง | 🟢 ผูกแล้ว v8.1.108 · รอเจ้าของตรวจบนมือถือ · 68/68 · 6 ฮีโร่ |
| 70 | `70_MOCHI_PATROL.md` | Mochi Patrol: ฉาก 3 Chapter (sky + mid/ground tileable) · มอนโมจิ 6 ตัว · ระเบิด/ของเด้ง · ภาพโหมดหรี่จอ · ไอคอนแถว | 14 | กลาง | 🟢 ผูกแล้ว v8.1.93 · รอ QA มือถือ |
| 71 | `71_MISSIONS_CH3.md` | ภารกิจ Ch3 5 แบบ (rift/ต้นไม้/กระจก+คริสตัล/แท่นคำสาป/โคม) · แท่นเริ่ม ✨ / Overcharge ⚡ · ศาลฤดู/กลีบ/ฟอง/กล่องเสบียง/Stalker Captain | 14 | สูง | 🟢 ผูกแล้ว v8.1.93 · รอ QA มือถือ |
| 72 | `72_LEAGUE_MISSIONS.md` | ภารกิจ League 5 แบบ: Frozen Pantry (โหล/รูปปั้น/แตก) · Hunger's Mouth แบบ PoE Breach (มือ/ขอบวง/หีบมือ/Splinter/Stone/บอสมือ/ยุบ/Breachlord) · Creeping Roots (รากแม่/เถา tileable) · Herald (ทูต/ประตู) · Grandma's Pot (หม้อ/วัตถุดิบ/การ์ดสูตร 9-slice) + ไอคอน Honey Drop / Recipe Ink | 21 | สูง | 🟢 ผูกแล้ว v8.1.93 · รอ QA มือถือ |
| 73 | `73_LEAGUE_GOLEM_SIEGE_MEMORY.md` | ภารกิจ League ส่วนที่เหลือ: Grandma's Golem (เตา/ชิ้นส่วน 5/ตัวโกเลม) · Siege (วงป้อม/Warlord) · Memory Book (ไอคอน Memory/ป้าย Codex 5 ขั้น) | 7 | กลาง | 🟢 ผูกแล้ว v8.1.93 · รอ QA มือถือ |
| 74 | `74_SUGAR_CROWN_TRIAL.md` | Sugar Crown Trial (แท่นมงกุฎ/วงทอง/เมล็ด · แผ่นคำสาป 6 · แผ่นรับของ/เสี่ยง) + ไอคอนห้อง Delve Trial/Siege · แทนกลุ่ม D ใบ 71 | 7 | กลาง | 🟢 ผูกแล้ว v8.1.93 · รอ QA มือถือ |
| 75 | `75_LEVELUP_CARD_TEMPLATES.md` | เทมเพลตการ์ดเลเวลอัป 4 ประเภท (Normal/Mutation/Relic/Unique 9-slice) + ตราประเภท + FX ขอบ · **ฝั่งอาร์ตผูกเอง** | 8 | สูง | 🟢 ผูกแล้ว v8.1.94 · รอ QA มือถือ |
| 76 | `76_BREACH_MONSTERS.md` | มอนรอยแยก Breach 4 สายพันธุ์ (Mite/Maw/Clawhand/Watcher) เดิน+ตาย · **ฝั่งอาร์ตผูกเอง** | 8 | กลาง | 🟢 ผูกแล้ว v8.1.96 · รอ QA มือถือ |
| 77 | `77_SPECIAL_ENEMY_MOTION.md` | ท่าโจมตี+ตาย ศัตรูพิเศษ 6 ตัว (Herald/Golem/Warlord/บอสมือ/Breachlord/Stalker Captain) · **ฝั่งอาร์ตผูกเอง** | 12 | กลาง | 🟢 ผูกแล้ว v8.1.97 · รอ QA มือถือ |
| 78 | `78_LEAGUE_VFX.md` | VFX ภารกิจ League/Trial/Forge/Memory 15 ชิ้น (เปิดรอยแยก · เก็บ Splinter · หีบ · หลอมหิน · ทาสีรูปปั้น · ปิดประตู · เสิร์ฟจาน · อบโกเลม · ตัดราก · ป้อมแตก · คำสาป · รับของ/เสี่ยง · ย้ายหมึก · Codex) · **ฝั่งอาร์ตผูกเอง** | 15 | กลาง | 🟢 ผูกแล้ว v8.1.95 · รอ QA มือถือ |
| 79 | `79_RESULTS_HEADER_CORE_LORE.md` | หัวหน้าจบด่าน (แผง 9-slice · เหรียญฮีโร่ · พื้นเหรียญ · แสงหมุน · ช่องดาว) + ภาพเรื่องเมล็ดหัวใจกับ Flavor Cores 3 เส้น · ฝั่งอาร์ตส่งไฟล์ · Claude ผูก | 6 | กลาง | 🟢 ผูกแล้ว v8.1.108 · รอเจ้าของตรวจบนมือถือ |
| 80 | `80_SPECIAL_PICKS.md` | หน้าเลือกพิเศษ: ห้องสมบัติ Relic (พื้นหลัง+แท่นแก้ว) · ทั่งเตาหลอม Evolution · สมุดสูตร Mutation (กาง 2 หน้า+แสงหมึก) · การ์ดภาพวาด Build Path 15 ใบ + หลังการ์ด · ฝั่งอาร์ตส่งไฟล์ · Claude ผูก | 21 | สูง | 🟢 ผูกแล้ว v8.1.137 · รอ QA มือถือ |
| 81 | `81_RELICS_SPECIAL_ICONS.md` | ไอคอน Relic ที่ขาด 8 · ไอคอน Modifier 36 · Trade-off 5 · การ์ด Build Path Yuzu 3 · (ไม่บังคับ) แก้การ์ด Cocoa Titan/Dash Boxer 2 | 54 | 🟠 | ✅ ผูกแล้ว v8.1.151 (ไอคอน 49 · การ์ด Yuzu 3 ไม่ใช้ — เจ้าของ: ใบ 82 มีแล้ว) |
| 82 | `82_BUILD_PATH_UNIQUE_ART.md` | ภาพการ์ด Build Path เต็มการ์ดแนวนอน 1024×424 เน้น Unique Skill ของแต่ละ Build · 6 ฮีโร่ × 3 | 18 | สูง (เลือก Build ทุกด่าน) | 🟢 ผูกแล้ว v8.1.146 (15 ภาพ · Sesame ไม่ใช้) · รอ QA มือถือ |
| 83 | `83_HERO_HURT_VICTORY.md` | ท่าโดนตี 4 ฮีโร่ (Yuzu/Mint/Taro/Sesame) + ท่าชนะ 5 ฮีโร่ (Momo/Yuzu/Mint/Taro/Sesame) · ชุดสกิน Festival +9 | 18 | ต่ำ (รอไว้ก่อน) | 🟢 ผูกแล้ว v8.2.12 · รอ QA มือถือ |
| 84 | `84_ART_FIXES.md` | แก้ภาพ: ฮีโร่โดนขอบตัด/เท้าเลื่อน (Yuzu/Mint/Cocoa) · สกินตัวหดตอนโจมตี 7 · มอน/บอสโดนขอบตัด 13 · VFX 2 | 27 | กลาง | 🟢 ผูกแล้ว v8.2.13 · รอ QA มือถือ |
| 85 | `85_MISSION_PLACEHOLDERS.md` | ของชั่วคราวในภารกิจ v8.2.16–21: ลังแช่แข็ง 5×3 · รูปปั้น Captain/General · Shade · ผีเสื้อ · วิญญาณแสง · แผ่นคำสาป 2 · Sapper · ลังเสบียง · ลำแสง/ออร่า/ไอคอนลูกน้อง Herald | 12 ชีต | กลาง | ✅ ผูกแล้ว v8.2.23 |
| 86 | `86_MISSION_CARDS.md` | ภาพหน้าการ์ดภารกิจ 25 เฟรม (23 ภารกิจ + มินิบอส + บอส) ใช้ตอนแจกการ์ด + Recipe Book | 1 ชีต | กลาง | ✅ ผูกแล้ว v8.2.24 |
| 87 | `87_MISSION_MONSTERS_2.md` | มอน/ของภารกิจรอบ 2: ขวดพิษ Hunt · ลูกน้อง Herald 3 + คลื่นฮีล · ต้นไม้ 3 แบบ + ผึ้ง · รากแม่ 3 แบบ · ตัวขนเมล็ด 3 แบบ · ประกายทอง Golem · แถบภารกิจเสริม | 12 ชีต | กลาง | ✅ ผูกแล้ว v8.2.24 |
| 88 | `88_PACT_RELIC_ICONS.md` | ไอคอน Pact Relic ใหม่ 8 ชิ้น (ออร่าม่วง+แดง · โซ่ทอง) | 8 | สูง | ✅ ผูกแล้ว v8.2.31 |
| 89 | `89_MISSION_ATLAS_UI.md` | Mission Atlas: ไอคอนโหนด 6 · กล่องโหนด 3 สถานะ · ตรา · ดาว · ปุ่ม | 5 (13 เฟรม) | กลาง | ✅ ผูกแล้ว v8.2.31 |
| 90 | `90_MISSION_EVENTS_FX.md` | ลูกศรเหลือง/ฟ้า · ประกายมอนทอง · แสงเวฟทอง · Double Clear · แถบภารกิจบอส · ไอคอน Reroll · ไอคอนคำสาป 3 | 7 (30 เฟรม) | สูง | ✅ ผูกแล้ว v8.2.31 |
| 91 | `91_EXPEDITION_SCENE.md` | Temple Expedition: ฮีโร่มุมหลัง 6 · ไททันหน้าตรง 12 · บอส 3 · ฉากลึก 3 · เอฟเฟกต์แตะ · ไอคอน 6 | 13 | สูง | ✅ ผูกแล้ว v8.2.33 |
| 92 | `92_FEEDBACK_VFX_ANIM.md` | VFX จาก feedback: Shotgun นัดซ้ำ/Double Barrel · ขวดพิษ Hunt โยนโค้ง+เป้าพื้น · เขต Wisp โดมแสงบาง | 9 | สูง | 🟢 ผูกแล้ว v8.2.55 · รอ QA มือถือ |
| 93 | `93_MISSION_CARD_BACK.md` | หลังการ์ดภารกิจ (ออกแบบใหม่ สวย ๆ ใช้ทุกใบ) · ประกายตอนพลิก | 3 | กลาง | 🟢 ผูกแล้ว v8.2.55 · รอ QA มือถือ |
| 94 | `94_MISSION_ROOT_FOG_RIFT.md` | Lure the Crown Root (มุดดิน/รอยเตือน/รากพุ่ง/หินแตก/หัวรากมงกุฎ) · Clear the Fog (หมอก tile/กรงเล็บมืด/ขอบแสง) · Abyss Brute · Seed Rift เตือน · ป้าย Perfect/Combo | 14 | สูง | 🟢 ผูกแล้ว v8.2.86 · รอ QA มือถือ |
| 95 | `95_BOSS_TWISTS.md` | ลูกเล่นบอส 5 แบบ: ราก · เมล็ด · ผลไม้ · มืด · เงาบอส + ไอคอน/แถบป้าย | 14 | สูง | 🟢 ผูกแล้ว v8.2.86 · รอ QA มือถือ |
| 96 | `96_MISSION_PLAN_B.md` | ภารกิจรอบใหม่ช่วง B: วัตถุภารกิจรอง 5 · Wisp ดำบินเข้าจอ · รากงอก · Monster เงา · ชิ้นส่วน Golem 15 + popup เตา · ฝุ่น Pot / วง Vault | 13 | สูง | 🟢 ผูกแล้ว v8.3.29 · รอ QA มือถือ |
| 97 | `97_MOCHI_GARDEN.md` | Mochi Garden: ผู้ช่วยโมจิ 15 · โปสการ์ด 12 · แคมป์ 3 · ไอคอน Garden | 4 | กลาง | ✅ ผูกแล้ว v8.3.59 · รอ QA มือถือ |
| 98 | `98_STORYBOOK_OPENING.md` | หนังสือนิทาน บทเปิด: ภาพเต็มหน้า 10 หน้า + ภาพคู่มีชีวิต 3 · กระดาษ/กรอบ/เส้นคั่น/drop cap · Codex imagegen · ไม่มีฮีโร่ | 17 | สูง | ✅ ผูกแล้ว v8.3.46 · รอ QA มือถือ |
| 99 | `99_SCROLL_STORY_LAYERS.md` | บทเปิดแบบปัดอ่าน: ภาพแยกชั้น 11 ช่อง (ฉากหลัง/กลาง/ตัวละคร/หน้า + ภาพคู่) + VFX สีน้ำค่อย ๆ ก่อตัว 7 · ไม่มีฮีโร่ | 38 | สูง | ✅ ผูกแล้ว v8.3.50 · รอ QA มือถือ |
| 100 | `100_SUPPORT_DANGER_SIDE.md` | ตัวช่วย Support (ป้ายหน้า 6 + ท่า VFX) · กรอบการ์ดอันตราย · ป้ายแสงวัตถุภารกิจรอง C1 · เสียงคู่ `audio_orders/A25` | 21 | P1 | ✅ ผูกแล้ว v8.3.57 · รอ QA มือถือ |
| 101 | `101_CINE_STORY_C1.md` | ฉากเรื่อง C1 แบบ cinematic แยกชั้น (s02–s05, s11) แทนคอมิกเก่า + ไม่มีฮีโร่ | 40 | P1 | ✅ ผูกแล้ว v8.3.59 · รอ QA มือถือ |
| 102 | `102_CINE_STORY_C2_C3_END.md` | ฉากเรื่อง C2–C3 · ตอนจบ · Delve แบบ cinematic (s12–s17) แทน Strawberry/ทีมฮีโร่ + ภาพปิดงานเลี้ยง | 48 | P1 | ✅ ผูกแล้ว v8.3.59 · รอ QA มือถือ |
| 103 | `103_CHAPTER_COVERS_STORY.md` | ปกบท 1–3 + ภาพเปิดบอส C1-5 ไม่มีฮีโร่ (คีย์เดิม) | 4 | P1 | ✅ ผูกแล้ว v8.3.59 · รอ QA มือถือ |
| 104 | `104_SUPPORT_CUTIN_ACTION.md` | ตัวช่วย Support: แถบ cut-in 6 + ท่ากระโดด/ร่าย/ปล่อย 6 + ฝุ่น | 13 | P1 | ✅ ผูกแล้ว v8.3.135 · รอ QA มือถือ |
| 106 | `106_BOSS_AFTERMATH_SPROUT_ICON.md` | ฉากหลังล้มบอสใหม่: Fall ไม่มีมงกุฎ 14 + Sprout ต่อบท 3 + ไอคอนแอปเศร้า 2 (Ruby) | 19 | P1 | ✅ ผูกแล้ว v8.3.87 (Fall+Sprout 17 · ไอคอน Ruby เศร้ารอทำหลัง Closed test) · รอ QA มือถือ |
| 107 | `107_WEEKLY_EVENTS.md` | อีเวนต์รายสัปดาห์: ไอคอนปุ่ม Event + คุกกี้ + หัวอีเวนต์ 7 · ตกแต่งเทศกาลฤดูหนาว 2 | 11 | P2 | ✅ ผูกแล้ว v8.3.87 · รอ QA มือถือ |
| 108 | `108_FIELD_ITEMS_DISHES.md` | ของตกพื้นใหม่ 4 ไอคอน + จานคุณยายใหม่ 6 ไอคอน + ลมหมุนน้ำตาล 8 เฟรม + ตุ๊กตาโกโก้ | 12 | P1 | ✅ ผูกแล้ว v8.3.135 · รอ QA มือถือ |
| 109 | `109_SCROLL_STORY_P03_FIX.md` | บทเปิดช่อง 3: ชาวเมืองคน + โมจิ วาดใหม่ให้ครบทั้งตัว (ไฟล์ใบ 99 แหว่งตรงที่ตัวละครซ้อนกัน) · คีย์เดิม | 2 | P1 | ✅ ผูกแล้ว v8.3.117 · รอ QA มือถือ |
| 110 | `110_SUPPORT_FIGHT_SHOTS.md` | ตัวรองยิงช่วยสู้ (v8.3.115): ลูกยิงประจำตัว 6 ฮีโร่ `sup110_shot_<id>` (6 เฟรม 64×64 วน · แสดง ~28 px) + แสงโดน Cocoa `sup110_hit_cocoa` (อีก 5 ตัวใช้ `sup100_hit_*` เดิม) · stage-lazy | 7 | กลาง | ✅ ผูกแล้ว v8.3.117 · รอ QA มือถือ |
| 111 | `111_HUNGER_RIFT.md` | Hunger Rift (v8.3.132): บอสยูนีค 4 สี `boss_hr_y/r/b/g` (8 เฟรม 320×320) · ไอคอนเศษ/หิน 4 สี · พื้นแผนที่ 4 แบบ seamless · VFX honey/lava/shard/roots · หัวหน้า Rift | 14 | สูง | ✅ ผูกแล้ว v8.3.134 · รอ QA มือถือ |
| 112 | `112_SIDE_MISSIONS_THEME_REDO.md` | ภารกิจรองวาดใหม่ให้เข้าธีม (แทนภาพ SVG v8.3.146–148): ไอคอน 35 ช่อง + แท่น Heart Seed · บอส Seed Warden/Freezer King/Ringleader + Soul Keeper · นักล่า 7 ตัว · พื้น 3 + จาน · VFX purify/portal · คีย์เดิม (VFX เล็ก 4 ชุด + ช่องว่าง คง SVG ฝั่งโค้ดแก้เอง) | 19 | สูง | ✅ ผูกแล้ว v8.3.152 · รอ QA มือถือ |
| 113 | `113_HUNT_STALKER_MOTION.md` | **เขียนใหม่ 15 ธ.ค.:** ท่าตาย 8 เฟรมของมอนภารกิจที่ยังขาด: นักล่า Hunt 7 สี · Soul Keeper · ลูกน้อง Herald 3 · Mirror Shade · Sapper (ใบเดิมขอท่าเดิน Sugar Stalker → ไม่จำเป็นแล้ว เพราะ Hunt ใช้นักล่าใบ 112 ตั้งแต่ v8.3.152) | 13 | กลาง | 🟢 ผูกแล้ว v8.3.168 · รอ QA มือถือ |
| 114 | `114_SPECIAL_MONSTERS.md` | มอนพิเศษที่ยังยืมภาพมอนด่าน+ย้อมสี: Fog Wraith · Golden Thief · Shadow Twin (เดิน 8 · ตี 6 · ตาย 8 / ขโมยหนี 8) | 9 | สูง | 🟢 ผูกแล้ว v8.3.168 · รอ QA มือถือ |
| 115 | `115_GREED_OATH.md` | การ์ดโลภ + สัญญาต้องสาป (v8.3.161): ไอคอนการ์ด 7 · ไอคอน HUD · VFX รับการ์ดโลภ/ตราคำสาป/ออร่าคำสาป | 11 | กลาง | 🟢 ผูกแล้ว v8.3.168 · รอ QA มือถือ |
| 116 | `116_SITUATION_MISSION_FOES.md` | มอนพิเศษประจำสถานการณ์ต่อสู้ (Commander · Juggernaut · Splitter+ตัวเล็ก · Mine Layer+ระเบิด · Shield Bearer) + ภารกิจรอง (Wisp Raider · Crack Crawler · Root Crawler ตัด 16 ธ.ค.) | 21 | กลาง | 🟢 ผูกแล้ว v8.3.168 · รอ QA มือถือ |
| 117 | `117_SITUATION_CARDS.md` | ภาพหน้าการ์ดสถานการณ์ต่อสู้ใบละภาพ (แทนอีโมจิ): common 24 · rare 12 · epic/legend/mythic 10 · การ์ดพิเศษ 4 · 3 แผ่น ช่อง 256 | 3 (50 ช่อง) | 🟠 | 🟢 ผูกแล้ว v8.3.169 · รอ QA มือถือ |
| 118 | `118_PLAYSTYLE_CARDS.md` | ไอคอนการ์ด Playstyle 6 ใบ (แทนอีโมจิ) + จานและระเบิดในสนาม | 8 | กลาง | ✅ ผูกแล้ว v8.3.201 · รอ QA มือถือ |
| 119 | `119_WARDROBE_SETS.md` | Wardrobe 3 คอลเลกชัน (Snow Cake · Ocean Soda · Luk Chup Garden) ปีก/สัตว์เลี้ยง/รอยเท้า/Dash/Pop + ไอคอนร้าน | 16 | กลาง | ✅ ผูกแล้ว v8.3.201 · รอ QA มือถือ |
| 120 | `120_UNIQUE_ICONS.md` | ไอคอนปุ่ม Unique 10 · Unique Gear 12 · การ์ดศาลเจ้า Delve 3 (แทนอีโมจิ) · prompt: `120_PROMPT.txt` | 25 | สูง | ✅ ผูกแล้ว v8.3.201 · รอ QA มือถือ |
| 121 | `121_PLAIN_OUTFIT_STRAWBERRY.md` | ชุดเรียบ Strawberry (ตัวทดลองก่อนทำครบ 6 ฮีโร่) card/roster/ไอคอน 3 + ชีตในด่าน 9 + หมวก/แว่นทดลองจุดยึด 2 · prompt: `121_PROMPT.txt` | 14 | สูง | 🟢 ผูกแล้ว v8.3.204 · เปิดทุกคน v8.3.205 (หมวก/แว่น GM) |
| 122 | `122_PLAIN_OUTFIT_FIVE_HEROES.md` | ชุดเรียบ Everyday ของ Mint/Cocoa/Taro/Yuzu/Sesame: card/roster/ไอคอน 15 + ชีตในด่าน 49 · prompt: `122_PROMPT.txt` | 64 | สูง | 🟢 ผูกแล้ว v8.3.206 |
| 123 | `123_SUPPORT_PLAIN.md` | ตัวช่วยในชุดเรียบ 6 ฮีโร่: cut-in 6 + ท่าร่าย 6 + ไอคอนหน้า 6 · prompt: `123_PROMPT.txt` | 18 | กลาง | 🟢 ผูกแล้ว v8.3.206 |
| 139 | `139_GUMDROPS_AND_SHOP.md` | ไอคอน Lollipop · แพ็ก Lollipop 6 ขนาด · ของในร้าน 6 อย่าง (ตัด Gumdrop ออก v8.3.292) · prompt: `139_PROMPT.txt` | 3 | กลาง | ✅ ผูกแล้ว v8.3.296 (ร้าน 🍭 ยังปิดอยู่) |
| 140 | `140_MONSTER_CARDS.md` | การ์ด 124 ภาพ: มอน 94 · มินิบอส 15 · บอส 15 (ไฟล์ละด่าน · โค้ดพร้อม v8.3.293 ใช้ภาพเดิมแทน) · prompt: `140_PROMPT.txt` · ต้นแบบ `140_refs/` | 15 | กลาง | ✅ ผูกแล้ว v8.3.296 |
| 141 | `141_MOCHI_TOWN.md` | เมืองโมจิย่านแรก: ของ 8 ช่อง · อาคาร 3 · ดิน 5 ช่อง · พื้น · เคาน์เตอร์ (โค้ดพร้อม v8.3.294 ใช้ภาพจากโค้ด) | 5 | สูง | ✅ ผูกแล้ว v8.3.296 |
| 142 | `142_MOCHI_TOWN_ORCHARD.md` | เมืองโมจิรอบ 2: ของ 8 · ต้นพีช 5 · อาคาร 3 · ผึ้ง · ถนน · พื้น (ยังไม่มีโค้ด) | 6 | กลาง | 📦 อาร์ตครบแล้ว · ทำระบบพร้อมใบ 146 |
| 143 | `143_MOCHI_TOWN_BIG_TREE.md` | เมืองโมจิรอบ 3: ต้นไม้ใหญ่ 4 · บ่อ · ปลา 8 · น้ำกระเซ็น · ของตกแต่ง 12 · พื้น (ยังไม่มีโค้ด) | 6 | กลาง | 📦 อาร์ตครบแล้ว · รอระบบเมืองรอบ 3 |
| 144 | `144_SETTINGS_ICONS.md` | ไอคอนหน้า Settings 10 แถวที่ยังเป็นอีโมจิ | 1 | กลาง | ✅ ผูกแล้ว v8.3.296 |
| 145 | `145_POWER_ICONS.md` | ไอคอนพลังชุดแต่งตัว 12 · มอน Elite 8 · Dream Filling 5 | 3 | กลาง | ✅ ผูกแล้ว v8.3.296 |
| 146 | `146_MOCHI_TOWN_ROUND2_EXTRAS.md` | เมืองโมจิรอบ 2 ชิ้นที่ยังขาด: แปลงรอสร้าง/ตู้จดหมาย 8 ช่อง · จุดหมายรถขนม 6 · รถวิ่ง 8 เฟรม · กลีบร่วง 8 · ควัน 8 · prompt: `146_PROMPT.txt` | 5 | สูง | 📦 อาร์ตครบแล้ว · รอเจ้าของอนุมัติตัวเลขเมืองรอบ 2 |
| 147 | `147_BOSS_PROPS.md` | ของในท่าบอส Story: ก้อนหิมะ · เห็ดระเบิด 8 เฟรม · ดอกไม้ฮีล 9 · น้ำมัน · น้ำมันลุกไฟ 8 · แท่นล็อก 3 · prompt: `147_PROMPT.txt` | 6 | สูง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 148 | `148_DUO_SUPPORT.md` | ท่าคู่ Duo และท่าตัวช่วย: หมัด Cocoa · ลูกยูซุไฟ · สตรอว์เบอร์รี · ตราเป้า · ตราอุ้งเท้า · กล่องน้ำ · prompt: `148_PROMPT.txt` | 6 | สูง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 149 | `149_STORY_TOUCH.md` | ของที่ต้องแตะและพื้นพิเศษในด่าน Story: หุ่นไล่กา C3-1 · กุญแจ/ดอกไม้ · น้ำตื้น C2-2 · กำแพงหนาม · prompt: `149_PROMPT.txt` | 4 | สูง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 150 | `150_CARD_ICONS.md` | ไอคอนการ์ดเลเวลอัป 16 ใบ: ไอคอนการ์ด 16 ช่องแทนภาพซ้ำ · prompt: `150_PROMPT.txt` | 1 | สูง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 151 | `151_DEFEAT_GOLD_CHEST.md` | หน้าแพ้ · Golden Mochi · Sugar Chest: ฮีโร่ละลาย 6 · Golden Mochi 16 เฟรม · Sugar Chest ปิด/เปิด · prompt: `151_PROMPT.txt` | 4 | สูง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) · ภาพหน้าแพ้รอเจ้าของเลือกตำแหน่ง |
| 152 | `152_ROOT_HOLLOW.md` | Root Hollow: ห้องพิเศษ · The Ravenous One · ดวงตา: ห้องพิเศษ 4 · The Ravenous One 20 เฟรม · ดวงตาซ่อมภาพ 2 · prompt: `152_PROMPT.txt` | 7 | กลาง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 153 | `153_DREAM_BRIDGES.md` | Dream Gate: สะพานและขอบลาน: สะพาน 8 ฝัน (ฝันละ 3 แบบ) · ขอบลาน 3 · prompt: `153_PROMPT.txt` | 11 | กลาง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 154 | `154_STAGE_ELITES.md` | ตัว Elite ประจำด่าน 9 ตัว: Elite ประจำด่าน C1-1–C1-5, C2-2–C2-5 ตัวละ 20 เฟรม (แบ่งส่งได้) · prompt: `154_PROMPT.txt` | 9 | สูง · งานใหญ่ แบ่งส่งได้ | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 155 | `155_EMBLEMS.md` | ตราด่าน ตราบท และตราความยาก: ตรา 19 ช่อง · ตราความยาก 3 · prompt: `155_PROMPT.txt` | 2 | กลาง | ✅ ผูกแล้ว v8.3.297 (ยังไม่ปล่อย) |
| 156 | `156_RIFT_FLOORS.md` | Cold Storage และ Hunger Rift: ชั้นน้ำแข็ง · ตะแกรงอุ่น · พื้น Rift 4 · น้ำผึ้ง/ลาวา/ราก · prompt: `156_PROMPT.txt` | 9 | กลาง | 🟡 รออาร์ต |
| 157 | `157_MOCHI_GARDEN_POLISH.md` | Mochi Garden: ชิ้นที่ยังขาด (แยกจากใบ 146): ชุด A พืช 3 ชนิด × 4 ระยะ · แผง 8 · เอฟเฟกต์เก็บ/ขาย · ชุด B ของเมืองรอบ 3 (ไม่ซ้ำใบ 146) · prompt: `157_PROMPT.txt` | 8 | กลาง | 🟡 รออาร์ต |
| 138 | `138_WEAPONS.md` | อาวุธใหม่ 16 ชิ้นในแผ่นเดียว: Chapter ละ 3 แบบ + Legend 1 (เติมช่องอาวุธให้เข้าชุดกับใบ 135) · prompt: `138_PROMPT.txt` | 1 | กลาง | ✅ ผูกแล้ว v8.3.273 · รอ QA มือถือ |
| 137 | `137_KITCHEN_MONSTER_PARTS.md` | ชิ้นส่วนมอนประหลาด 42 ชิ้น (7 ตระกูล × หัว ลำตัว แขน ขา หลัง หัวใจ) · ไอคอนของใหม่บนโต๊ะคุณยาย 6 · ต้นไม้ใหม่ 3 · prompt: `137_PROMPT.txt` | 16 | สูง | ✅ ผูกแล้ว v8.3.273 · รอ QA มือถือ |
| 136 | `136_WARDROBE_SHEETS.md` | Wardrobe 72 ชิ้น 1 แผ่น 12 ชิ้น: ของสะพายหลัง 24 (กระเป๋า เป้ ผ้าคลุม หาง ปีก) · หมวก 12 · แว่น 6 · คอ 6 · สัตว์เลี้ยง 12 · รอยเท้า 12 · prompt: `136_PROMPT.txt` | 6 | สูง | 🟢 ผูกแล้ว v8.3.270 |
| 135 | `135_EQUIPMENT_SHEETS.md` | Equipment 80 ชิ้น 1 แผ่น 16 ชิ้น: ถุงมือ เกราะ รองเท้า สร้อย แหวน อย่างละ 16 · prompt: `135_PROMPT.txt` | 5 | สูง | ✅ ผูกแล้ว v8.3.271 · รอ QA มือถือ |
| 134 | `134_BOSS_MATERIALS.md` | วัตถุดิบเฉพาะบอส Nightmare 5 + ตราช่องอุปกรณ์ + แสงดรอป/อัปเกรด | 8 | กลาง | ✅ ผูกครบ v8.3.280 · รอ QA มือถือ |
| 133 | `133_STORY_MAPS_C2_C3.md` | ผังด่านบท 2–3: กำแพง ขอบ ประตู 8 เฟรม ของแต่ง 6 ชิ้น ด่านละ 4 ไฟล์ | 40 | กลาง | ✅ ผูกแล้ว v8.3.269 · รอ QA มือถือ |
| 132 | `132_STORY_MAPS_C1.md` | ผังด่าน C1-1 ถึง C1-5: กำแพง ขอบ ประตู 8 เฟรม ของแต่ง + สายพาน น้ำเสีย ถ่านไฟ | 23 | สูง | ✅ ผูกแล้ว v8.3.258 (C1-1) + v8.3.269 (C1-2 ถึง C1-5) · รอ QA มือถือ |
| 131 | `131_DREAM_GATE_NEW_DREAMS.md` | ฝันใหม่ 3 แห่งของ Dream Gate: The Endless Banquet / The Lullaby Garden / The Hollow Crown (พื้น ของตกแต่ง บอส 18 เฟรม ท่าโจมตี) + กรอบประตู | 21 | สูง | ✅ ผูกครบ v8.3.280 · รอ QA มือถือ |
| 130 | `130_PLAYSTYLE_ICONS_2.md` | ไอคอนการ์ด Playstyle ชุด 2 (18) + ของในสนาม (6) · ภาพนิ่ง | 24 | กลาง | 🟢 ผูกแล้ว v8.3.258 (ครบ 24 · รอ QA มือถือ) |
| 128 | `128_OUTFIT_STANDING.md` | ภาพยืนของ Outfit 12 ชุด (Battle 6 + ชุดพิเศษ 6) ท่าเดียวกับ Everyday สำหรับ Lobby/Wardrobe · prompt: `128_PROMPT.txt` | 12 | สูง | ✅ ผูกแล้ว v8.3.245 (12/12) · รอ QA มือถือ |
| 129 | `129_LATE_STAGE_MONSTERS.md` | มอนด่านหลังแบบเท่/น่ากลัว: Chapter 3 แยกชุดทุกด่าน 30 + แทนตัวน่ารักใน C2-3/C2-4 11 · prompt: `129_PROMPT.txt` | 41 | สูง | ✅ ครบ 41/41 · ผูกแล้ว v8.3.245 + v8.3.256 · รอ QA มือถือ |
| 127 | `127_WARDROBE_ACCESSORIES.md` | ของแต่งตัวชุด Everyday ใช้ได้ 6 ฮีโร่: หมวก 9 · แว่น 7 · แก้ม 6 · คอ 6 (ภาพนิ่ง) · prompt: `127_PROMPT.txt` | 28 | กลาง | 🟢 ผูกแล้ว v8.3.226 · รอ QA มือถือ |
| 126 | `126_MISSION_POPUPS.md` | หน้าต่าง popup ภารกิจ: กรอบ 2 · ภาพหัว 17 (12 ภารกิจรอง + Pot/Golem/ฤดู/Trial) · ไอคอนจานและปุ่ม 12 · prompt: `126_PROMPT.txt` | 31 | กลาง | 🟢 ผูกแล้ว v8.3.220 · รอ QA มือถือ |
| 125 | `125_UPGRADE_FORGE.md` | หน้าตีบวก: ค้อนขนม ทั่ง ฉากหลัง + VFX 4 · prompt: `125_PROMPT.txt` | 7 | กลาง | 🟢 ผูกแล้ว v8.3.220 · รอ QA มือถือ |
| 124 | `124_MISSION_CHARMS.md` | เศษ 8 + เครื่องราง 8 ประจำภารกิจรอง (แทนอีโมจิ) · prompt: `124_PROMPT.txt` | 16 | กลาง | 🟢 ผูกแล้ว v8.3.220 · รอ QA มือถือ |
| 56 | `56_YUZU_SEEDLINGS.md` | Yuzu Seedlings ลูกกระจ๊อก 4 ชนิด (Bite/Tank/Throw/Pop) เดิน+โจมตี, แตก/งอกใหม่/เมล็ดปา/ระเบิดเปรี้ยว, ไอคอนการ์ด | 9 | กลาง | 🟢 ส่งครบ 9 · ผูกแล้ว v8.0.69 |
| 57 | `57_POWER_FAMILY_ICONS.md` | ไอคอนชุดหน้า Power family: แก่น Weave 3 สี, ตรา/ด้าย/เลื่อนอันดับ, ช่องอุปกรณ์ว่าง 6 ช่อง, Equip best/Salvage/Sets/Lock, Merge keep/rarity up, Forge FP/Add/Swap/Star up/Remove/Lucky (1 atlas 6×4) | 24 | กลาง | 🟢 ผูกแล้ว v8.0.77 (Weave) · Equipment/Merge/Forge ถัดไป |
| 58 | `58_POWER_FAMILY_EXTRA.md` | ภาพประกอบการ์ดสรุป Weave/Equipment/Merge/Forge + ภาพหน้าว่าง 3 แบบ | 7 | เล็ก | 🟢 ผูกแล้ว v8.0.79 |
| 59 | `59_MENU_ICONS.md` | ไอคอนเมนูแทนอีโมจิ: แท็บ Rewards/Bazaar/Heroes, แถว Activities, Settings, Mail/News/Codex (1 atlas 6×4) | 24 | กลาง | 🟢 ผูกครบแล้ว v8.1.28 |
| 60 | `60_BOSS_BODY_MOVES_AND_SHOTS.md` | ท่าบอสสายร่างกาย 4 FX (คลื่นพื้น/ตกจากฟ้า/ปัดกวาด/พุ่งชน) + กระสุนบอสภาพวาด 16 แบบ | 20 | กลาง | 🟢 ผูกแล้ว v8.0.80 |
| 61 | `61_BOSS_DEFEAT_CUTSCENES.md` | Cutscene หลังล้มบอส 15 ตัว: ฉากล้ม (ทึบ) + รูปจริงที่ถูกปลดปล่อย (alpha) ต่อบอส, ฉากเดินต่อ 3 บท, FX มงกุฎแตก/แสงรสชาติคืน | 35 | ใหญ่ | 🟢 ผูกแล้ว v8.0.84 · รอตรวจมือถือ |
| 62 | `62_STATUS_EFFECTS.md` | สถานะติดตัวในด่าน: ลูปบนมอน 7 (Burn/Chill/Brittle/Sour/Stun/Shock/Mark), ลูปบนฮีโร่ 6 (Slow/Poison/Bleed/Haste/Guard/Barrier), one-shot 3 (ติดสถานะ/Barrier แตก/หายพิษ), ไอคอนสถานะ 19 ช่อง (atlas 6×4) สำหรับเหนือหัวมอน + แถวบัฟ HUD | 17 | กลาง | 🟢 ผูกแล้ว v8.0.85 · รอตรวจมือถือ |
| 63 | `63_YUZU_COMPANION_FORMS.md` | Yuzu คู่หูวิวัฒนาการร่าง 2–3 (Pomelo Knight/Titan, Lime Archer/Skyhunter, Blood Orange Mage/Archmage) ชีต 4×2 เดียวกับร่าง 1 ×6 + FX วิวัฒนาการ `yz_fx_evolve` 8 เฟรม + ป้ายร่าง (ไม่บังคับ) | 8 | กลาง | 🟢 ผูกครบ 8 แล้ว v8.0.95 · รอตรวจมือถือ |
| 64 | `64_YUZU_UNIQUE_CUTIN.md` | Yuzu Unique Cut-in: ภาพ Yuzu+คู่หู (Pomelo/Lime/Blood Orange) 3 ภาพ 1024×640 พื้นโปร่งใส วางบนแถบเฉียงตอนใช้ท่าพิเศษ | 3 | กลาง | ⛔ ยกเลิก v8.1.30 (เจ้าของเลิกใช้ cut-in) |
| 54 | `54_DEPTHS_RANK_REWARDS.md` | Depths ตะเกียง/แสง 3×3/ป้ายเลขระยะ/คนงานเหมือง + ไอคอน Rank Rewards 10 อัน | 5 / 24 เฟรม | 🟢 | 🟩 ผูกเข้าเกม v8.0.34 · รอตรวจมือถือ |
| 53 | `53_BESTIARY_RECIPE_BOOK.md` | Bestiary การ์ด/เงาปริศนา/หมุดขั้น/จุดอ่อน/แผง + Recipe Book หน้า/ปุ่ม Build/การ์ดคว่ำ/ตราครบ | 9 | 🟢 | 🟩 ผูกเข้าเกม v8.0.34 · รอตรวจมือถือ |
| 52 | `52_AWARDS_TITLES.md` | Awards เหรียญหมวด 4×2, ดาวขั้น, กล่องรางวัลลับ+เปิด, ริบบิ้นฉายา, Claim all, VFX รับดาว | 7 | 🟢 | 🟩 ผูกเข้าเกม v8.0.34 · รอตรวจมือถือ |
| 51 | `51_LOGIN_DAILY.md` | ป๊อปอัปล็อกอิน 7 วัน (แผง/ช่อง 3 สถานะ/ตราประทับ/แสง/ไอคอนรางวัล) + Daily กล่อง 3 ขนาด/ป้ายระดับ/หมุดสัปดาห์/ปุ่มสุ่ม | 10 | 🟠 | 🟩 ผูกเข้าเกม v8.0.34 · รอตรวจมือถือ |
| 50 | `50_MERGE_FORGE_POINTS.md` | กรอบไอเทม 4 ระดับ (การ์ด/ช่อง/อัญมณี), การ์ดว่าง, ไอคอน Merge/แต้มตี/อัปดาว/ลบ/โชค, VFX หลอมรวม/ขึ้นระดับ/อัปดาว/โชค/ตี | 14 | 🟠 | 🟩 ผูกเข้าเกม v8.0.34 · รอตรวจมือถือ |
| 35 | `35_YUZU_ORCHARD.md` | Yuzling ขั้นสุก 0–3 + Royal, กัด, เมล็ด/งอก/ลอยตัว, ต้นกล้า, ต้นแก่ + ตีรอบตัว, VFX กระแทก/ยักษ์/สุก/ขบวน | 17 / ~88 เฟรม | 🟠 | ⛔ ยกเลิก — Yuzu เปลี่ยนเป็น Citrus Companions (ใบ 55/56) |
| 49 | `49_PROFILE_FRAMES.md` | กรอบโปรไฟล์ Lobby จาก Awards 4 แบบ (Story/Heroes/Combat/Collection) 9-slice | 4 | 🟡 | ⛔ ยกเลิกตามคำสั่งเจ้าของ 8 พ.ย. 2026 |
| 48 | `48_BOSS_ARENA_C1_C2.md` | กลไกสนามบอส C1–C2: เงามุดดิน, น้ำเสีย/รากกวาดจอ, ช่องกระทะร้อน, ลมหายใจน้ำแข็ง + เสา, เกราะฝัก, หมอกพิษ + ฟองอากาศ, เข็มนาฬิกา | 12 | 🟠 | 🟩 ส่งครบ12 PNG /52เฟรม · ผูกแล้ว v8.0.21 · รอ QA มือถือ |
| 47 | `47_BATTLE_HUD_TOP.md` | HUD ส่วนบนตอนเล่นด่าน (แผง/หลอด EXP/ภารกิจ/บอส/ตัวนับ) + ปุ่มกลม + วงบอกความเร็ว x1–x4 | 18 | 🟠 | 🟩 ผูกแล้ว v8.0.10 |
| 46 | `46_STORY_SHOT_REDO.md` | แก้ช็อต S01 รากทะลุพื้น + S00 คืนต้องสาป + FX รากพุ่ง | 3 / 6 เฟรม | 🟠 | 🟩 ผูกแล้ว v8.0.8 · รอ QA มือถือ |
| 45 | `45_STORY_MOTION_COMIC.md` | Motion Comic S00–S17 แยกเลเยอร์ | 103 PNG32 /54FXframes | 🟠 | 🟩 ผูกแล้ว v8.0.2 (รวม S10 Sesame แล้ว v8.1.39) · รอ QA มือถือ |
| 41 | `41_MINT_WINTER_LOBBY.md` | Mint homing Shard / พายุหิมะ / กรอบคำพูดและความคิด Lobby | 4 / 14 เฟรม | 🟠 | 🟩 ImageGen + ผูกแล้ว v7.9.88 · รอ QA มือถือ |
| 01 | `01_FLOORS_SEAMLESS.md` | พื้นด่านแบบต่อขอบ C2-1…C3-5 | 10 | 🔴 สูงสุด (แก้ภาพแตก) | 🟩 ใส่เข้าเกมแล้ว v5.54 (webp ใน assets/art/floors) |
| 02 | `02_MAP_DECOR.md` | ของตกแต่งพื้นรายด่าน (เริ่ม C2-1) | 8/ด่าน | 🔴 | 🟩 C2-1 v5.54 · C2-2 v6.0.7 · C2-3…C3-5 v6.0.8 ใส่เข้าเกมครบแล้ว |
| 03 | `03_CH3_ENEMIES.md` | ศัตรู Chapter 3 (5 บทบาท) | 5 | 🟡 | 🟩 ชีตเดิน 4 เฟรมใส่เกมแล้ว v6.34 |
| 04 | `04_CH3_BOSSES.md` | มินิบอส 5 + บอส 5 ของ Chapter 3 | 10 | 🟠 | 🟩 action sheet 8 เฟรมครบ 10 ตัว ใส่เกม v6.0.0 |
| 05 | `05_TEMPLE_DIG.md` | มินิเกมขุดใต้วิหาร | 16 | 🟡 | 🟩 ใส่เข้าเกมแล้ว v5.67 (webp ใน assets/art/dig) |
| 06 | `06_ICONS_PERKS_RELICS.md` | ไอคอน Rank Perk / Ancient Perk / Relic | 26 | 🟡 | 🟩 ใส่เข้าเกมแล้ว v5.67 (การ์ด/แถว Relic, Rank Perks, Codex) |
| 07 | `07_KITCHEN_PARTS.md` | ไอคอนชิ้นส่วนสูตร Kitchen (WHEN/DO/TWIST) | 55 | 🟢 | 🟩 ใส่เข้าเกมแล้ว v6.0.9 |
| 08 | `08_PINNACLE_BOSS.md` | บอส Endgame "The Hunger Beneath" | 1 ชีต | 🟠 | 🟩 ใส่เข้าเกมแล้ว v6.34 |
| 09A | `09_MENU_UI.md` §9A | การ์ดเลือกด่าน 15 + ปก Chapter 3/Endgame | 17 | 🟠 | 🟩 ใส่เข้าเกมแล้ว (โหลดจาก assets/incoming/menu_stage_cards) |
| 09B | `09_MENU_UI.md` §9B | พื้นหลังหน้าเมนูทุกหน้า | 25 | 🟡 | 🟩 ใส่เข้าเกมแล้ว (โหลดจาก assets/incoming/menu_screens) |
| 09C/D | `09_MENU_UI.md` §9C-D | ปุ่ม Hub 6 + ไทล์เมนูย่อย 19 | 25 | 🟠 | 🟩 ใส่เข้าเกมแล้ว v5.67 (ปุ่ม Hub, ไทล์กลุ่ม, ปุ่ม Depths/Kitchen/Perks) |
| 10 | `10_ATLAS_MAP.md` | แผนที่ Atlas แบบเก่า | — | — | ❌ ยกเลิก (Mochi Delve v6.30 มาแทน → ใช้ 11) |
| 11 | `11_MOCHI_DELVE.md` | แผนที่ Mochi Delve (พื้น 5 รส + แผ่น node + Mochitopia + fog) | 15 | 🔴 | 🟩 ใส่เข้าเกมแล้ว v6.34 |
| 12 | `12_BIOME_SPICY.md` | Biome ในถ้ำ (พื้นต่อรส + ของในฉาก 5 รส) | 13 | 🔴 | 🟩 อาร์ตใส่เกมแล้ว v6.34 · กลไกมีแค่ Spicy |
| 13 | `13_DELVE_BOSSES.md` | บอส Delve ชั้น 10/20 + ของประกอบ | 3 | 🔴 | 🟩 ใส่เกมแล้ว v6.39 + กลไกครบ |
| C2-5 | `C2_5_ROOT_KNIGHT_ANIMATION.md` | Root Knight 16 เฟรม | 1 ชีต | — | 🟩 ใส่เข้าเกมแล้ว v6.0.54 |
| 14 | `14_REMAINING_ART.md` | **ส่งครบ:** อนิเมชัน C2-4 ถึง C2-5 และงาน A–E | 14 ชีต Batch 9 ส่งแล้ว | 🔴 | 🟩 A–E ครบ v6.55.99; รอตรวจมือถือ |
| 17 | `17_TARO_SENTRY_ART.md` | Sentry / Beacon / ไอคอน | 19 ชิ้น | — | 🟩 ต่อแล้ว v7.8.20; รอมือถือ |
| 18 | `18_TARO_SPARK_BALL_LIGHTNING_ART.md` | Spark/Ball Lightning และส่วนขยาย Unique | หลายชุด | — | 🟩 A/B/C v7.8.25; E–I v7.8.30; J (Storm Mark) v7.9.28 |
| 19 | `19_C24_FOUR_SEASON_ART.md` | C2-4 season/boss VFX | 22 ไฟล์ | — | 🟩 ต่อแล้ว v7.8.32; objective เปลี่ยนเป็น Harvest v7.8.55 |
| 20 | `20_HERO_VFX_GAPS.md` | Hero VFX รวม Cocoa landing dust | 21 ไฟล์ | — | 🟩 ต่อครบ v7.8.45–46; รอมือถือ |
| 21 | `21_TEMPLE_WEAVE_UI.md` | ชิ้นส่วน UI หน้า Temple Weave + Flavor Passives (พื้นหลัง, การ์ด 9-slice, ปุ่ม, แถบ, ป้าย) ภาพอ้างอิงใน `ref/` | 34 | 🟠 | 🟩 ใส่เข้าเกมแล้ว v7.8.49 |
| 38 | `38_TUTORIAL_UI.md` | บทสอน: ไอคอน 9 ขั้น + นิ้วชี้ + กรอบการ์ด + วงไฮไลต์/ฉลอง | 13 / 23 เฟรม | 🟢 | ✅ ส่งครบ · ผูกแล้ว v7.9.68 · รอ QA มือถือ |
| 39 | `39_BOOK_OPENING_PLUS.md` | เปิดปก12เฟรม + ตัวล็อก/ตรา/เวท/กระดาษ/แสง + Bazaar/Upgrade/Mail | 9 / 51 เฟรม (+ปกเรียบ) | 🟢 | ✅ ส่งครบ · ผูกแล้ว v7.9.69 · รอ QA มือถือ |
| 40 | `40_CHEST_SHOP.md` | หีบเงิน/ทอง ปิด+เปิด6เฟรม, ลำแสง, Thread, กรอบการ์ด | 7 /22เฟรม | 🟠 | ✅ ส่งครบ23ต.ค. · WebP0.84MB · ผูกแล้ว v7.9.79 · รอ QA มือถือ |
| 36 | `36_RUBY_MASCOT.md` | Ruby ผู้นำทาง: 6 หน้าในด่าน, 4 ภาพครึ่งตัวหน้าคุย, ท่าชี้เป้า+ประกาย, 2 ภาพความทรงจำ (ไม่บังคับ) | 14 | 🟠 | 🟩 ผูกแล้ว v7.9.87 ครบ14ไฟล์/22เฟรม รวมความทรงจำ · รอ QA มือถือ |
| 22 | `22_BOSS_ATTACK_VFX_C1_C2.md` | เอฟเฟกต์ท่าบอส C1–C2: ชุดกลางรายด่าน (วงเตือน/ระเบิด/คลื่น/เส้นเตือน) 10 ด่าน + ท่าเด่น 19 | 59 | 🟠 | 🟩 ต่อแล้ว v7.8.57 (รอ QA มือถือ) |
| 23 | `23_LEVELUP_CARD_UI.md` | หน้าเลือกการ์ด/Level Up: ม่าน, ป้ายหัวเรื่อง, กรอบการ์ด 9-slice (ย้อมสีได้), กรอบเลือก, ริบบิ้นการ์ดพิเศษ, VFX เปิด/ยืนยัน | 19 | 🟠 | 🟩 ต่อแล้ว v7.8.59 (รอ QA มือถือ) |
| 24 | `24_PAUSE_SCREEN_UI.md` | หน้าหยุดเกม (Paused) ตามภาพอ้างอิงเจ้าของ: ม่าน, ตราหัวเรื่อง, ชิป, แถบสถานะ, แผง 9-slice, แถว Relic, ปุ่ม Resume/Settings/Quit, ไอคอนชุดหน้าหยุด | 19 | 🟠 | 🟩 ต่อแล้ว v7.8.59 (รอ QA มือถือ) |
| 25 | `25_HUB_MENU_MOTION.md` | หน้าเมนูหลักเคลื่อนไหว: แยกพื้นหลังเป็นชั้น + โมโม่แบบหุ่นเชิด (หายใจ/กะพริบตา/เปีย/ผ้าคลุม/ไม้เท้า) + VFX กลีบดอก/ประกาย/ธง/แสงวิ่ง | 20 (+5) | 🟠 | 🟩 ต่อแล้ว v7.8.59 (รอ QA มือถือ) |
| 26 | `26_TRANSITION_AND_CARD_ICONS.md` | ม่านสลับหน้าเมนู (5) + ไอคอนการ์ดที่ยังเป็นอีโมจิ/ไอคอนซ้ำ: Relic 4 · Modifier 30 · Fusion 10 · Mutation 13 · Evolution 6 · Trade-off 8 · Infusion 4 · Cocoa 2 (ไม่รวม Yuzu) | 82 | 🟠 | 🟩 ผูกแล้ว v7.8.68 (การ์ด 73 + Relic 4 + ม่าน 5) · รอ QA มือถือ |
| 27 | `27_EQUIPMENT_FORGE_JOURNAL_UI.md` | หน้า Equipment + Affix Forge ธีมสมุดกระดาษหนังเก่า (ref `ref/27_*_ref.webp`): พื้นหน้า/ปก, แผง 9-slice, ช่องสวมใส่/กระเป๋า, แถว, ปุ่มเขียว-ทอง, checkbox/radio, ไอคอน 16 ช่อง, ชิ้น Forge 2 | 30 | 🟠 | ✅ ส่งอาร์ตครบ 30 PNG32 / 69 เฟรม (20 ต.ค.) · ผูกแล้ว v7.9.10, รอ QA มือถือ |
| 28 | `28_BOOK_PAGE_TRANSITION.md` | Transition เปิดหนังสือ: พลิกหน้า 6 เฟรม + เงา + สัน + ฝุ่น · เปิดปกครั้งแรก 5 เฟรม + ปกปิด + แสงตรา (lazy ไม่กินงบบูต) | 7 (26 เฟรม) | 🟠 | ✅ ส่งอาร์ตครบ 7 PNG32 / 26 เฟรม (20 ต.ค.) · ผูกแล้ว v7.9.10, รอ QA มือถือ |
| 29 | `29_EXP_ORBS.md` | เม็ด EXP ใหม่ "Flavor Drops" 6 ระดับ (รูปทรง+สีต่างกัน ไม่ชนไอคอน Sugar) + เงา + เก็บ/เก็บใหญ่/หาง/รวมเม็ด + ไอคอนแถบ EXP | 7 | 🟠 | 🟢 ส่งอาร์ตครบ 7 PNG / 61 เฟรม + WebP 134 KB · ผูกแล้ว v7.9.26, รอ QA มือถือ |
| 30 | `30_BOSS_ATTACK_VFX_C3.md` | เอฟเฟกต์ท่าบอส C3 + Pinnacle: ชุดกลางรายด่าน 6 ชุด (วงเตือน/ระเบิด/คลื่น/เส้นเตือน) + ท่าใหญ่/กลไกสนาม 18 + ของให้เตะ 6 | 48 | 🟠 | 🟩 ส่งครบ 48 PNG / 226 เฟรม · ผูกแล้ว v7.9.29, รอ QA มือถือ |
| 31 | `31_ARENA_COUNTERS_C1_C2.md` | ของให้เตะ (Counter) C1–C2 10 ด่าน + วงใต้ของ/เอฟเฟกต์ชนบอสใช้ร่วมทั้งเกม | 12 | 🟡 | 🟩 ส่งครบ 12 ไฟล์ · ผูกแล้ว v7.9.30, รอ QA มือถือ |
| 32 | `32_CARD_ICONS_ROUND2.md` | ไอคอนการ์ดรอบ 2: ⭐ Unique 5 + Unique Mutation 24 + การ์ดสายใหม่ 15 + Relic 2 (+ วาดใหม่ทางเลือก 6) | 46 (+6) | 🟡 | 🟩 ส่ง46หลัก+5วาดใหม่ · E4คงเดิม · ผูกแล้ว v7.9.31, รอ QA มือถือ |
| 33 | `33_LOBBY_UI.md` | หน้า Lobby ใหม่: กล่องด่านขอบทอง + ปุ่ม BATTLE น้ำผึ้ง + ปุ่มข้าง/โปรไฟล์/Sugar + ไอคอนเมนูล่าง 5 + ปุ่มข้าง 5 + พื้นแถบเมนู (ref `ref/33_lobby_*.webp`) | 26 | ✅ 26/26 | 🟩 ส่งครบ 26/26 · ผูกแล้ว v7.9.51 (`scripts/pack-lobby-ui.py` → `assets/art/lobby/`) · รอ QA มือถือ |
| 34 | `34_LOBBY_HERO_MOTION.md` | ฮีโร่ขยับในหน้า Lobby + นิสัย 6 ตัว: idle/ทักทาย/ท่าตามนิสัย 4/แตะ/แตะรัว ต่อตัว (8 ชีต × 6) | 48 (+6) | 🟡 | 🟩 ส่งครบ 48 · ผูกแล้ว v7.9.58 ครบ 6 ตัว · รอ QA มือถือ |

(อัปเดตคอลัมน์สถานะเป็น 🟨 กำลังทำ / ✅ ส่งแล้ว / 🟩 ใส่เข้าเกมแล้ว)

## 📁 ที่วางไฟล์ (สำคัญที่สุด — ทำให้งานต่อกันได้ไร้รอยต่อ)
```
assets/incoming/<batch>/            ← AI ทำอาร์ต วางไฟล์ "ส่งงาน" ที่นี่
    ├─ <key>.png                    ← ชื่อไฟล์ = key ตามตารางในใบสั่ง (ตัวพิมพ์เล็ก ตรงเป๊ะ)
    ├─ _preview.png                 ← (แนะนำ) รวมทุกชิ้นในแผ่นเดียวไว้ตรวจเร็ว
    └─ MANIFEST.md                  ← รายการไฟล์ + ขนาด + หมายเหตุ (template ด้านล่าง)
assets/art/<batch>/                 ← AI เขียนโค้ด ย้าย/ย่อ/ตรวจแล้วใส่ที่นี่ (ไฟล์ที่เกมโหลดจริง)
```
- `<batch>` = ชื่อโฟลเดอร์ที่**สร้างรอไว้แล้ว**: `floors`, `decor_c21` … `decor_c35`, `ch3_enemies`, `ch3_bosses`, `dig`, `icons`, `kitchen`, `pinnacle`, `menu_stage_cards`, `menu_screens`, `menu_buttons`, `delve`, `biomes`
- แต่ละโฟลเดอร์มี `.gitkeep` ไว้ให้โฟลเดอร์ว่างอยู่ใน git — ไม่ต้องลบ

### แผนที่ batch → ใบสั่ง → โฟลเดอร์
| batch | ใบสั่ง | วางไฟล์ส่งงาน | ไฟล์จริงในเกม |
|---|---|---|---|
| floors | 41 | `41_MINT_WINTER_LOBBY.md` | Mint homing Shard / พายุหิมะ / กรอบคำพูดและความคิด Lobby | 4 / 14 เฟรม | 🟠 | 🟩 ImageGen + ผูกแล้ว v7.9.88 · รอ QA มือถือ |
| 01 | assets/incoming/floors/ | assets/art/floors/ |
| decor_c21…decor_c35 | 02 | assets/incoming/decor_cXX/ | assets/art/decor_cXX/ |
| ch3_enemies | 03 | assets/incoming/ch3_enemies/ | assets/art/ch3_enemies/ |
| ch3_bosses | 04 | assets/incoming/ch3_bosses/ | assets/art/ch3_bosses/ |
| dig | 05 | assets/incoming/dig/ | assets/art/dig/ |
| icons | 06 | assets/incoming/icons/ | assets/art/icons/ |
| kitchen | 07 | assets/incoming/kitchen/ | assets/art/kitchen/ |
| pinnacle | 08 | assets/incoming/pinnacle/ | assets/art/pinnacle/ |
| menu_stage_cards | 09A | assets/incoming/menu_stage_cards/ | assets/art/menu_stage_cards/ |
| menu_screens | 09B | assets/incoming/menu_screens/ | assets/art/menu_screens/ |
| menu_buttons | 09C/9D | assets/incoming/menu_buttons/ | assets/art/menu_buttons/ |
| delve | 11 | assets/incoming/delve/ | assets/art/delve/ |
| biomes | 12 | assets/incoming/biomes/ | assets/art/biomes/ |
- **ห้ามแก้ไฟล์ใน `assets/` อื่น ๆ หรือ `game.js`** — ฝั่งอาร์ตวางแค่ใน `assets/incoming/`
- ถ้าอัปผ่าน GitHub มือถือ: อัปเข้า `assets/incoming/<batch>/` ได้เลย ชื่อไฟล์ต้องตรง key

### MANIFEST.md (template)
```
batch: floors
artist: <ชื่อ AI/เครื่องมือ>
date: YYYY-MM-DD
| key | file | size | alpha | note |
|---|---|---|---|---|
| bg6 | bg6.png | 1024x1024 | no | ทดสอบต่อ 2x2 แล้วไม่เห็นรอย |
```

## 🔁 ขั้นตอนฝั่ง AI เขียนโค้ด (เมื่อมีไฟล์ใน incoming)
1. ตรวจ: ชื่อตรง key · ขนาดตามสเปก · PNG มี alpha จริง (ถ้าสเปกบอกโปร่งใส) · ไม่มีพื้นเทา/หมากรุกฝังในภาพ
2. ย่อ/ครอปถ้าจำเป็น → ย้ายไป `assets/art/<batch>/`
3. เพิ่ม `key:'assets/art/<batch>/<key>.png'` ใน `ASSET_IMAGES` (path เต็มเสมอ — build-www คัดลอกเฉพาะ path ที่อ้าง)
4. ของชั่วคราวส่วนใหญ่ **ข้ามตัวเองอัตโนมัติ** เมื่อ key มีอยู่แล้ว (ระบุไว้ในแต่ละใบสั่งว่าชิ้นไหนต้องแก้โค้ดเพิ่ม)
5. งาน runtime: `npm run check` + `npm run build:www` และตรวจภาพ/เมนูที่เกี่ยวข้อง → อัปเดตสถานะและ GAME_VERSION/CHANGELOG; เจ้าของทดสอบ combat/visual/FPS บนมือถือ ไม่จำลอง headless combat
6. เก็บต้นฉบับ, manifest, prompts และ QA ใน `assets/incoming/<batch>/` เพื่อ trace/repack; build คัดลอกเฉพาะ runtime ที่อ้างอิง ไม่ลบต้นฉบับเพียงเพราะแพ็กแล้ว

## ❓ ถ้าสเปกไม่ชัด
ฝั่งอาร์ตเขียนคำถามไว้ใน `MANIFEST.md` หัวข้อ `questions:` แล้วส่งตามที่คิดว่าดีที่สุด — ฝั่งโค้ดจะตอบ/ปรับให้


Batch 8 completed at v6.55.94: seven Nectar Hive sheets including Tiny Grub. Seven Nectar Hive creatures including Tiny Grub receive 16 authored poses each. Flying species flap wings; Dartwing has windup/dash, both Pollen Sniper and Choir Moth have preparation/firing, Honey Bomb has a once-per-life low-HP warning. Runtime assets: assets/art/ch2_nectar. Original/raw/packed sources, exact prompts, packing and review: assets/incoming/ch2_s3_animations. Original HP/damage/speed/EXP, circles, wax guard aura and 0.74 guard multiplier, flower targeting, Choir Moth three-shot fan, caps and Story P1–P5 remain. Atlas cell 7 flower fallback, generic Elite and boss/miniboss art remain. Tiny Grub has an existing atlas/type mapping but no current spawn caller or special stat branch; its existing basic stats/1 EXP remain, without adding summons. Owner mobile visual/FPS review pending. Next: batch 9, Four-Season Conservatory and Root Throne.


Elite/special art batch B is implemented: Crown Sapling, Mini Jelly, Chapter 3 Elite, Feast Target and Mimic Chest each have 16 authored poses. Packed RGBA PNG/raw/exact prompts/packing/contact/animated review: assets/incoming/elite_summons; runtime lossless alpha WebP: assets/art/elite_summons. Crown Sapling uses C2-1 atlas cell 6 identity; Chapter 3 Elite uses the ash/gold crowned seed knight design from the brief. Feast carries a food plate and uses flee clips, without an attack clip. Mimic is a toothy living chest. Existing world sprite boxes/circle radii/centers are preserved when 62px generic Elite and 48px chest art become 256px frames. Mini Jelly keeps .36 scale and [70,58,70] circle. HP/damage/speed/EXP, Elite gates, Warden half-HP three-child split, Feast timers/Hunger share and Mimic chance/tier/reward remain. Animated Feast pool reuse cancels its escape fade and clears fleeing state; missing sheets retain original art. Boss/miniboss pose/death controllers remain separate. Owner mobile visual/FPS review pending. Ordinary season/root art (batch 9), Chef gear and card/Unique VFX art remain.


## Chef delivery — v6.55.96

Head Chef Medal and Golden Spoon Ring now use painted 256px RGBA icons through the existing gear image loader and shared equipment/crafting/Bazaar/reward views. Runtime: assets/gear/amulets/am_chef.png and assets/gear/rings/ri_chef.png. Combined sheet, original generation, exact prompt and packing metadata: assets/incoming/chef_gear. Prices, enhancement effects, stats and Royal Chef set bonuses are unchanged. Owner mobile visual review pending. Remaining art: batch 9 (14 ordinary season/root creatures), Unique build card icons and Unique VFX.


## Build card delivery — v6.55.97

Fifteen Build upgrade cards now have distinct painted icons: four Sniper, five Shotgun, three Glacier Bloom and three Crystal Impaler cards. The 4x4 source sheet keeps the final cell reserved/transparent. Runtime lossless alpha WebP: assets/art/build_cards; original/normalized sheet, 256px RGBA PNGs, exact prompt, packing and preview: assets/incoming/build_cards. Only upgrade iconKey mappings change; build-selection art, effects, ranks, prices, draft weighting and P1–P5 balance remain. Owner mobile visual review pending. Remaining art: batch 9 (14 ordinary season/root creatures) and Unique VFX.


## Build VFX delivery — v6.55.98

Five painted Build effects are integrated: Berry Blast, Shotgun muzzle flash, Glacier Bloom, Glacier Shatter (eight authored frames each), and static Frost Lance ground trail. Runtime alpha WebP: assets/vfx; raw/packed PNGs, exact prompt, frame metadata and review: assets/incoming/vfx_path_uniques. Effects use NORMAL blend, central tracked cleanup and original missing-art fallbacks. Existing three-per-200ms shatter visual budget remains; trail expiry removes art and transition cleanup removes both art and trail damage state. Damage/range/charge timing, freeze duration, three-second trail/0.4s damage ticks, twin dash and card effects remain. Owner phone visual/FPS review pending. Remaining art: batch 9, 14 ordinary season/root creatures.


## Batch 9 delivery — v6.55.99

Batch 9 is implemented: seven Four-Season Conservatory and seven Root Throne species each have 16 authored movement/idle/action/hurt/death poses (224 total). Runtime lossless-alpha WebP: assets/art/ch2_seasons and assets/art/ch2_root. Raw/packed PNGs, exact prompts, manifest, packing and animated review: assets/incoming/ch2_s4_animations and assets/incoming/ch2_s5_animations. Equinox Colossus Elite shares the existing golem identity while retaining .42 scale and [48,80,80] circle. Four shooters have preparation/fire clips, both dashers have windup/dash and both bombers warn once per life. Existing stats, colliders, aura values (.76 Seasons/.78 Root), five/six-shot siege volleys, objective nodes, boss/miniboss controllers and P1–P5 balance remain. Root identity references use atlas cells 0/1/6/2/3/4/5 in named species order; the old generic fallback retains its original type/frame mapping. Batch 9 regression fixtures capture original combat at v6.55.98. All scoped art orders A–E are delivered; owner mobile visual/FPS and gameplay review remain pending.

## Additional presentation art — v6.56.1

Victory/defeat environments, 15 stage epilogue illustrations and Level Up/Mastery/Unlock effects are integrated. Original Talent art (218 nodes) delivered at v6.56.0. Source packages: assets/incoming/ending_growth and assets/incoming/talent_icons. Reward reveal/Jackpot VFX and crafting effect art remain future work; owner mobile visual/FPS review pending.

