# ECRS — ลดเกมให้เหลือแก่น ก่อน Closed test (เจ้าของ 22 พ.ย. 2026)

**ลำดับ:** E (Eliminate ตัด) → S (Simplify ทำให้ง่าย) ก่อน Closed test 25 ธ.ค. · C (Combine รวม) และ R (Rearrange จัดลำดับ) หลัง test (งานใหญ่ ต้องย้ายเซฟ)
**ทำไมเริ่มที่ E:** ตัดแล้วงานหายทั้งก้อน ไม่ต้อง C/R/S ของนั้นอีก · ระบบน้อย = ผู้เล่นงงน้อย + บั๊กน้อย · **ซ่อนก่อนลบ** (กลับได้ เช่น `KITCHEN_ON`)
**เกณฑ์ (ผ่าน ≥ 2 ใน 4 = อยู่ต่อ):** ① ทำให้ลูปหลักสนุก (`GAME_PILLARS.md`) ② ผู้ทดสอบเจอใน 14 วัน ③ ภาระดูแลต่ำ ④ เป็นเอกลักษณ์ของเกม

## ทำแล้ว
| เวอร์ชัน | ตัว | อะไร |
|---|---|---|
| v8.2.52 | E | ซ่อน Kitchen (`KITCHEN_ON=false` · แถวใน Activities หาย) |
| v8.2.52 | E | เลิกโหลดภาพแท่น Overcharge ทุกด่าน (โค้ดลบไปแล้ว 8.2.36) |
| v8.2.52 | S | สกุล Forge 5 → 3: 🍓 Berry Jam + 🍯 Honey Drop → 🟢 Twist Cream (เพิ่ม/ลบ mod + อัปแถว 1–3) · ⭐ Star Sugar แถว 4–6 · 🖋️ Recipe Ink ย้าย mod · เซฟเก่า 1 → 2 (`_cur8252`) · คีย์เก่า alias (`CUR_ALIAS`) |

## ไม่ตัด (ตรวจแล้ว)
- **ภารกิจประจำด่าน 15 แบบ** = เอกลักษณ์ของแต่ละด่าน · Chapter 1 รอบแรกใช้แผนสอนตายตัว ไม่มีภารกิจสุ่มมากวน (`missionRoamBag`)
- Boss Rush ซ่อนอยู่แล้ว · การ์ดเลเวลอัป/Build Path · Gear + Forge · บอส · Expedition (กำลังปรับเป็น idle วางแผน)
- ~~Sesame~~ — เสร็จแล้ว (เจ้าของ 22 พ.ย. · v8.2.53 `HEROES_WIP=[]`)

## รอบ 2 (เจ้าของอนุมัติ 22 พ.ย. · v8.2.54) — วิเคราะห์จากโค้ด + ข้อมูลผู้เล่นจริง
**ข้อมูล:** Supabase `run_stats` เหตุการณ์ `screen` เฉพาะเครื่องแอปจริง (`native`) 13–22 พ.ย. ≈ 10 เครื่อง (รวมเจ้าของ) · ตัวอย่างน้อย = สัญญาณ ไม่ใช่ข้อสรุป
- ใช้มาก: hub 211 · ฮีโร่ 97 · Gear&Power 74 · Bazaar 51 · Weave&Rank 25 · Rewards 24 · Equipment 23 · News 19 · Daily 16 · Awards 11 · Wardrobe 10
- ใช้น้อย: Rank Rewards 6 · Talents 6 · Forge 5 · Codex 3 · Expedition 3 · Merge 2
- 0 ครั้ง: Reward Inbox · Kitchen · Delve · Atlas · Play Stats · Ranking · Trade-in

| # | ทำ | สวิตช์ / เซฟ |
|---|---|---|
| E1 | Reward Inbox เลิก · ของดีที่ล้นเข้ากระเป๋าตรง ๆ (เกินช่องได้) · ของธรรมดาแยกชิ้น · ของค้างเดิมย้ายเข้ากระเป๋า | `GEAR_INBOX_ON=false` · `_inbox8254` |
| E2 | Mochi Miners เลิก (อัปไม่ได้ตั้งแต่ Depths หาย · ซ้ำ Expedition) · จ่ายด้ายค้าง + เลเวลเดิม = คุกกี้ Expedition +10%/เลเวล ถาวร | `MINERS_ON=false` · `_miners8254` · `exp.mb` |
| E3 | Daily chest ของ Expedition เลิก (ของรายวัน 6 → 4 จุด · Daily Quest "Defeat 30 Expedition foes" ยังอยู่) | `EXP_DAILY_ON=false` |
| E4 | Play Stats / Combat Meter ในตั้งค่า → เห็นเฉพาะ GM | `DEV_STATS_ON=false` |
| E5 | แท็บ Ranking ใน Rewards ซ่อน (ยังไม่มีเซิร์ฟเวอร์ตรวจคะแนน) | `RANKING_ON=false` |
| S1 | กล่อง Gear Silver/Gold จ่ายด้วย 🍬 Sugar (ราคาตามระดับไอเทม: Silver ×1.4 · Gold ×4 ของ Sugar Chest) | `chestSugarCost` |
| S4 | Chapter 1 ไม่มี Run trait / วงล้อ Mimic (เริ่ม Ch2) | `CH1_CALM_UNTIL=5` |

**✅ เจอเพิ่ม → แก้แล้ว v8.2.59 (เจ้าของเลือก (ข) สกุลใหม่ 22 พ.ย.):** 🧶 Thread ซื้อพลังได้ (Enhance · Weave Rank · Ancient) จึงห้ามขาย → เงินจริงได้ **🍭 Lollipops** (`Save.lollipops` · IAP `lolli_*` · Mochi Pass) ใช้ได้แค่ของแต่งตัว (`Cos.pay`) · ของแต่งตัวจ่ายได้ทั้ง 🧶 และ 🍭 ราคาเท่ากัน · เทส `lollipops-8255` กันไม่ให้ใช้ 🍭 ที่อื่น

## รอบ 3 (อัปเดตต่อเนื่องช่วง v8.3.15–v8.3.37 · พ.ย. 2026)
| เวอร์ชัน | ตัว | อะไร |
|---|---|---|
| v8.3.15 | E | ตัด Ancient Perks ออกจาก Rank Rewards (`Save.ancientHas()` คืน `false`) |
| v8.3.20 | E | ลบ Shovels ออกจากทุกแหล่งดรอป/รางวัลในเกมทั้งหมด |
| v8.3.31 | E | ปิด Boss Rage (`BOSS_RAGE_ON=false`) และปิดเสียง Stage/Boss Ambience (`STAGE_AMBIENT_ON=false`) |
| v8.3.33 | S/C | ปิดหน้า Affix Forge (`GEAR_SIMPLE=true`) → รวมเข้าหน้า Gear แบบ Archero 2 (มีแถว Mod ในตัว อัปเลเวลด้วย 🍬 Sugar + 🟢 Twist Cream ไม่ล้มเหลว · Merge เพิ่มแถว Mod + คืนทรัพยากร 100% · แปลง Star Sugar / Recipe Ink เป็น Twist Cream) |
| v8.3.34 | S | เปลี่ยน Temple Expedition เป็น **🌸 Mochi Garden** (`GARDEN_ON=true` · ส่งฮีโร่ 1–3 ตัว + โมจิผู้ช่วยเดินเก็บของออฟไลน์ 1/4/8 ชม. · แปลง Crumbs เป็น Sugar) |
| v8.3.37 | S | แยกของแต่งแถว Mod ท้ายเกมเฉพาะใน Delve 2 สกุล (`💎 Crystal Glaze` รีโรลแถว · `👑 Crown Icing` ดัน Tier แถว) กดใช้บนหน้า Gear ได้เมื่อปลด Endgame แล้ว |
| v8.3.39–42 | S | เปิดฮีโร่ครบทุกตัวตั้งแต่เริ่ม (`HEROES_ALL_OPEN=true`) + ปิดฉากช่วยฮีโร่รายด่านแบบเก่า (`HERO_RESCUE_SCENES_ON=false`) เพื่อให้เข้ากับเนื้อเรื่อง Seedbearers |
| v8.3.66 | E | ลบโค้ดแรงดูดบอสที่ตายแล้ว (`drainPull` ที่ถูกปิดตั้งแต่ v6.55.2) และปรับป้ายเตือนท่าบอสให้ตรงกับผลจริง |
| v8.3.82 | C | **รวมกติกาเล่นซ้ำ Story เข้ากับเล่นครั้งแรก** (เจ้าของ 3 ธ.ค.): เลิกหลอด Stage progress + Bounty ในด่าน C1–C3 ที่เคลียร์แล้ว → ใช้ Combat Director เดียวกัน · ย้ายของเฉพาะเล่นซ้ำมาไว้ (ภารกิจรองฉบับเต็ม · อีเวนต์สุ่ม 60–90 วิ) · โค้ดหลอดเดิมเหลือเป็นทางสำรอง `?combat83=0` |
| v8.3.83 | C | **รวม Combat Situations เป็นกองเดียว** (เจ้าของ 3 ธ.ค.): ลบกองประจำด่าน `C1_SITUATIONS` 60 อัน → การ์ดละท่า 16 ใบเข้า `SIT_POOL` · เลิก `minStage` · เลิกล็อก 40% ต่อเวฟ · เหลือ `SIT_STAGE_THEME` เป็นน้ำหนัก ×2 · เทียร์ Weird ยุบเข้า Rare |

## รอบ 4 (เจ้าของอนุมัติ 3 ธ.ค. · v8.3.77) — E1–E3 · C2–C3 · R1–R3 · S1–S3
| ตัว | อะไร |
|---|---|
| E1 / S1 / S3 | อัปเดตคำอธิบายสกุลเงินและ `HUB_GROUPS` ให้ตรงกับระบบปัจจุบัน (ซ่อนแถว Affix Forge เมื่อ `GEAR_SIMPLE=true`, ลบคำอธิบาย Shop/Sell เก่า) |
| E2 / C2 | ย้าย **Gear Trade-in (3→1)** ไปไว้บนหัวกระเป๋าในหน้า **Equipment** (ข้างปุ่ม Salvage/Equip Best) และตัดแท็บ `Trade` / Sell materials ออกจาก **Bazaar** (เหลือ 2 แท็บ: `Chests` \| `Wardrobe`) |
| E3 | แถบล่าง **Upgrade** เปิดเข้าหน้า **Equipment** ตรง ๆ พร้อมแถบแท็บ `⚔ Equipment` \| `✦ Weave & Rank` ด้านบนสลับใน 1 แตะ (ข้ามหน้ากลาง `gLoadout`) |
| C3 | รวมหน้า **Codex** (`Recipes` \| `Bestiary` \| `Story`) ด้วยแถบแท็บด้านบน ปุ่ม Codex หน้า Lobby พาเข้าตรงทันที |
| R1 / R2 | หน้า **Heroes** แยกภาพลักษณ์ `★ Main · Talents ›` vs `🤝 Support Partner · Lv X` (โชว์ป้ายเลเวลบนการ์ดตัวรอง) + เพิ่มปุ่มลัด `🤝 Support` บนหน้า **Lobby** กดสลับบิ้ว 3 แบบได้ทันที |
| R3 / S2 | (แทนที่ด้วย v8.3.83: C1 เปิดทุกเทียร์แต่ Epic+ ×0.5) ~~**Chapter 1** จำกัด Combat Situations เฉพาะระดับ Common~~ เพื่อไม่ให้ผู้เล่นใหม่ตาลาย + กันแบนเนอร์สถานการณ์ซ้อนทับแบนเนอร์ภารกิจหลัก |

## รอบ 5 ขนาดแอป (เจ้าของอนุมัติ 5 ธ.ค. · v8.3.94) — ที่มา: Play Console 8.2.0 ขนาดติดตั้ง 201 MB เกินเพดาน 200 MB
| ตัว | อะไร | ผล |
|---|---|---|
| E | เลิกส่งไฟล์ระบบที่เลิกแล้ว: อาร์ต Expedition (`ex91_*`), Patrol (`pt_*`, `tile_patrol`), ชุด Lost Wisps/Fog Shade (`fg94_dark_claw`, `fg94_fog_tile`, `fg94_lantern_edge`, `fx96_wisp_fly`, `e96_shade_walk`) · 32 คีย์ | −1.7 MB |
| S1 | เพลง 56 ไฟล์ 64k → 48k (ช่องเสียงเดิม) | 26.7 → 20.1 MB |
| S2 | เสียงพูด/acting 650 ไฟล์ 48k → 32k โมโน 24 kHz | 9.6 → 6.5 MB |
| S3 | WebP ≥ 60 KB 840 ไฟล์ บีบ q65 (alpha 80) **ขนาดภาพเท่าเดิม** — ไม่ย่อความละเอียดเพราะ sprite sheet ล็อกขนาดเฟรมไว้ 1,040 จุด ย่อแล้วเฟรมพัง | 110.8 → 90.9 MB |
| รวม | ตัวแอปที่ส่ง (`check-app-size`) | **189.3 → 159.7 MB** · คาดบน Play ≈ 170 MB |
- C ไม่คุ้ม: ไฟล์ซ้ำมีแค่ 0.05 MB · R (Play Asset Delivery) ทำหลัง Closed test → `docs/IDEAS.md`
- มาตรฐานแพ็กใหม่อยู่ใน `scripts/compress-assets.py` และ wire-art §2b

## รอบ 6 Fun Audit ภารกิจรอง (เจ้าของอนุมัติ 8 ธ.ค. · v8.3.130) — ที่มา `SIDE_MECHANIC_FUN_AUDIT.md`
| ตัว | อะไร | ผล |
|---|---|---|
| E | Last Light (C3-5) กติกาเดียวกับ Defend Nectar (ของเสีย HP ตามมอนใกล้ · ยืนใกล้ = ฟื้น · เสียหมด = ถอยความคืบหน้า) → ยุบ ใช้ Defend Nectar แทน | ภารกิจที่ใช้ 23 → 22 · `MISSION_CUT=['lastLight']` · ไม่แจก/ไม่ roam/ไม่อยู่ Atlas (คืนแต้ม) · โค้ดเก็บไว้ |
| S | Ultimatum กับ Vault Altar ระบบเดียวกันแต่ UI คนละแบบ → ใช้ popup หยุดเวลาเดียวกัน (`ULT_POPUP`) | ไม่เหยียบแท่นคำสาปผิดตอนหลบมอน |

## E ที่ยังเหลือ (รอเลือก)
| # | ระบบ | ข้อเสนอ |
|---|---|---|
| — | Endgame (Recipe Maps / Delve / Pinnacle) | ไม่ตัด · หยุดเพิ่มระบบใหม่จนหลัง Closed test · **ยกเว้น v8.3.81 เจ้าของสั่ง 6 ข้อ Delve (3 ธ.ค.)** ใช้ระบบเดิมซ้ำ (Situation/Twist/Gold Wave/อาร์ต Pinnacle) |
| — | Bestiary / Codex | รอรวมตอนทำ C (≤ 3 ครั้ง) |

## S ที่เหลือ
- ✅ Expedition → Mochi Garden (v8.3.34): เปลี่ยนเป็นส่งสำรวจออฟไลน์ 1/4/8 ชม. ไม่ต้องเฝ้าจอ
- ✅ Forge → Archero Gear (v8.3.33): ยุบหน้า Forge เข้าหน้า Gear เดียวเรียบร้อยแล้ว
- ข้อความเมนูที่ยาวเกิน 1 บรรทัด → ตัดสั้น (การ์ดภารกิจ/แบนเนอร์ทำแล้ว 8.2.40 · 8.2.46)

## C / R (หลัง Closed test)
- C1: Rank Rewards (6) รวมเข้าหน้า Weave & Rank · Talent (6) ไปอยู่ในหน้าฮีโร่ (97)
- R1: เมนู 3 ชั้น (hub → กลุ่ม → หน้า) · ปุ่มล่างพาไปหน้าที่ใช้บ่อยตรง ๆ
- C: Codex + Bestiary + Memory Book + Mission Atlas → 📖 Collection · Login/Daily/Awards/Daily chest → กล่องรับของเดียว · Pact Relics + Relic vault → ระบบ Relic เดียว · Supplies → ขั้นเตรียมตัวก่อนเข้าด่าน
- R: เปิดระบบตามจังหวะ (15 นาทีแรก = เล่นด่าน → อัปฮีโร่ → อุปกรณ์) · ✅ บางส่วน v8.3.96 (User Journey: ปลดระบบหลัง C1-1 จาก 5 ระบบ → 2 แล้วทยอยถึง C1-4) · เมนูเรียงตามความถี่ที่ใช้ · ภารกิจซับซ้อนไม่โผล่ใน Ch1
- **ตัวนับการเข้าแต่ละหน้ามีอยู่แล้ว** (`run_stats` mode `event` result `screen`) → หลัง Closed test ดึงข้อมูลแบบรอบ 2 อีกครั้ง
