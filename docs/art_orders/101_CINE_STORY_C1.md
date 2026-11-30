# 101 — ฉากเรื่อง Chapter 1 แบบ cinematic แยกชั้น (s02–s05, s11) · ใบสั่งงานอาร์ต

สถานะ: 📦 ส่งครบ 40 · รอผูกโค้ด · เขียน 30 พ.ย. 2026 · เจ้าของ: "เรากำหนดแนวทาง story ใหม่ อาร์ตเก่าต้องสั่งใหม่ให้เหมือนกัน"
เครื่องมือ: **Codex + imagegen** (เจ้าของสั่งเอง) · ชุดต่อจากใบ 99 (บทเปิด) · ใบต่อไป: 102 (Chapter 2–3 + ตอนจบ + Delve) · 103 (ปกบท + ภาพบอส C1-5)
ส่งไฟล์ที่ `assets/incoming/cinestory101/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json` + ภาพซ้อนชั้นตรวจ `preview_<ฉาก>_pN.png`
**ห้ามมีตัวหนังสือในภาพ · ห้ามมีฮีโร่ที่เล่นได้ (Strawberry, Mint, Cocoa, Taro, Yuzu, Sesame หรือใครที่ดูเหมือน)**

## ทำไมต้องสั่งใหม่
- บทเปิด (s00) เปลี่ยนเป็นแบบ cinematic เต็มจอ แยกชั้น สีน้ำแบบหนังสือนิทาน (ใบ 98/99) แล้ว เจ้าของบอกโอเค
- ฉากเรื่องที่เหลือยังเป็นคอมิกแบบเก่า (ใบ 45 + สมุด Ruby ใบเก่า) → สไตล์ไม่เหมือนกัน และบางภาพยังมีฮีโร่ เช่น s05 ใช้ Strawberry + Ruby หันหลัง และการ์ดฮีโร่ทุกตัว (ผิดกฎ 29 พ.ย.)
- ใบนี้ทำ **5 ฉากของ Chapter 1** ให้เป็นแบบเดียวกับบทเปิด

## 0. วิธีทำ (เหมือนใบ 99)
1. ขึ้นต้นทุก prompt ด้วย **STYLE LOCK ของใบ 98 ข้อ 1** (คัดลอกตรงตัว) · แนบ `assets/incoming/storybook98/sb_p01.png` เป็น style reference ทุกภาพ
2. ทำทีละช่อง: สร้าง "ฉากเต็ม" ก่อน 1 ภาพ (ไม่ต้องส่ง) แล้ว **แยกชั้นจากภาพนั้น** → ทุกชั้นซ้อนตรงกัน
3. ทุกชั้นใช้ผืนผ้าใบ **720×960** ตำแหน่งเดิมเป๊ะ · `_bg` = ทึบเต็มผืน (วาดต่อส่วนที่ถูกบังให้ครบ ไม่มีรู) · ชั้นอื่น PNG32 โปร่งใสจริง ขอบนุ่มแบบสีน้ำ ไม่มีฮาโลขาว
4. ภาพคู่ (pair) = แก้จากภาพแรก (image edit) ตำแหน่ง/ขนาดเดิม เปลี่ยนเฉพาะที่บอก
5. ของสำคัญอยู่ใน **แถบกลางสูง 70%** ของภาพ (เกมตัดขอบบน/ล่างตามจอ และซูมกล้องเข้าไปที่ของสำคัญ)
6. VFX วาดบน **พื้นดำสนิท #000** แบบแสงนุ่ม/สีน้ำ

## 1. ตัวละครที่วาดได้ + ภาพอ้างอิง
- **Ruby** (ภูตแยมทับทิม) แนบ `assets/art/mascot/ruby_talk_proud.webp` และ `assets/incoming/scrollstory99/ss_p11_ruby_wave.png`
- **คุณยาย** (หัวหน้าครัวหลวง หญิงชราผมขาวผูกโบ ชุดแดง ผ้ากันเปื้อน) แนบ `assets/art/story/cs_s16_chr_grandma_ruby_hug.webp` · ตอนถูกแช่แข็งเป็น **โมจิคุณยาย** แนบ `assets/art/story/cs_pup_grandma_mochi_frozen.webp`
- **โมจิชาวเมือง** (โมจิกลมหลากสี หน้าเล็ก) · **ราก/มงกุฎของ The Hunger** แนบ `assets/incoming/scrollstory99/ss_p05_crown.png`, `ss_p07_roots.png`
- **Seedbearers** = **เงาคนย้อนแสงสีทอง ไม่มีหน้า ไม่มีทรงผม/ชุด/อาวุธ** แนบ `assets/incoming/scrollstory99/ss_p10_silhouettes.png`

## 2. ไฟล์ที่ต้องการ (720×960 ทุกชั้น · ลำดับในตาราง = ลำดับที่ปรากฏ)

### s02 · Grandma’s Jam Jar (เริ่ม C1-2 ครั้งแรก · 3 ช่อง)
| ช่อง | ข้อความในเกม (อ้างอิง) | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The Empress is free and her flavor came home. These pipes lead to where Grandma hid her jar. | `cf_s02_p1_bg` · `cf_s02_p1_mid` · `cf_s02_p1_ruby` | bg: อุโมงค์ท่อทองแดงใต้ครัว แสงอุ่นจากด้านบน ริบบิ้นรสหลากสีไหลกลับขึ้นไปตามท่อ · mid: ท่อโค้งและวาล์วฉากหน้าซ้าย-ขวา · ruby: Ruby ยิ้มชี้ลงไปตามท่อ |
| 2 | Before the Hunger caught her, Grandma dropped her jar into the cracks to keep it safe. | `cf_s02_p2_bg` · `cf_s02_p2_grandma` · `cf_s02_p2_jar` | **ภาพย้อนอดีต โทนซีเปีย-ทอง** · bg: ครัวหลวงยามค่ำ พื้นแตกเป็นร่อง รากดำโผล่ · grandma: คุณยาย (คน) คุกเข่าข้างร่อง ปล่อยโหลแยมลงไป สีหน้ากล้าหาญ · jar: โหลแยมแดงตกกลางอากาศ (ชิ้นเดี่ยว เกมเลื่อนลง) |
| 3 | Inside: Grandma’s Battle Recipes! Three seed styles for your Heart Seed; choose one on each floor. | `cf_s02_p3_bg` · `cf_s02_p3_jar` · `cf_s02_p3_jar_open` · `cf_s02_p3_ruby` | bg: ก้นร่องลึกมืด แสงอุ่นจากโหล · jar: โหลแยมปิดฝา วางบนก้อนน้ำตาล · jar_open: **ภาพคู่** ตำแหน่งเดิม ฝาเปิด สมุดสูตรเล่มเล็กลอยขึ้นเรืองทอง หน้ากระดาษปลิว (ไม่มีตัวหนังสืออ่านได้) · ruby: Ruby ตาเป็นประกาย มือแนบแก้ม |

### s03 · The Stolen Flavor (เริ่ม C1-3 ครั้งแรก · 3 ช่อง)
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | This furnace burns the flavor the Hunger steals. Every spark is a piece of someone. | `cf_s03_p1_bg` · `cf_s03_p1_mid` | bg: ห้องเตาเผายักษ์ เปลวไฟส้มแดง ปล่องสูง · mid: เฟือง สายพาน และกรงเหล็กฉากหน้า (ประกายไฟทำด้วย VFX `cfx_ember_sparks`) |
| 2 | Look at those jars. Cursed mochi are trapped inside, drained of everything they are. | `cf_s03_p2_bg` · `cf_s03_p2_jars` · `cf_s03_p2_ruby` | bg: ชั้นวางเหล็กยาวในแสงไฟส้มหม่น · jars: โหลแก้ว 5–7 ใบ ข้างในเป็นโมจิสีซีดตาเศร้า (อิง `cs_s03_chr_prisoner.webp`) · ruby: Ruby แอบหลังเสา มือกุมอก เศร้า |
| 3 | Stop the furnace and their flavor comes home — then your seed can break their curse! | `cf_s03_p3_bg` · `cf_s03_p3_jars_dim` · `cf_s03_p3_jars_free` | bg: ห้องเตาที่ไฟดับ เหลือถ่านเรือง ไอขาวลอย · jars_dim: โหลแก้วเดิม 5–7 ใบ โมจิซีด · jars_free: **ภาพคู่** ฝาโหลเด้งเปิด โมจิกลับมามีสีสด ยิ้ม ริบบิ้นรสวนรอบ |

### s04 · A Voice in the Ice (เริ่ม C1-4 ครั้งแรก · 3 ช่อง)
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | Cursed mochi are frozen in here as fuel. Their voices tremble beneath the frost. | `cf_s04_p1_bg` · `cf_s04_p1_mid` · `cf_s04_p1_fg` | bg: คุกน้ำตาลเยือกแข็ง ผนังน้ำแข็งฟ้าม่วง แสงเย็น · mid: ก้อนน้ำแข็งเรียงแถว ข้างในมีโมจิหลับตา · fg: หินย้อยน้ำแข็งขอบบนและล่าง |
| 2 | That gentle voice… Grandma! She froze herself so the Hunger could not eat her last page. | `cf_s04_p2_bg` · `cf_s04_p2_grandma` · `cf_s04_p2_ruby` | bg: ผนังน้ำแข็งใกล้ ๆ แสงชมพูอุ่นซึมจากข้างใน · grandma: **โมจิคุณยาย** ในก้อนน้ำแข็งใส หลับตายิ้มอ่อน กอดหน้ากระดาษเรืองแสงไว้ (อิง `cs_pup_grandma_mochi_frozen`) · ruby: Ruby เอามือแนบน้ำแข็ง น้ำตาคลอ (มองจากด้านข้าง) |
| 3 | Her flavor is locked inside the Crown itself. We free the others now — then we go get hers. | `cf_s04_p3_bg` · `cf_s04_p3_crown` | bg: เงาสะท้อนบนผิวน้ำแข็ง เห็นต้นไม้ต้นแรกไกลมาก ๆ แบบภาพฝัน · crown: มงกุฎเรืองม่วงทองลอยในเงาสะท้อน มีเส้นแสงชมพูเล็ก ๆ (รสของคุณยาย) ถูกดูดเข้าไป |

### s05 · The Crown Oven (เริ่ม C1-5 ครั้งแรก · 3 ช่อง) — **แทนภาพ Strawberry + การ์ดฮีโร่**
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The Crown Oven. A root of the Crown comes up here to drink the whole kitchen’s flavor. | `cf_s05_p1_bg` · `cf_s05_p1_root` | bg: เตาอบยักษ์ปากเตาเรืองแดงม่วง ในครัวหลวงที่พัง · root: รากดำม่วงหนาพุ่งออกจากปากเตา ปลายรากดูดริบบิ้นรส (ริบบิ้นใช้ VFX เดิม `ssfx_flavor_stream`) |
| 2 | I’m frightened. But Grandma is waiting, and the First Tree is starving. | `cf_s05_p2_bg` · `cf_s05_p2_ruby_scared` · `cf_s05_p2_ruby_brave` | bg: แสงเตาเบลอนุ่ม (ระยะชัดตื้น) · ruby_scared: Ruby ใกล้กล้อง ตัวสั่น กุมมือ · ruby_brave: **ภาพคู่** ท่าเดิม กำหมัดเล็ก ๆ ตามุ่งมั่น |
| 3 | Let’s cut this root together. Then we follow it — all the way to the Crown. | `cf_s05_p3_bg` · `cf_s05_p3_team` | bg: ทางเดินสู่ปากเตา แสงส้มแดงจากข้างหน้า · team: Ruby ลอยนำ + **เงา Seedbearer ย้อนแสงสีทอง 3–4 ร่าง ไม่มีหน้า** ยืนหันหลังเผชิญปากเตา (มองจากด้านหลัง) |

### s11 · Chapter 1 Complete (หลังชนะ C1-5 · 2 ช่อง)
| ช่อง | ข้อความ | ไฟล์ | ภาพ |
|---|---|---|---|
| 1 | The Crown Oven goes cold. The wounded root tears itself free… | `cf_s11_p1_bg` · `cf_s11_p1_root` | bg: เตาอบเย็นสนิท ควันเทาลอย ครัวเงียบ · root: รากที่บาดเจ็บ (มีรอยแตกเรืองแดง) ฉีกตัวออกจากพื้น ดิน/อิฐกระเด็น |
| 2 | …and burrows down through the earth, toward the garden below. | `cf_s11_p2_bg` · `cf_s11_p2_root` | bg: ภาพตัดขวางชั้นดิน ครัวด้านบน + สวนหมักเรืองเขียวอมม่วงด้านล่างลึก ๆ · root: รากชอนไชลงเป็นเส้นโค้ง (ชั้นนี้เกมเลื่อนลงตามนิ้ว) |

**รวมชั้นภาพ 37 ไฟล์**

### VFX (พื้นดำ #000 · เฟรมเรียงซ้าย→ขวา บน→ล่าง ไม่มีช่องว่าง)
| ไฟล์ | ขนาด | เฟรม | เล่น | ภาพ |
|---|---|---|---|---|
| `cfx_ember_sparks` | 12 เฟรม × 384×384 (4×3) | 12 (ห้ามน้อยกว่านี้) | วนลูป ไร้รอยต่อ | ประกายไฟส้มแดงลอยขึ้นช้า ๆ แบบสีน้ำ (s03 ช่อง 1) |
| `cfx_ice_glint` | 10 เฟรม × 384×384 (5×2) | 10 | วนลูป | ประกายน้ำแข็งฟ้าขาวกะพริบนุ่ม ๆ เกล็ดหิมะลอย (s04) |
| `cfx_jar_pop` | 8 เฟรม × 256×256 (4×2) | 8 | ครั้งเดียว | ฝาโหลเด้ง + แสงหลากสีพุ่งออก (s03 ช่อง 3 · เกมเล่นหลายจุด) |

**ทั้งหมด 40 ไฟล์** · ใช้ VFX เดิมของใบ 99 ได้: `ssfx_flavor_stream`, `ssfx_root_creep`, `ssfx_bless_glow`

## 3. ข้อห้าม
- ห้ามตัวหนังสือ/ตัวเลข/ลายเซ็น (สมุดสูตรให้เป็นลายเส้นอ่านไม่ออก)
- ห้ามฮีโร่ที่เล่นได้ทุกช่อง · Seedbearers = เงาคนไม่มีหน้าเท่านั้น
- สไตล์ต้องเหมือนใบ 98/99 (สีน้ำ/กวอช แสงทอง ไม่มีเส้นขอบดำหนา) · The Hunger/รากน่ากลัวแบบนิทาน ไม่สยอง
- ชั้นของช่องเดียวกันซ้อนตรงตำแหน่ง · ห้ามพื้นหมากรุก/พื้นขาวในชั้นโปร่งใส

## 4. MANIFEST.json
ทุกแถว: `key`, `file`, `bytes`, `sha256`, `width`, `height`, `scene` (`s02`…), `panel`, `layer` (`bg`/`mid`/`chr`/`fg`/`prop`/`pair`/`fx`), `order`, `pairOf`, `background` (`opaque`/`transparent`/`black`) · VFX เพิ่ม `frameWidth`, `frameHeight`, `frameCount`, `columns`, `loop`

## 5. โน้ตฝั่งโค้ด
- แพ็กคัดลอก `scripts/pack-scrollstory99.py` → `scripts/pack-cinestory101.py` → `assets/art/cinestory101/` · ตัดขอบชั้นโปร่งใส + เก็บ offset (แบบ `SS99_BOX`) · VFX luminance alpha ครึ่งความละเอียด · **menu-lazy** โหลดเฉพาะฉากที่กำลังเล่น
- เปลี่ยน `MOTION_COMICS.s02–s05, s11` เป็นแบบ `cineFull` เหมือน s00 (`scroll:[{layers, cap, act, fx…}]`) · ข้อความเดิมจาก `RUBY_STORYBOOK[1–4]` / caption เดิม · ภาพคู่ใช้ act กดค้าง/ปัด เฉพาะ s02 ช่อง 3 (เปิดโหล) และ s03 ช่อง 3 (ปลดโหล) · ที่เหลือเล่นต่อเอง
- **ภาพสำรอง:** ฉากไหนชั้นยังไม่มา ใช้คอมิกเดิม (ใบ 45) แบบปัจจุบัน · เลิกใช้ `cs_s05_chr_berry_ruby_back` และการ์ดฮีโร่ใน s05 เมื่อชุดนี้มาครบ
- สมุด Ruby (`RUBY_STORYBOOK` ภาพ `ruby_comic_s2–s5`) ในหน้า Story เปลี่ยนไปใช้ `cf_*_bg` + ชั้น Ruby ของฉากเดียวกัน (ภาพเก่าเก็บเป็นสำรอง)

## 6. ส่งมอบ
- วันที่ 30 พ.ย. 2026
- ส่งครบ 40 ไฟล์ที่ assets/incoming/cinestory101/ พร้อม MANIFEST, PROMPTS และ QA_REPORT
- ไฟล์ที่ขาด: ไม่มี
