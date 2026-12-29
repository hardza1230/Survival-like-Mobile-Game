# 135 — Equipment ชุดใหม่ 80 ชิ้น (5 แผ่น) · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.271 · รอ QA มือถือ · เขียน 28 ธ.ค. 2026
ส่งไฟล์ที่ `assets/incoming/equipment135/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` และของเดิมใน `assets/gear/` (เปิดดู `gloves/gl_iron.webp`, `boots/bo_wind.webp`, `rings/ri_gold.webp` ก่อนวาด) · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ**

## ระบบในเกม (อ้างอิง)
- ตอนนี้อาวุธมี 22 แบบ (แยกตาม Chapter) แต่ช่องอื่นมีแค่ 4–6 แบบ ผู้เล่นจึงเห็นของซ้ำบ่อย · ใบนี้เติมช่องละ 16 แบบ ให้แต่ละ Chapter มีของหน้าตาของตัวเอง
- ไอคอนแสดงในกระเป๋าและช่องสวมใส่ **42–64 px** · ตอนเปิดกล่อง **130 px** พื้นหลังม่วงเข้ม · กรอบสีความหายากเป็นของเกม ห้ามวาดกรอบมาในภาพ

## ไฟล์ที่ต้องการ — 1 แผ่น = 16 ชิ้น
**ทุกแผ่น 1024×1024 · ตาราง 4 คอลัมน์ × 4 แถว ช่องละ 256×256 เท่ากันเป๊ะ ไม่มีช่องว่างและไม่มีเส้นตาราง** · ภาพนิ่ง · เรียงซ้าย→ขวา บน→ล่าง ตามเลขในตาราง
- แต่ละชิ้นอยู่กลางช่องของตัวเอง กว้างหรือสูงราว 82% (ประมาณ 210 px) เว้นขอบอย่างน้อย 16 px · ห้ามเงา ประกาย หรือริบบิ้นล้ำไปช่องข้าง ๆ
- ถุงมือและรองเท้าวาดเป็นคู่ เฉียงแบบของเดิม · เกราะเห็นด้านหน้าเต็มตัว · สร้อยห้อยลง · แหวนวางเฉียงเห็นหัวแหวน
- ยิ่งหายากยิ่งหรู: **Common** = วัสดุเดียว รูปทรงเรียบ · **Rare** = มีโลหะหรืออัญมณี 1 จุด · **Epic** = วัสดุ 2 อย่าง มีแสงในตัว · **Legend** = ทอง มีออร่าติดตัวชิ้นงาน
- 16 ชิ้นในแผ่นเดียวกันต้องแยกออกด้วย **รูปทรงเงา** ที่ 42 px ไม่ใช่แค่เปลี่ยนสี

| ธีม | โทนสี |
|---|---|
| pantry | Chapter 1 ครัวเก็บของ · ครีม น้ำตาลไหม้ แดงสตรอว์เบอร์รี |
| drain | Chapter 2 ท่อน้ำ · เขียวน้ำทะเล ทองเหลือง สนิม |
| stove | Chapter 3 เตาพริก · แดง ส้ม ถ่านดำ |
| frost | Chapter 4 น้ำแข็ง · ฟ้า เงิน ขาว |
| hunger | Chapter 5 ความหิว · ม่วงดำ ทองเก่า |

### A — `eq135_gloves.png` · ถุงมือ 16 ชิ้น
| ช่อง | คีย์ในเกม | ชื่อ | ระดับ · ธีม | ภาพ |
|---|---|---|---|---|
| 1 | `gl_biscuit_grips` | Biscuit Grips | Common · pantry | ถุงมือปั้นจากบิสกิต ข้อมือผูกเชือกครัว |
| 2 | `gl_jam_jar_gauntlets` | Jam Jar Gauntlets | Rare · pantry | เกราะมือทำจากฝาโหลแยม มีแยมสตรอว์เบอร์รีเยิ้มตามข้อนิ้ว |
| 3 | `gl_honeycomb_fists` | Honeycomb Fists | Epic · pantry | หมัดรวงผึ้งทอง น้ำผึ้งเรืองในช่องหกเหลี่ยม |
| 4 | `gl_rubber_scrubbers` | Rubber Scrubbers | Common · drain | ถุงมือยางล้างจานสีเขียวน้ำทะเล มีฟองเกาะ |
| 5 | `gl_valve_grips` | Valve Grips | Rare · drain | ถุงมือช่างหนัง มีวาล์วทองเหลืองบนหลังมือ |
| 6 | `gl_pressure_knuckles` | Pressure Knuckles | Epic · drain | สนับมือท่อเหล็กมีเกจ ไอน้ำฟ้าพ่นออกข้อมือ |
| 7 | `gl_char_mitts` | Char Mitts | Common · stove | ถุงมือจับหม้อผ้าหนาไหม้ขอบ |
| 8 | `gl_chili_claws` | Chili Claws | Rare · stove | ถุงมือแดงปลายนิ้วเป็นพริก |
| 9 | `gl_magma_kneaders` | Magma Kneaders | Epic · stove | ถุงมือหินดำแตกลาย ข้างในเป็นคาราเมลร้อนเรือง |
| 10 | `gl_snowball_mittens` | Snowball Mittens | Common · frost | ถุงมือขนฟูขาวฟ้า มีก้อนหิมะห้อย |
| 11 | `gl_icicle_fingers` | Icicle Fingers | Rare · frost | ถุงมือเหล็กเงินเล็บเป็นแท่งน้ำแข็ง |
| 12 | `gl_glacier_hands` | Glacier Hands | Epic · frost | มือผลึกน้ำแข็งใหญ่ แกนในเรืองฟ้า |
| 13 | `gl_hollow_wraps` | Hollow Wraps | Common · hunger | ผ้าพันมือสีม่วงดำ ปลายขาดเป็นควัน |
| 14 | `gl_thorn_clutches` | Thorn Clutches | Rare · hunger | ถุงมือรากหนามม่วงพันรอบ |
| 15 | `gl_maw_gauntlets` | Maw Gauntlets | Epic · hunger | เกราะมือทองดำ กลางฝ่ามือมีปากฟันลูกกวาด |
| 16 | `lg_sugar_titan_hands` | Sugar Titan Hands | Legend | หมัดยักษ์น้ำตาลใสสีชมพูทอง มีดาวหมุนรอบข้อมือ |

### B — `eq135_armor.png` · เกราะ 16 ชิ้น
| ช่อง | คีย์ในเกม | ชื่อ | ระดับ · ธีม | ภาพ |
|---|---|---|---|---|
| 1 | `ar_flour_sack_vest` | Flour Sack Vest | Common · pantry | เสื้อกั๊กกระสอบแป้ง ปะผ้า ผูกเชือก |
| 2 | `ar_waffle_plate` | Waffle Plate | Rare · pantry | เกราะอกลายวาฟเฟิล ขอบเนยละลาย |
| 3 | `ar_caramel_cuirass` | Caramel Cuirass | Epic · pantry | เกราะคาราเมลเงาวาว มีหมุดน้ำตาลทอง |
| 4 | `ar_raincoat` | Raincoat | Common · drain | เสื้อกันฝนเหลืองมีฮู้ด หยดน้ำเกาะ |
| 5 | `ar_grate_mail` | Grate Mail | Rare · drain | เกราะตะแกรงเหล็กซ้อนผ้าเขียว |
| 6 | `ar_boiler_suit` | Boiler Suit | Epic · drain | เกราะหม้อต้มทองเหลืองกลม มีหน้าต่างน้ำสีฟ้า |
| 7 | `ar_soot_jacket` | Soot Jacket | Common · stove | แจ็กเก็ตหนังเปื้อนเขม่า กระดุมทองแดง |
| 8 | `ar_griddle_guard` | Griddle Guard | Rare · stove | เกราะแผ่นกระทะร้อน ขอบเรืองส้ม |
| 9 | `ar_ember_mantle` | Ember Mantle | Epic · stove | เสื้อคลุมถ่านแดงชายเป็นเปลวไฟ |
| 10 | `ar_puffy_parka` | Puffy Parka | Common · frost | เสื้อหนาวพองสีฟ้า ขนฟูที่คอ |
| 11 | `ar_sleet_mail` | Sleet Mail | Rare · frost | เกราะเกล็ดน้ำแข็งเงิน |
| 12 | `ar_aurora_plate` | Aurora Plate | Epic · frost | เกราะผลึกใสสะท้อนแสงเหนือเขียวม่วง |
| 13 | `ar_tattered_feast_coat` | Tattered Feast Coat | Common · hunger | เสื้อสูทงานเลี้ยงม่วงขาด ผ้าเช็ดปากผูกคอ |
| 14 | `ar_root_carapace` | Root Carapace | Rare · hunger | เปลือกรากดำแข็ง มีหนามม่วง |
| 15 | `ar_crownless_regalia` | Crownless Regalia | Epic · hunger | เกราะกษัตริย์ทองดำ ช่องมงกุฎบนอกว่างเปล่าเรืองม่วง |
| 16 | `lg_heart_seed_aegis` | Heart Seed Aegis | Legend | เกราะเมล็ดเขียวทอง กลางอกเป็นเมล็ดหัวใจเรืองแสง มีใบอ่อนที่ไหล่ |

### C — `eq135_boots.png` · รองเท้า 16 ชิ้น
| ช่อง | คีย์ในเกม | ชื่อ | ระดับ · ธีม | ภาพ |
|---|---|---|---|---|
| 1 | `bo_cookie_clogs` | Cookie Clogs | Common · pantry | รองเท้าไม้หุ้มคุกกี้ช็อกชิป |
| 2 | `bo_licorice_laces` | Licorice Laces | Rare · pantry | รองเท้าผ้าใบเชือกชะเอมแดงดำ |
| 3 | `bo_butter_skates` | Butter Skates | Epic · pantry | รองเท้าสเกตใบมีดทอง พื้นเป็นก้อนเนย |
| 4 | `bo_puddle_galoshes` | Puddle Galoshes | Common · drain | รองเท้าบูตยางเขียว น้ำกระเซ็น |
| 5 | `bo_pipe_stompers` | Pipe Stompers | Rare · drain | รองเท้าหุ้มท่อเหล็ก หัวเป็นหน้าแปลน |
| 6 | `bo_bubble_jets` | Bubble Jets | Epic · drain | รองเท้าพ่นฟองโซดาฟ้าที่ส้น |
| 7 | `bo_ash_sandals` | Ash Sandals | Common · stove | รองเท้าแตะหนัง ขอบมีถ่านคุ |
| 8 | `bo_pepper_kicks` | Pepper Kicks | Rare · stove | รองเท้าผ้าใบแดง ส้นเป็นพริกคู่ |
| 9 | `bo_furnace_greaves` | Furnace Greaves | Epic · stove | รองเท้าเหล็กเตา ช่องข้างเรืองไฟ |
| 10 | `bo_woolly_boots` | Woolly Boots | Common · frost | รองเท้าขนแกะขาว ลายเกล็ดหิมะ |
| 11 | `bo_frostbite_cleats` | Frostbite Cleats | Rare · frost | รองเท้าหนามน้ำแข็งใต้พื้น |
| 12 | `bo_blizzard_striders` | Blizzard Striders | Epic · frost | รองเท้าผลึกฟ้า มีลมหิมะหมุนรอบข้อเท้า |
| 13 | `bo_sleepwalker_slippers` | Sleepwalker Slippers | Common · hunger | รองเท้าแตะผ้าม่วง มีตาหลับบนหัว |
| 14 | `bo_bramble_walkers` | Bramble Walkers | Rare · hunger | รองเท้าหนามถัก รากโผล่ปลายเท้า |
| 15 | `bo_nightfall_heels` | Nightfall Heels | Epic · hunger | รองเท้าดำทอง พื้นเป็นหลุมมืดม่วง |
| 16 | `lg_rainbow_road_runners` | Rainbow Road Runners | Legend | รองเท้าวิ่งขาวทอง ส้นเป็นสายรุ้งเยลลี่ |

### D — `eq135_amulet.png` · สร้อย 16 ชิ้น
| ช่อง | คีย์ในเกม | ชื่อ | ระดับ · ธีม | ภาพ |
|---|---|---|---|---|
| 1 | `am_pretzel_charm` | Pretzel Charm | Common · pantry | จี้เพรตเซลเคลือบเกลือ เชือกแดง |
| 2 | `am_cherry_twins` | Cherry Twins | Rare · pantry | จี้เชอร์รีคู่เคลือบแก้ว ก้านทอง |
| 3 | `am_royal_icing_locket` | Royal Icing Locket | Epic · pantry | ล็อกเก็ตไอซิงขาวลายลูกไม้ เปิดเห็นหัวใจทอง |
| 4 | `am_bottle_cap_tag` | Bottle Cap Tag | Common · drain | จี้ฝาขวดสีเขียว โซ่เหล็ก |
| 5 | `am_pearl_drop` | Pearl Drop | Rare · drain | จี้หยดน้ำมุกฟ้าในกรงทองเหลือง |
| 6 | `am_tide_compass` | Tide Compass | Epic · drain | เข็มทิศน้ำฟ้าหมุนวน กรอบทอง |
| 7 | `am_match_bundle` | Match Bundle | Common · stove | จี้มัดไม้ขีดผูกด้ายแดง |
| 8 | `am_pepper_pendant` | Pepper Pendant | Rare · stove | จี้พริกทับทิม ปลายมีประกายไฟ |
| 9 | `am_sunforge_core` | Sunforge Core | Epic · stove | จี้ดวงอาทิตย์เตาหลอม แกนส้มเรือง |
| 10 | `am_snowflake_tag` | Snowflake Tag | Common · frost | จี้เกล็ดหิมะเงิน |
| 11 | `am_frozen_berry` | Frozen Berry | Rare · frost | จี้เบอร์รีแช่ในก้อนน้ำแข็ง |
| 12 | `am_polar_lantern` | Polar Lantern | Epic · frost | จี้โคมแสงเหนือจิ๋ว กรอบเงิน |
| 13 | `am_loose_tooth` | Loose Tooth | Common · hunger | จี้ฟันลูกกวาดม่วง ร้อยเชือกดำ |
| 14 | `am_sleeping_eye` | Sleeping Eye | Rare · hunger | จี้ตาหลับทองเก่า ขนตายาว |
| 15 | `am_eclipse_bite` | Eclipse Bite | Epic · hunger | จี้จันทร์ดำถูกกัด ขอบทองเรืองม่วง |
| 16 | `lg_first_sprout` | First Sprout | Legend | จี้ต้นอ่อนสองใบในหยดแก้วเขียวทอง รากเป็นแสง |

### E — `eq135_ring.png` · แหวน 16 ชิ้น
| ช่อง | คีย์ในเกม | ชื่อ | ระดับ · ธีม | ภาพ |
|---|---|---|---|---|
| 1 | `ri_doughnut_ring` | Doughnut Ring | Common · pantry | แหวนโดนัทเคลือบชมพู มีสปริงเคิล |
| 2 | `ri_butterscotch_band` | Butterscotch Band | Rare · pantry | แหวนคาราเมลเหลือง หัวเป็นลูกอมห่อ |
| 3 | `ri_honey_seal` | Honey Seal | Epic · pantry | แหวนตราประทับรวงผึ้งทอง |
| 4 | `ri_washer_ring` | Washer Ring | Common · drain | แหวนรองน็อตเหล็กขัดเงา |
| 5 | `ri_bubble_ring` | Bubble Ring | Rare · drain | แหวนฟองสบู่รุ้ง ฐานทองเหลือง |
| 6 | `ri_whirlpool_band` | Whirlpool Band | Epic · drain | แหวนน้ำวนฟ้าในกรอบเงิน |
| 7 | `ri_copper_coil` | Copper Coil | Common · stove | แหวนขดลวดเตาแดงร้อน |
| 8 | `ri_paprika_signet` | Paprika Signet | Rare · stove | แหวนตราพริกสีแดง |
| 9 | `ri_cinder_crown` | Cinder Crown | Epic · stove | แหวนมงกุฎเล็กมีเปลวไฟเป็นหัว |
| 10 | `ri_ice_pop_ring` | Ice Pop Ring | Common · frost | แหวนหัวไอศกรีมแท่งจิ๋ว |
| 11 | `ri_frosted_twin` | Frosted Twin | Rare · frost | แหวนเงินสองวงไขว้ มีน้ำแข็งเชื่อม |
| 12 | `ri_star_of_winter` | Star of Winter | Epic · frost | แหวนดาวผลึกหกแฉกฟ้าขาว |
| 13 | `ri_crumb_ring` | Crumb Ring | Common · hunger | แหวนเศษคุกกี้ดำร้อยรอบ |
| 14 | `ri_briar_band` | Briar Band | Rare · hunger | แหวนหนามถัก ดอกม่วงบานหนึ่งดอก |
| 15 | `ri_empty_setting` | Empty Setting | Epic · hunger | แหวนทองดำ หัวแหวนเป็นหลุมมืดหมุน |
| 16 | `lg_wishing_star_ring` | Wishing Star Ring | Legend | แหวนดาวตกทองขาว หางดาวพันรอบวง |

**รวม 5 ไฟล์ = 80 ชิ้น** · ส่งทีละแผ่นได้ ลำดับที่อยากได้: ถุงมือ → เกราะ → รองเท้า → สร้อย → แหวน

## ข้อห้าม
- ห้ามตัวหนังสือ ตัวเลข ตัวละคร มือหรือเท้าในของ · ห้ามกรอบ พื้นหลัง หรือเงาพื้น · ห้ามใช้รูปเดิมเปลี่ยนสี

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth` (256), `frameHeight` (256), `frameCount` (16), `columns` (4), `loop` (false), `anchor` (center), `background` (transparent) และ `cells` = รายชื่อคีย์ 16 ชิ้นตามลำดับช่อง
QA ต้องมี: ทุกช่องมีของ 1 ชิ้น · ไม่มีพิกเซลทึบในขอบ 8 px ของช่อง

## โน้ตฝั่งโค้ด
- สคริปต์แพ็กตัดช่องเป็นไฟล์เดี่ยว `assets/gear/<ช่อง>/<คีย์>.webp` (192 px) เพราะหน้ากระเป๋าอ่าน `gear_<คีย์>` ทีละภาพ · เพิ่มใน `GEAR` (`src/08`) พร้อม `chapter`
- ค่าพลังของแต่ละชิ้น โอกาสดรอป และการเข้าเซ็ต ตกลงแล้ว (29 ธ.ค.): พลังเท่าของเดิม ค่าติดตัวตามธีม ไม่มีเซ็ต
- โหลดแบบเดียวกับไอคอน Equipment เดิม ห้ามเพิ่มตอนบูต

## ส่งมอบ
ส่ง 29 ธ.ค. 2026 ครบ 5 แผ่น sha/bytes ตรง · แพ็กด้วย `scripts/pack-equipment135.py` → `assets/gear/eq135/` (โฟลเดอร์แยก เพื่อโหลดเฉพาะชิ้นที่มี) · ค่าติดตัวตามธีมอยู่ที่ `GEAR_THEME` ใน `src/08`
