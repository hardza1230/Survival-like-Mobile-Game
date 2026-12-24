# 120 — ไอคอนปุ่ม Unique + Unique Gear + ศาลเจ้า Delve (25 ภาพ) · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.201 · รอ QA มือถือ · เขียน 24 ธ.ค. 2026 (เจ้าของสั่ง) · ยังไม่มีโค้ด ตอนนี้เกมแสดงอีโมจิแทน
ส่งไฟล์ที่ `assets/incoming/icons120/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · 🎨 อาร์ตจริงทุกภาพ · **ห้ามมีตัวหนังสือในภาพ**
prompt พร้อมคัดลอกไปสั่ง AI อยู่ใน `120_PROMPT.txt`

## ระบบในเกม (อ้างอิง)
- **ปุ่ม Unique:** ปุ่มกลมขวาล่าง กดใช้ท่าใหญ่ของฮีโร่ เห็นตลอดทุกด่าน
- **Unique Gear:** อุปกรณ์หายากที่ดรอปใน Delve มีพลังแรงแลกกับข้อเสีย
- **ศาลเจ้า Delve:** การ์ดเลือก 1 จาก 3 ตอนเริ่มห้อง

## ไฟล์ที่ต้องการ
ทุกไฟล์: ภาพนิ่งแยกไฟล์ PNG32 **256×256** โปร่งใส วัตถุอยู่กลาง กว้าง ~85% ขอบใส ≥ 8 px ไม่มีกรอบหรือพื้นปุ่ม

### A — ไอคอนปุ่ม Unique · แสดงจริง ~52 px บนปุ่มกลม
ภาพอ้างอิง: `assets/art/build_paths/taro_storm_mark.webp`, `taro_overcharge.webp`, `taro_plasma_field.webp` (ปุ่มของ Taro ที่มีแล้ว)
| ไฟล์ | ท่าในเกม | สีหลัก | ภาพ |
|---|---|---|---|
| `ic_uq_berry_rebound.png` | Strawberry Rebound | ชมพู | สตรอว์เบอร์รีเด้ง มีเส้นโค้งกระดอน 2 จังหวะ |
| `ic_uq_mint_gale.png` | Mint Gale | ฟ้าอ่อน | ใบมินต์หมุนในสายลมเกลียว |
| `ic_uq_bear_slam.png` | Bear Slam (ก่อนเลือก Build) | ม่วง | อุ้งเท้าหมีช็อกโกแลตตบพื้น |
| `ic_uq_rocket_gauntlet.png` | Rocket Gauntlet (Brawler) | ส้มไฟ | นวมช็อกโกแลตพุ่งเฉียงขึ้นขวา มีไฟท้าย |
| `ic_uq_colossus_fist.png` | Colossus Fist (Titan) | น้ำตาลคาราเมล | กำปั้นช็อกโกแลตยักษ์ทุบลง พื้นแตก |
| `ic_uq_phantom_rush.png` | Phantom Rush (Dash Boxer) | ม่วงอ่อน | นวมชกพร้อมเงาซ้อน 2 ชั้น |
| `ic_uq_citrus_command.png` | Citrus Command (ก่อนเลือก Build) | เหลือง | ผลยูซุกับธงใบไม้เล็กปักสั่งการ |
| `ic_uq_meteor_peel.png` | Meteor Peel (Guardian) | เหลืองทอง | ส้มโอตกเป็นอุกกาบาต มีเปลือกปลิวเป็นหาง |
| `ic_uq_piercing_shot.png` | Piercing Shot (Zest Swarm) | เขียวไลม์ | ลูกธนูแสง 3 ดอกแผ่เป็นพัด หัวเป็นไลม์ |
| `ic_uq_flavor_storm.png` | Flavor Storm (Juice Workshop) | ชมพูอมแดงอ่อน | พายุน้ำผลไม้หมุนรอบเม็ดรสเรืองแสง |

### B — Unique Gear · แสดงจริง ~35–90 px ในกระเป๋า
ภาพอ้างอิง: `assets/gear/weapons/w_whisk.webp`, `assets/gear/gloves/gl_dragon.webp`, `assets/gear/armor/ar_royal.webp`, `assets/gear/boots/bo_wind.webp`, `assets/gear/amulets/am_moon.webp`, `assets/gear/rings/ri_diamond.webp` · ต้องดูพิเศษกว่าของ Legend · ถุงมือและรองเท้าวาดเป็นคู่
| ไฟล์ | ชื่อในเกม | ช่อง · ความรู้สึก | ภาพ |
|---|---|---|---|
| `gear_uq_glass_pin.png` | Glass Rolling Pin | อาวุธ · แรงมากแต่เปราะ | ไม้คลึงแป้งแก้วน้ำตาลใส มีรอยร้าวเรืองแสง |
| `gear_uq_twin_whisk.png` | Twin Whisk | อาวุธ · ตีเร็ว | ตะกร้อตีไข่คู่ไขว้กัน มีเส้นลม |
| `gear_uq_spice_mitts.png` | Ember Spice Mitts | ถุงมือ · ติดไฟ | ถุงมือเตาอบคู่ ลายพริก ขอบถ่านเรือง |
| `gear_uq_giant_gloves.png` | Bossbreaker Gloves | ถุงมือ · แรงใส่บอส | นวมขนมปังอบยักษ์คู่ หุ้มเหล็กดัดลายวาฟเฟิล |
| `gear_uq_candy_shell.png` | Candy Shell Plate | เกราะ · กันหนัก | เกราะอกเปลือกลูกอมหนา ใสวาวสีฟ้าอมชมพู |
| `gear_uq_rage_apron.png` | Rage Apron | เกราะ · เลือดน้อยยิ่งแรง | ผ้ากันเปื้อนเชฟแดงเข้ม ชายไหม้ มีไอร้อน |
| `gear_uq_rush_boots.png` | Sugar Rush Boots | รองเท้า · วิ่งเร็ว | รองเท้าคู่ลายลูกกวาดเกลียว มีหางน้ำตาลฟู่ |
| `gear_uq_frost_treads.png` | Frostbite Treads | รองเท้า · แช่แข็ง | บูทคู่ไอศกรีม พื้นเป็นเกล็ดน้ำแข็งน้ำตาล |
| `gear_uq_echo_locket.png` | Echo Locket | สร้อย · คริระเบิด | ล็อกเก็ตเปิด ข้างในมีวงคลื่นแสงซ้อน |
| `gear_uq_dash_heart.png` | Whirlwind Heart | สร้อย · แรงหลังพุ่ง | จี้หัวใจเยลลี่ฟ้า มีลมหมุนข้างใน |
| `gear_uq_hunger_ring.png` | Ring of Endless Hunger | แหวน · ฆ่าแล้วฮีล | แหวนโดนัทม่วง ตรงหัวแหวนเป็นปากกลวงเล็กมีควันม่วง |
| `gear_uq_lucky_charm.png` | Four-Leaf Gummy | แหวน · โชคดี | แหวนทอง หัวเป็นกัมมี่โคลเวอร์สี่แฉกเขียวใส |

### C — การ์ดศาลเจ้า Delve · แสดงจริง ~60–78 px · แสงเขียวน้ำทะเล `#7FE3D0` ชิดวัตถุ
ภาพอ้างอิง: `assets/art/relics81/trade_rush.webp`, `assets/art/icons/relic_streak.webp`
| ไฟล์ | ชื่อในเกม | ผล | ภาพ |
|---|---|---|---|
| `dv_shrine_overdrive.png` | Support Overdrive | คูลดาวน์ตัวช่วย −40% | มือโมจิสองข้างแตะกัน มีวงนาฬิกาทองหมุนรอบ |
| `dv_shrine_chain.png` | Chain Detonation | มอนตายแล้วระเบิด | ลูกอม 3 ลูกระเบิดต่อกันเป็นลูกโซ่ |
| `dv_shrine_reach.png` | Hyper Reach | ระยะโจมตี +45% วิ่งเร็ว +20% | เป้าขนมหวานกับลูกธนูยาวพุ่งทะลุ มีเส้นความเร็ว |

**รวม 25 ไฟล์** (A 10 · B 12 · C 3)

## ข้อห้าม
- ห้ามตัวหนังสือ ตัวเลข โลโก้ กรอบ พื้นปุ่ม พื้นหลัง หรือขอบขาวฟุ้ง · ห้ามวาดฮีโร่ที่เล่นได้
- ห้ามกะโหลก กระดูก เลือด เขาปีศาจ มงกุฎ ปืนหรือดาบเหล็กจริง · ห้ามลายเวกเตอร์แบน
- ภาพกลุ่ม A ห้ามรายละเอียดจิ๋ว ต้องอ่านออกที่ 40 px บนพื้นม่วงเข้ม

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width` 256, `height` 256, `frameWidth` 256, `frameHeight` 256, `frameCount` 1, `columns` 1, `loop` false, `anchor` center, `background` transparent
`PROMPTS.json` = prompt จริงทุกภาพ · `QA_REPORT.json` = ตรวจ alpha ขนาด และการอ่านออกที่ 40 px

## โน้ตฝั่งโค้ด
- **A:** `syncUniqueIcon` (`src/20-game-core-hud.js`) ตอนนี้มีภาพเฉพาะ Taro → เพิ่ม map ตามฮีโร่และ Build (`uniqueInfo`) · ไม่มีภาพ = อีโมจิเดิม · โหลดเฉพาะฮีโร่ที่เล่น · Sesame ไม่อยู่ในใบนี้ ลองใช้ `ses_spell_icons` ที่มีแล้ว
- **B:** หน้ากระเป๋าหา `gear_<id>` อยู่แล้ว จึงลงทะเบียนคีย์ใน `ASSET_IMAGES` ได้เลย · เช็กคลาสโหลดให้เป็น lazy
- **C:** `delveOfferShrine` (`src/23-game-run-waves.js`) เพิ่ม `iconKey:'dv_shrine_'+s.id` · โหลดตอนเข้า Delve
- แพ็ก WebP: A และ C 128 px · B 256 px หรือเล็กกว่าถ้าดูไม่ต่าง (≤ 2× ขนาดบนจอ) · ห้าม boot

## ส่งมอบ
24 ธ.ค. 2026 (branch `asset-delivery/art118-119-120`): 25 ไฟล์ครบ · sha/ขนาดตรง · แพ็ก 128 px · ปุ่ม Unique โหลดเฉพาะฮีโร่ที่เล่น · Unique Gear/ศาลเจ้าโหลดตอน endgame และหน้า Equipment · สคริปต์ `scripts/pack-shop118-119-120.py`
