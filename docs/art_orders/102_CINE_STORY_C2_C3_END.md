# 102 — ฉากเรื่อง Chapter 2–3 · ตอนจบ · Delve แบบ cinematic แยกชั้น (s12–s17) · ใบสั่งงานอาร์ต

สถานะ: 📦 ส่งครบ 48 · รอผูกโค้ด · เขียน 30 พ.ย. 2026 · ชุดต่อจากใบ 101 (ใช้วิธีทำ/กฎเดียวกันทุกข้อ: ใบ 101 ข้อ 0, 1, 3, 4)
เครื่องมือ: **Codex + imagegen** · STYLE LOCK ใบ 98 ข้อ 1 + style reference `assets/incoming/storybook98/sb_p01.png`
ส่งไฟล์ที่ `assets/incoming/cinestory102/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json` + `preview_<ฉาก>_pN.png`
**ห้ามมีตัวหนังสือในภาพ · ห้ามมีฮีโร่ที่เล่นได้ · Seedbearers = เงาคนย้อนแสงสีทองไม่มีหน้า**

## ทำไมต้องสั่งใหม่
- คอมิกเดิมใบ 45 คนละสไตล์กับบทเปิดใหม่ และมีฮีโร่: s13 Strawberry ชูเมล็ด · s15 Strawberry มองกระจก · s16 Strawberry ปลูกเมล็ด · s17 ทีมฮีโร่หันหลัง
- ตัวละครที่วาดได้ + ภาพอ้างอิง: ตามใบ 101 ข้อ 1 · เพิ่ม **ผู้ปลูกคนแรก** แนบ `assets/art/story/cs_pup_planter_crown.webp`, `cs_pup_planter_kneel.webp`, `cs_pup_planter_old.webp` · **The Hunger** แนบ `assets/incoming/scrollstory99/ss_p06_hunger.png`

## ไฟล์ที่ต้องการ (720×960 ทุกชั้น · ลำดับ = ลำดับที่ปรากฏ)

### s12 · Chapter 2 (เริ่ม C2-1 ครั้งแรก · 2 ช่อง)
| ช่อง | ข้อความในเกม | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The wounded root fled into the Fermented Canopy… | `cf_s12_p1_bg` · `cf_s12_p1_mid` · `cf_s12_p1_root` | bg: ป่าหมักใต้ดิน เห็ดยักษ์เรืองเขียวมินต์ม่วง ใบไม้ห้อย · mid: ใบไม้และเห็ดฉากกลาง · root: รากบาดเจ็บเลื้อยเข้าป่าจากมุมบน |
| 2 | …and there it grows the Hunger a new body from stolen memories. | `cf_s12_p2_bg` · `cf_s12_p2_body` | bg: ใจกลางป่ามืด รังรากขดเป็นวง · body: ร่างใหม่ของ The Hunger กำลังก่อตัวจากรากและแสงความทรงจำ (ครึ่งร่าง ยังไม่สมบูรณ์ ตาปิด) — ใช้ VFX `cfx_memory_lights` ดูดเข้า |

### s13 · Chapter 2 Complete (หลังชนะ C2-5 · 2 ช่อง) — **แทน Strawberry ชูเมล็ด**
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The Root Throne falls. Freed memories drift home like tiny lights. | `cf_s13_p1_bg` · `cf_s13_p1_throne` | bg: ห้องบัลลังก์รากที่พังลง แสงรุ่งลอดเข้ามา · throne: บัลลังก์รากหักครึ่ง ล้มเอียง (ดวงไฟความทรงจำลอยขึ้นด้วย VFX) |
| 2 | The Heart Seed blazes and points the way — toward the First Tree. | `cf_s13_p2_bg` · `cf_s13_p2_ruby_seed` | bg: ทางออกจากสวน ขอบฟ้าไกลมีเนินกับต้นไม้ต้นแรกเล็ก ๆ · ruby_seed: Ruby ประคองเมล็ดหัวใจที่เรืองจ้า ยื่นไปข้างหน้า (ลำแสงชี้ทางใช้ VFX `cfx_seed_beam`) |

### s14 · Chapter 3 (เริ่ม C3-1 ครั้งแรก · 2 ช่อง)
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | Beyond the garden, the fields are grey. Every flavor here is already gone. | `cf_s14_p1_bg` · `cf_s14_p1_mid` | bg: ทุ่งเมล็ดสีเทาซีดกว้างสุดตา ฟ้าหม่น · mid: ต้นข้าวเหี่ยว รั้วไม้ผุ บ้านร้างครึ่งหลัง |
| 2 | On the far hill stands the First Tree, black roots climbing its trunk. The Hunger is almost there. | `cf_s14_p2_bg` · `cf_s14_p2_roots` | bg: เนินไกลมีต้นไม้ต้นแรกใหญ่ ใบน้อย แสงทองอ่อนรอบยอด · roots: รากดำม่วงไต่ลำต้นจากโคน (เกมเลื่อนขึ้นช้า ๆ) |

### s15 · Memories in Glass (เริ่ม C3-3 ครั้งแรก · 2 ช่อง) — **แทน Strawberry มองกระจก**
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | Broken mirrors hold the kingdom’s memories — people laughing, before the Crown. | `cf_s15_p1_bg` · `cf_s15_p1_mirrors` | bg: ห้องโถงแก้วคริสตัล แสงสะท้อนรุ้ง · mirrors: เศษกระจกลอย 5–7 แผ่น แต่ละแผ่นมีภาพจาง ๆ ของ **คน** ในเมืองกำลังหัวเราะ (ตลาด เด็กวิ่ง งานเลี้ยง) |
| 2 | In one mirror, a family laughs in the royal kitchen. Everyone here was someone once. | `cf_s15_p2_bg` · `cf_s15_p2_mirror` · `cf_s15_p2_ruby` | bg: ห้องแก้วเบลอนุ่ม · mirror: กระจกใหญ่บานเดียว ข้างในเป็นครอบครัว **คน** (พ่อแม่ลูก ไม่มีใครเหมือนฮีโร่) หัวเราะในครัวหลวงอบอุ่น · ruby: Ruby มองกระจกจากด้านข้าง มือแตะกระจก ยิ้มเศร้า |

### s16 · The First Tree (ตอนจบ หลังชนะ C3-5 · 8 ช่อง) — **แทน Strawberry ปลูกเมล็ด**
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The First Planter kneels and lifts the Crown from the First Tree. | `cf_s16_p1_bg` · `cf_s16_p1_planter` | bg: ลานใต้ต้นไม้ต้นแรก รากดำรอบโคน แสงทองลอดใบ · planter: ผู้ปลูกคนแรก (ชรา) คุกเข่า ยกมงกุฎออกจากกิ่งด้วยสองมือ |
| 2 | The Crown cracks apart! | `cf_s16_p2_bg` · `cf_s16_p2_crown` · `cf_s16_p2_crown_cracked` | bg: ฉากเดิมใกล้ขึ้น ฟ้าสว่างวาบ · crown: มงกุฎลอยกลางภาพ · crown_cracked: **ภาพคู่** มงกุฎแตกเป็นชิ้น แสงม่วงทองพุ่งออกจากรอยแตก |
| 3 | Together, the Seedbearers plant the Heart Seed at the roots. | `cf_s16_p3_bg` · `cf_s16_p3_hands` · `cf_s16_p3_seed` | bg: โคนต้นไม้ใกล้ ๆ ดินนุ่ม · hands: **มือเงาสีทองหลายคู่ ไม่มีหน้า/ชุด** ประคองลงดิน · seed: เมล็ดหัวใจเรืองชมพูทองวางในหลุม |
| 4 | A new tree grows, and the stolen flavor rushes back to every home. | `cf_s16_p4_bg` · `cf_s16_p4_sprout` · `cf_s16_p4_tree` | bg: เนินกับเมืองไกล ฟ้ารุ่ง · sprout: ต้นอ่อนเรืองแสงงอกจากดิน · tree: **ภาพคู่** ตำแหน่งเดิม ต้นไม้ใหม่โตเต็ม ใบสีขนม ดอกบาน (ริบบิ้นรสใช้ `ssfx_flavor_stream`) |
| 5 | One by one, the people of Mochitopia become themselves again. | `cf_s16_p5_bg` · `cf_s16_p5_mochi` · `cf_s16_p5_people` | bg: ถนนกลางเมืองยามเช้า · mochi: โมจิชาวเมือง 6–8 ก้อน · people: **ภาพคู่** ตำแหน่งเดิม กลับเป็น **คน** ทั่วไปหลากวัย ยิ้มกอดกัน (ไม่มีใครเหมือนฮีโร่) |
| 6 | Grandma is free. Ruby hugs her and will not let go. | `cf_s16_p6_bg` · `cf_s16_p6_hug` | bg: ครัวหลวงอบอุ่น แสงหน้าต่างทอง · hug: คุณยาย (คน) กอด Ruby แน่น น้ำตาแห่งความสุข (อิง `cs_s16_chr_grandma_ruby_hug`) |
| 7 | Deep below, the Hunger curls up and falls asleep… for now. | `cf_s16_p7_bg` · `cf_s16_p7_hunger` | bg: ถ้ำรากลึกใต้ต้นไม้ใหม่ มืดม่วงนุ่ม · hunger: The Hunger ขดตัวหลับ ตาปิดทุกดวง ตัวเล็กลง (ดูเหงา ไม่น่ากลัว) |
| 8 (ภาพปิด · เจ้าของยืนยัน 30 พ.ย.) | That night, the whole kingdom ate together — and every flavor was home. | `cf_s16_p8_bg` · `cf_s16_p8_table` · `cf_s16_p8_people` | bg: ลานใต้ต้นไม้ใหม่ยามค่ำ โคมไฟกระดาษ ดาว ต้นไม้เรืองแสงนุ่ม · table: โต๊ะยาวเต็มไปด้วยขนม ผลไม้ โมจิ ซุปอุ่น ไอลอย · people: ชาวเมือง **คน** หลากวัยนั่งกินด้วยกัน หัวเราะ ยื่นจานให้กัน + **คุณยาย** หัวโต๊ะ + **Ruby** ลอยถือถ้วย + **ผู้ปลูกคนแรก** (ชรา) นั่งท้ายโต๊ะยิ้มสงบ + **เงา Seedbearer สีทอง** 3–4 ร่างนั่งร่วมโต๊ะ (ไม่มีหน้า) · โทนอุ่นทองที่สุดของทั้งเรื่อง |

### s17 · The Delve (ปลดล็อก Delve · 2 ช่อง) — **แทนทีมฮีโร่หันหลัง**
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | In the dark beneath Mochitopia, the Hunger opens one eye. | `cf_s17_p1_bg` · `cf_s17_p1_eye_closed` · `cf_s17_p1_eye_open` | bg: ความมืดลึก รากเรืองจาง · eye_closed: ตาเดียวของ The Hunger ปิดอยู่ (ใกล้มาก เต็มกลางภาพ) · eye_open: **ภาพคู่** ตาลืมเรืองแดงชมพู |
| 2 | The way down is open. Together, the Seedbearers step into the Delve. | `cf_s17_p2_bg` · `cf_s17_p2_team` | bg: ปากถ้ำบันไดหินวนลงไปในความมืด แสงอุ่นด้านหลัง · team: Ruby ลอยนำ + **เงา Seedbearer สีทอง 4–6 ร่าง ไม่มีหน้า** เดินลงบันได (มองจากด้านหลัง) |

**รวมชั้นภาพ 44 ไฟล์**

### VFX (พื้นดำ #000)
| ไฟล์ | ขนาด | เฟรม | เล่น | ภาพ |
|---|---|---|---|---|
| `cfx_memory_lights` | 12 เฟรม × 384×384 (4×3) | 12 (ห้ามน้อยกว่านี้) | วนลูป | ดวงไฟความทรงจำเล็ก ๆ หลากสีลอยขึ้นช้า ๆ (s12, s13) |
| `cfx_seed_beam` | 10 เฟรม × 512×128 (2×5) | 10 | วนลูป | ลำแสงชมพูทองแบบนุ่มพุ่งไปข้างหน้า มีประกายวิ่งตามลำ (s13 · เกมยืด/หมุน) |
| `cfx_mirror_shimmer` | 10 เฟรม × 384×384 (5×2) | 10 | วนลูป | แสงสะท้อนรุ้งวิบวับบนกระจก (s15) |
| `cfx_crown_shatter` | 12 เฟรม × 512×512 (4×3) | 12 | ครั้งเดียว | มงกุฎแตก: แสงม่วงทองระเบิดออก เศษประกายกระจาย (s16 ช่อง 2) |

**ทั้งหมด 48 ไฟล์** · ใช้ VFX เดิมของใบ 99/101 ได้: `ssfx_flavor_stream`, `ssfx_bless_glow`, `ssfx_seed_bloom`, `ssfx_root_creep`

## โน้ตฝั่งโค้ด
- แพ็ก `scripts/pack-cinestory102.py` (แบบใบ 101) → `assets/art/cinestory102/` · menu-lazy เฉพาะฉากที่เล่น
- `MOTION_COMICS.s12–s17` เป็น `cineFull` แบบ s00 · act: s16 ช่อง 2 (กดค้าง = มงกุฎแตก) · s16 ช่อง 3 (ปัดขึ้น = ปลูกเมล็ด) · s17 ช่อง 1 (ตาเปิดเอง) · ที่เหลือเล่นต่อเอง
- **ภาพสำรอง:** ฉากที่ชั้นยังไม่มา ใช้คอมิกเดิมใบ 45 · เลิกใช้ `cs_s13_chr_berry_raise`, `cs_pup_berry_look`, `cs_s16_chr_berry_plant`, `cs_s17_chr_team_back` เมื่อชุดนี้มาครบ
- s16 ช่อง 8 (งานเลี้ยง) เป็นช่องใหม่: เพิ่ม caption “That night, the whole kingdom ate together — and every flavor was home.” ต่อท้าย `MOTION_COMICS.s16` (ภาพสำรองตอนยังไม่มีอาร์ต = ข้ามช่องนี้) · เพิ่มบรรทัดนี้ในใบเสียง A24 ชุดถัดไป (`vo_story_s16_8`)

## ส่งมอบ
- วันที่ 30 พ.ย. 2026
- ส่งครบ 48 ไฟล์ที่ assets/incoming/cinestory102/ พร้อม MANIFEST, PROMPTS และ QA_REPORT
- ไฟล์ที่ขาด: ไม่มี
