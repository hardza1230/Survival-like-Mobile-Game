# ฐานความรู้เคส Playtest: Mochi Mayhem

เอกสารนี้รวบรวม feedback และบั๊กจากการทดสอบบนมือถือจริง เพื่อใช้เป็น regression list ก่อนปล่อยเกมแต่ละรุ่น รายละเอียดเชิงเทคนิคเรื่อง UI แนวนอนและ fullscreen อยู่ที่ [LANDSCAPE_FULLSCREEN_UI_KNOWLEDGE.md](./LANDSCAPE_FULLSCREEN_UI_KNOWLEDGE.md)

## วิธีใช้เอกสารนี้

- `ต้องตรวจซ้ำ` หมายถึงเคยมีรายงาน แม้แก้โค้ดแล้วก็ต้องทดสอบบนเครื่องจริง
- `ข้อกำหนด` หมายถึงทิศทางการออกแบบที่ผู้ใช้ยืนยันแล้ว
- `Known fix` หมายถึงมีวิธีแก้ที่เคยใช้สำเร็จและไม่ควรถอยกลับ
- เมื่อปิดเคส ให้บันทึกรุ่นเกม รุ่น APK อุปกรณ์ และภาพยืนยัน ไม่ลบประวัติเคส

## A. Gameplay และ Balance

| ID | เคส/ข้อกำหนด | สิ่งที่ต้องยืนยัน |
|---|---|---|
| BAL-01 | ผู้เล่นเก่งเร็วเกินไป | ความยากต้องยังมีแรงกดดันหลังเลือกสกิลหลายรอบ |
| BAL-02 | ความเร็วเดินตัวละครสูงเกินไป | เคลื่อนที่ควบคุมง่าย ไม่วิ่งพ้นการอ่านฉากหรือหลบได้ฟรีเกินไป |
| BAL-03 | เลเวลตัวละครขึ้นเร็วเกินไป | ช่วงห่างการเลเวลอัพเหมาะกับความยาวเวฟและไม่หยุดเกมถี่เกินไป |
| BAL-04 | ตัวเลือก/จำนวนสกิลมากจน build เก่งเกินไป | จำกัด power budget, จำนวนช่อง และโอกาสเกิดตัวเลือกซ้ำอย่างเหมาะสม |
| BAL-05 | ความแรงสกิลไม่สมดุล | เทียบ DPS, area coverage, crowd control, cooldown และเงื่อนไขใช้งาน ไม่ดูเฉพาะ damage ต่อครั้ง |
| BAL-06 | จบด่าน 1 ต้องปลดล็อกด่าน 2 ทันที | ตรวจ save flag, หน้าเลือกด่าน และกรณีกลับเข้าเกมใหม่ |
| BAL-07 | เวฟตอบสนองต่อความเร็วการกำจัด | ผู้เล่นที่ฆ่าเร็วทำให้ interval สั้นลง/เพดานศัตรูสูงขึ้นภายใน cap แต่ห้ามเพิ่ม damage หรือเปลี่ยนสัดส่วนเป็นตัวยิงไกล |
| BAL-08 | เวฟต้นต้องเป็นช่วงเรียนรู้ | เวฟแรกมีศัตรูประชิดเป็นหลักและตัวยิงไกลไม่เกินน้ำหนักที่กำหนด; ความหนาแน่นค่อยเพิ่มในเวฟหลัง |
| BAL-09 | เวลาหมดต้องหยุด spawn แล้วเคลียร์สนาม | mode เปลี่ยนจาก `wave` เป็น `waveclear`, จำนวนศัตรูใหม่ไม่เพิ่ม และเริ่มเวฟถัดไปหลังตัวที่เหลือเป็นศูนย์เท่านั้น |
| BAL-10 | Power Rating ต้องเทียบข้าม build ได้ | ตรวจสูตรจากเลเวลตัวละคร/ยศ/พร/อุปกรณ์/Mastery และเทียบอัตราชนะกับค่าพลังแนะนำ 100/280/560/940/1450 |
| BAL-11 | Power Guide ต้องลดหน้าผาความยากโดยไม่ลบ progression | พลังต่ำสุดช่วย HP/ดาเมจศัตรูไม่เกินประมาณ 19%/15% และเพิ่ม catch-up reward สูงสุด 30%; พลังสูงกว่าคำแนะนำต้องไม่ทำให้ศัตรูสเกลตาม |
| BAL-12 | ต่อหนึ่งด่านมี Awaken ไม่เกิน 2 | เมื่อถือ Attack MAX + Passive ครบคู่ที่สาม การ์ด Awaken ต้องไม่เข้ากองอีก; รีเซ็ตเพดานเมื่อเริ่มด่านใหม่ |
| BAL-13 | โค้ง EXP และฐานผู้เล่นต้องผลักให้พัฒนา meta | EXP เริ่ม 7 และโต `×1.20+3`; ผู้เล่นฐาน HP 90, damage ×0.90, speed 166, crit ×1.55 แต่ Power Guide ยังช่วยผู้เล่นต่ำกว่าคำแนะนำตามเพดานเดิม |

## B. ศัตรู กระสุน และบอส

| ID | เคส/ข้อกำหนด | Known fix / Regression check |
|---|---|---|
| ENM-01 | มดด่าน 1 สีกลืนกับพื้นจนมองไม่เห็น | เพิ่ม contrast ด้วยสี silhouette, rim/highlight หรือ shadow; ตรวจบนจอมือถือที่ความสว่างต่ำ |
| ENM-02 | มดบางตัวมีแถบสีดำใต้เท้าตั้งแต่ยังไม่โจมตี | แถบ telegraph/indicator ต้องซ่อนเป็นค่าเริ่มต้นและถูก destroy/reset เมื่อ recycle object จาก pool |
| ENM-03 | กระสุนมอนสเตอร์ด่าน 1 มองไม่ชัด | ใช้สีที่ตัดกับพื้น ขอบสว่าง/outline และขนาดอ่านได้; ตรวจระหว่าง VFX หนาแน่น |
| ENM-04 | ลูกศรชี้บอสไม่ต้องแสดงระยะเป็นเมตร | แสดงเฉพาะทิศ และซ่อนเมื่อบอสอยู่ในพื้นที่มองเห็น |
| ENM-05 | เลเวลอัพตรงกับบอสเข้า cutscene แล้ว state ชนกัน | ทำ transition queue/lock: cutscene กับ level-up เปิดพร้อมกันไม่ได้ และ resume time/physics เพียงครั้งเดียว |
| ENM-06 | ด่าน 2 ต้องเป็นฉากใหม่ มี monster และ boss ใหม่ | ห้าม reuse ชุดศัตรู/บอสเดิมเพียงเปลี่ยนสี; ตรวจ lore, silhouette, mechanic และ reward ของด่าน |
| ENM-07 | ด่าน 3 ต้องใช้ศัตรูห้องเครื่องพริกเฉพาะธีม | ตรวจ basic/fast-dasher/shooter/bomber/tank-siege ใช้ `e_fire_*` ถูกบทบาท, alpha จริง, ไม่มี tint ค้างจาก pool, hitbox อยู่ใน silhouette และ Elite ใช้โกเลมเตาถ่าน |
| ENM-08 | ด่าน 4 ต้องใช้ศัตรูคุกเย็นเฉพาะธีมและ Frostbite | ตรวจ `e_ice_*` ถูกบทบาท, alpha จริง, hitbox อยู่ใน silhouette, Elite ใช้ผู้คุมประตูเยือกแข็ง และการชน/กระสุนทำให้ช้าชั่วคราวโดยไม่ค้างข้ามด่าน |
| ENM-09 | คลอกมอว์ด่าน 2 ห้ามเป็นสี่เหลี่ยมดำ/ขาว | ตรวจชีต 4×2 เปิดได้ครบ 8 เฟรม, alpha โปร่งใสจริง และ `setTintFill` ตอนโดนตีเปลี่ยนเฉพาะตัวบอสโดยไม่เติมพื้นทั้งเซลล์ |
| ENM-10 | ด่าน 5 ต้องมีศัตรูเฉพาะธีมครบ 5 บทบาท | ตรวจ `e_oven_*` ทุกชนิด, silhouette/hitbox, เวฟแรกไม่มียิงไกล, elite ใช้อัศวินมงกุฎไหม้ และ pool reuse ไม่ค้าง texture/tint |
| BOS-05 | The Great Hunger ต้องเล่นครบ 4 เฟสและทุกท่าหลบได้ | ตรวจ phase 72/40/14%, telegraph ของ Crown Rain/Cleave/Oven Cross/Void Maw/Eclipse, ช่องกระสุน, แรงดูด, cleanup orbiters และ FPS บน Android |
| BOS-06 | บอสทุกตัวห้ามถูก burst ข้ามเฟส | ยิงดาเมจเกิน threshold และยิงซ้ำในเฟรมเดียวกัน ต้องหยุด HP ตรงเส้นเฟส, ขึ้นคำว่า `อมตะ`, ไม่รับดาเมจระหว่างโล่ transition และปลดหลัง transition จบเท่านั้น |

## C. Skills, VFX และ Cards

| ID | เคส/ข้อกำหนด | สิ่งที่ต้องยืนยัน |
|---|---|---|
| SKL-01 | Rework Sakura Aura ทั้ง VFX และ mechanic | เอฟเฟกต์ต้องอ่านจังหวะสะสม/ปล่อย Bloom ได้ และ mechanic ไม่ซ้ำกับ aura damage ธรรมดา |
| SKL-02 | เอา Chilli Nova ออกจากเกม | ไม่เหลือใน pool การ์ด, loadout, evolution, UI, save เก่า และ asset preload |
| SKL-03 | เพิ่ม Star Guard VFX sprite | ตรวจ spawn, animation, camera assignment, scale, cleanup และ object pooling |
| SKL-04 | Skill card ต้องบอกคู่ Evolution ชัดเจน | แสดงชื่อ/ไอคอนสกิลที่จับคู่กันโดยไม่ให้ข้อความทับพื้นที่ดาว |
| SKL-05 | Level Up เลือกจาก 4 การ์ด | ทุกใบกดได้ hit zone ตรง และ layout ไม่ล้นที่ 720×320 CSS px |
| SKL-06 | Artwork การ์ดต้องทำใหม่ทั้งหมด | ใช้ visual language เดียวกัน แยก Attack/Passive ชัด และ artwork ต้องสื่อ mechanic ไม่ใช่เพียง emoji |
| SKL-07 | รูปแบบการ์ดอ้างอิง Isekai Drifters | ใช้การ์ดแนวตั้งอ่านเร็ว: หมวด, ภาพ, ชื่อ, ผล, ระดับ/ดาว, คู่ Evolution |
| SKL-08 | Unique ไม่อยู่ใน Level Up card | ที่ Lv3/7/11 ต้องอัปอัตโนมัติและ card pool มีเฉพาะ Attack/Passive/Awaken |
| SKL-09 | กันแตะการ์ดผิดโดยไม่ตั้งใจ | หลังเปิด overlay ต้องมี input lock 550ms; แตะครั้งแรกเลือกและแตะใบเดิมซ้ำจึงยืนยัน |
| SKL-10 | Awaken ต้องบอกคู่ชัด | รายละเอียดแสดง `Attack MAX + Passive` พร้อมชื่อและไอคอนของทั้งสองฝั่ง |
| SKL-11 | Passive card ต้องบอกว่าจับคู่กับอะไรดี | Passive ที่มี Awaken แสดงสกิลโจมตีคู่ครบทุกคู่; ใบที่ไม่มีคู่ตรงแสดงสาย build ที่เหมาะ โดยข้อความไม่ทับดาว/ปุ่มยืนยัน |
| SKL-12 | Unique ทุกเลเวลต้องอลังการขึ้น ไม่ใช่แค่แรงขึ้น | เทียบ Lv1–4 ครบ 5 ตัว: จำนวนวงแหวน/ประกาย, flash, shake และ finisher เพิ่มทีละขั้นโดยไม่บดบัง telegraph อันตราย |

## D. Character และ Sprite

| ID | เคส/ข้อกำหนด | Known fix / Regression check |
|---|---|---|
| CHR-01 | Mint และ Cocoa ต้องเป็นตัวละครเล่นได้ | ตรวจหน้าเลือกตัว, unlock/save, active, passive, preview และ gameplay |
| CHR-02 | ตัวละครใหม่เล็กและขนาดไม่เท่า Strawberry/Momo | ใช้ optical silhouette baseline ไม่ใช้ขนาด canvas; v2.3.1 ตั้ง baseline 90px, Mint ×1.08, Cocoa ×1.10 |
| CHR-03 | Sesame เลือกแล้วเกิด `p.play is not a function` | Animated VFX ต้องสร้างด้วย `physics.add.sprite` ไม่ใช่ `physics.add.image`; เพิ่ม smoke test เลือกตัวแล้วเริ่มเล่น |
| CHR-04 | สร้าง sprite สำหรับ character และ VFX | แยก sprite contract: frame size, anchor/feet, transparent padding, FPS, loop, atlas key และ camera layer |
| CHR-05 | Taro Unique ต้องตอบแทนการวางเส้นทาง | เดินเป็นเส้นยาว/สั้นแล้วเทียบจำนวนจุด ลำดับระเบิด ตัวคูณมีเพดาน การรีเซ็ต Dash และ path haste |
| CHR-06 | Sesame Unique ต้องเป็นเขตป้องกันเชิงตำแหน่ง | กระสุนนอกเขตไม่ถูกลบ กระสุนเข้าเขตถูกสะท้อน จำนวนประจุสัมพันธ์กับ pulse/final blast และ VFX ถูก cleanup |
| CHR-07 | หน้าเลือกตัวและอุปกรณ์ใช้ Character Card | ทั้ง 5 ตัวใช้ภาพ 768×1024 alpha จริง ไม่แสดงเฟรมจาก sprite sheet; ตรวจสถานะล็อก/เลือกและ fallback เมื่อ texture หาย |

## E. ภาพ ความคมชัด และ Performance

| ID | เคส/ข้อกำหนด | สิ่งที่ต้องตรวจ |
|---|---|---|
| VIS-01 | ภาพเกมดูไม่ชัดแม้ asset ยังไม่มาก | ตรวจ canvas backing resolution, DPR, texture filtering และ source asset resolution |
| VIS-02 | เกมควรลื่นกว่านี้ | profile frame time แยก update/render; ตรวจ overdraw, particles, object pooling, texture swaps และ allocation ใน update loop |
| VIS-03 | World object โผล่ซ้ำ/ค้างจากกล้อง UI | object ที่ spawn ใหม่ต้องเรียก `camWorld()` เพราะ `camera.ignore(group)` อาจไม่ครอบสมาชิกที่เพิ่มภายหลัง |
| VIS-04 | Pool เต็มแล้วเกม crash | ทุก `getFirstDead(false)`/`create()` ต้อง guard `null` หรือ recycle ตัวที่ยังมีชีวิตตามความสำคัญของ object |
| VIS-05 | หัวใจ/แม่เหล็กอ่านชัดแต่ต้องเก็บไว้ได้ | ฮาโล/วงชีพจร/การลอยยังอยู่ แต่ item velocity ต้องเป็นศูนย์และ pickup radius ฐานเท่ากับ 80 |
| VIS-06 | Stage 2 mini/boss ต้องแยก silhouette | Valve Maw ต้องอ่านเป็นวาล์วกลมพร้อมเกจ; Clogmaw ต้องใหญ่/กว้าง/มีมงกุฎท่อ และ hitbox ไม่เกินตัวภาพ |
| VIS-07 | Clogmaw flipbook 8 เฟรมต้องตรงกับท่า | ตรวจ 4×2 ไม่มี bleed ระหว่างเซลล์, anchor ไม่กระโดด, reveal เล่นเฟรม 2–3, prison/suction/overflow ใช้ 4/5/6 และ phase ใช้เฟรม 7 ก่อนกลับ idle 0–1 |
| VIS-08 | สี่เหลี่ยมดำ 352×366 ระหว่างบอสด่าน 2 | VFX จาก `ASSET_FX` ต้องใช้ ADD เป็นค่าเริ่มต้น รวม aura/enrage; ทดสอบ suction/overflow และ Unique ทุกตัวบน Android/WebGL โดยต้องเห็นฉากหลังผ่านพื้นที่ดำของชีต |

## F. Landscape, Fullscreen และ UI

| ID | เคส/ข้อกำหนด | Known fix / Regression check |
|---|---|---|
| UI-01 | เกมต้องเป็นแนวนอน | Android ใช้ `landscape` แบบ native โดยไม่มีหน้าขอหมุน; PWA manifest ใช้ `orientation: landscape` |
| UI-02 | มีขอบขาวซ้าย–ขวา | Phaser `RESIZE` + canvas fixed `100vw × 100dvh`; ตรวจ body margin/background/overflow |
| UI-03 | ต้อง fullscreen ตั้งแต่หน้าโหลดใน APK | native immersive ใน `onCreate()` และ fullscreen ทั้ง main/launch theme |
| UI-04 | Browser ไม่ fullscreen อัตโนมัติ | Fullscreen API เรียกหลัง first user gesture ตามข้อจำกัด browser |
| UI-05 | Hub/menu ตัวเล็กและบีบ | ใช้ grid หลายคอลัมน์พร้อม minimum button height |
| UI-06 | Pause UI ซ้อนกัน | held-skill panel แยกพื้นที่ และปุ่ม action วางแนวนอน; rebuild หลัง resize |
| UI-07 | การ์ด 4 ใบมีข้อความ/ไอคอนซ้อน | จำกัดบรรทัด แยกโซน stars/evolution และตรวจ bounds ทุกใบ |
| UI-08 | Talent/Gear/Character/Bestiary ล้นจอ | ใช้ layout รายหน้าและทดสอบความสูง 320–345 CSS px |
| UI-09 | ตัวละคร gameplay ยังเล็ก | ตรวจ optical scale พร้อม world camera zoom, shadow, aura และ hitbox |
| UI-10 | v2.3.1 UI ขยายเกินจอ/ปุ่มด้านขวาหลุด | `Scale.RESIZE` ต้องใช้ CSS px โดยตรงและแยก DPR ไปไว้ที่ `config.resolution`; ห้ามหาร layout หรือ input ด้วย DPR ซ้ำ |

## G. State และ Lifecycle ที่ต้องระวัง

### Overlay priority

เมื่อหลาย event เกิดเฟรมเดียวกัน ให้ใช้ลำดับความสำคัญและ state lock เดียว:

1. Stage complete / game over
2. Boss cutscene
3. Level up
4. Pause
5. Gameplay

Overlay ใหม่ต้องตรวจ active overlay ก่อนเปิด และ event ที่ถูกพักต้องเข้า queue แทนการสร้าง UI ทับกัน

Wave Story Cutscene ต้อง pause physics เพียงครั้งเดียว, แตะข้ามได้, auto-close ได้ และเรียก `beginWave()` ครั้งเดียวเท่านั้น โดยไม่ชนกับ Level Up/Boss Intro

### Object pool reset contract

ทุก enemy/projectile/VFX ที่นำกลับมาใช้ต้อง reset อย่างน้อย:

- texture/frame/animation
- tint, alpha, visibility และ active
- scale, rotation และ depth
- velocity, acceleration และ body enable
- telegraph/black bar/child graphics
- timers, phase flags และ hit history
- camera assignment

เคสมดมีแถบดำทั้งที่ยังไม่โจมตีเป็นสัญญาณว่ามี child indicator หรือ state จาก object เดิมค้างใน pool

## H. Definition of Done สำหรับเคสจากภาพมือถือ

- [ ] ระบุอุปกรณ์/Android, รุ่นเกม, รุ่น APK และ CSS viewport
- [ ] ทำให้เกิดซ้ำได้หรือมีคำอธิบาย state ที่ชัดเจน
- [ ] แยกว่าปัญหาอยู่ที่ asset, layout, camera, state, pool หรือ native shell
- [ ] แก้แล้วตรวจหน้าที่เกี่ยวข้องทั้งหมด ไม่ตรวจเฉพาะภาพต้นเหตุ
- [ ] build web และ Android ผ่าน
- [ ] ติดตั้ง APK ใหม่เมื่อมี native change
- [ ] มีภาพยืนยันจากเครื่องจริงในสัดส่วนอย่างน้อย 16:9 และ 20:9
- [ ] เพิ่มเคสนี้ใน regression list หากมีโอกาสกลับมาเกิดซ้ำ


## I. Character Profiles & Signature Weapons (v2.29.0)

| ID | เคส | ผลที่ต้องได้ |
|---|---|---|
| CHR-01 | เริ่มรันทั้ง 5 ตัวละคร | มีอาวุธประจำตัว Lv1 ก่อนเลือกอาวุธรอง |
| CHR-02 | หน้าเลือกอาวุธ | แสดง Mastery และสุ่มอาวุธรอง 3 ใบไม่ซ้ำอาวุธประจำตัว |
| CHR-03 | เลือกอาวุธรอง | ถืออาวุธ 2 ชิ้นโดยอาวุธประจำตัวไม่หาย |
| CHR-04 | โมโม่ใช้ Sprinkle | ยิงเพิ่ม 2 นัด คูลดาวน์ -10% |
| CHR-05 | มินต์ใช้ Frost | รัศมี +14% แช่นาน +18% คูลดาวน์ -14% |
| CHR-06 | โกโก้ใช้ Meteor | ดาเมจ/พื้นที่เพิ่ม คูลดาวน์ +5% |
| CHR-07 | ตาโร่ใช้ Thunder | ชิ่งเพิ่ม 2 เป้า คูลดาวน์ -14% |
| CHR-08 | งาดำใช้ Mirror | เขตกว้าง +12% สะท้อนเพิ่ม 2 นัด คูลดาวน์ -12% |
| CHR-09 | ผ่านประตูด่านถัดไป | คืนอาวุธประจำตัว Lv1 ไม่เริ่มมือเปล่า |
| CHR-10 | การ์ดตัวละครแนวตั้ง/แนวนอน | ชื่อ อาวุธ บทบาท และเรตไม่ทับปุ่ม |
| CHR-11 | อาวุธครบ 4 ช่อง | อาวุธประจำตัวนับรวมและไม่เกิน SKILL_CAP |
| CHR-12 | Awaken อาวุธประจำตัว | Mastery ยังทำงานและไม่บัฟอาวุธรอง |


## J. เจ้าของรอบ 21–22 พ.ย. (v8.2.44–8.2.53)

| ID | เคส | ผลที่ต้องได้ | แก้ใน |
|---|---|---|---|
| OWN-2201 | แจกการ์ดภารกิจแล้วกด ▶ Start / Reroll | กดติดทุกครั้ง · ไม่มีข้อความยาวใต้การ์ด | 8.2.46 |
| OWN-2202 | บอส C1-4 Ice Cage Sealing | ยืนในเส้นเตือนตอนกรงกระแทก = โดนทั้งแนว · ช่องว่าง 1 ช่องรอด | 8.2.47 |
| OWN-2203 | Hunger Crack หลุมสุดท้าย | มอน 4 ระลอก × 10 (Ch1 × 6) + ตัวถึก + Abyss Brute · FPS ไม่ตก | 8.2.48 |
| OWN-2204 | Expedition แตะรัว ๆ | ตัวละครขนาดคงที่ | 8.2.49 |
| OWN-2205 | เสียงพากย์บอสระหว่างสู้ | ได้ยินชัด เพลงเบาลงตอนพูด | 8.2.50 |
| OWN-2206 | เล่นนาน ๆ หลายภารกิจ | มอนไม่ล่องหน (ไม่เห็นแต่เงา) · ยังไม่ยืนยันต้นเหตุ 100% → ต้องตรวจซ้ำ | 8.2.51 |
| OWN-2207 | Hunt Elite ปาขวด | ขวดลอยโค้ง มีเป้าพื้น เดินออกทัน = หลบได้ | 8.2.45 |
| OWN-2208 | Escort the Wisp | ตะเกียง 3 ดวงในห้องเดียว · ฆ่ามอนในแสงดวงละ 10 · มอนแดงขโมยแสง 2 · ย้ายห้องแล้ว Wisp ตาม · ไม่มีเลือดไหล | 8.3.268 |
| OWN-2209 | Forge หลังรวมสกุล | อัปแถว 1–3 ใช้ Twist Cream · Jam/Honey เก่าแปลง ×2 ครบ | 8.2.52 |
