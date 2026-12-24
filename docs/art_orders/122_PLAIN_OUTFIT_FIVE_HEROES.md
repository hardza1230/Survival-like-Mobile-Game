# 122 — ชุดเรียบ Everyday อีก 5 ฮีโร่ · ใบสั่งงานอาร์ต

สถานะ: 🟢 ผูกแล้ว v8.3.206
ส่งไฟล์ที่ `assets/incoming/plain122/<hero>/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json` ที่ `assets/incoming/plain122/`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้: `122_PROMPT.txt`

## ระบบในเกม (อ้างอิง)
- ชุดเรียบ = ชุดเริ่มต้นฟรี เงาตัวแคบ ให้ปีกและสัตว์เลี้ยงเด่น · ชุดปัจจุบันของแต่ละตัว = คอสตูมฟรี
- เจ้าของเลือก 24 ธ.ค.: **เสื้อขาว + ยีนส์ฟ้าทุกตัว แต่คนละทรง** · รองเท้าและกิ๊บเป็นสีประจำตัว
- ผู้เล่นเปลี่ยนสีเสื้อ/กางเกงได้ โค้ดหาพื้นที่จากสีขาวกับสีฟ้ายีนส์

## ชุดของแต่ละตัว
| ฮีโร่ | เสื้อ (ขาว) | ล่าง (ยีนส์ฟ้า) | เท้า | ผมและกิ๊บ | มือ | สีประจำตัว | ท่ายืน | ของที่คงไว้ในชีต |
|---|---|---|---|---|---|---|---|---|
| Mint | เสื้อโปโลขาว แขนสั้น ปกเรียบ ไม่มีกระดุมสี | กระโปรงกางเกงยีนส์ทรงเอ ยาวถึงเหนือเข่า (ดูออกว่าเป็นกางเกง) | ผ้าใบขาว-เขียวมิ้นต์ + ถุงเท้าขาวยาวครึ่งแข้ง | หางม้าสีมิ้นต์เดิม แคบลง · ดอกไม้ขาวเล็ก + ใบมินต์ 1 ใบ ที่โคนหางม้า | มือเปล่า | เขียวมิ้นต์ `#35C9A5` | ยืนนิ่ง สุขุม ยิ้มบาง มือแนบข้างตัว | หอกน้ำแข็ง (ไม่มีโล่) · สีฟ้าซีดใส อ่อนกว่ายีนส์ชัดเจน |
| Cocoa | เสื้อยืดคอกลมขาว แขนสั้น | เอี๊ยมยีนส์ขาสั้นทรงหลวม สายเอี๊ยมกว้าง กระดุมครีม 2 เม็ด | บูตหุ้มข้อน้ำตาลเตี้ย + ถุงเท้าครีม | หางม้าน้ำตาลแดงเดิม แคบลง · กิ๊บหน้าหมีเล็ก 1 ชิ้น ที่โคนหางม้า ไม่มีครีม/ขนมบนหัว | ภาพ Lobby = ถุงมือเล็กพอดีมือสีน้ำตาล · ชีตในด่าน = นวมน้ำตาลขนาดเท่าต้นแบบ | น้ำตาลช็อก `#7A4526` | ยืนมั่นคง ยิ้มกว้างอบอุ่น กำมือหลวมระดับเอว | นวมสองข้าง ขนาดและตำแหน่งเท่าต้นแบบ |
| Taro | เสื้อยืดขาวทรงหลวม แขนยาวถึงศอก | กางเกงยีนส์สามส่วนทรงตรง | ผ้าใบขาว-ม่วง + ถุงเท้าขาวสั้น | ผมสั้นลาเวนเดอร์เดิม เก็บเรียบ · กิ๊บเข็มทิศทองเล็ก 1 ชิ้นข้างศีรษะ | มือเปล่า · กระเป๋า เสื้อคลุม ผ้าคลุม ตัดออก | ม่วง `#8A63D2` | ยืนสบาย ๆ เอียงหัวนิด สายตาอยากรู้ ยิ้มซน มือข้างตัว | คทาเข็มทิศที่ลอย/ถืออยู่ ตำแหน่งเดิม |
| Yuzu | เสื้อเชิ้ตขาวแขนสั้น ชายผูกปมเล็กที่เอว **คลุมหน้าท้องมิด** | กางเกงยีนส์ขาสั้นหลวม พับปลายขา ยาวเหนือเข่า | ผ้าใบขาว-เหลืองส้ม + ถุงเท้าขาวสั้น | ผมยาวหยักสีเหลืองเดิม รวบให้แคบและอยู่หลังไหล่ข้างเดียว · ใบส้ม 2 ใบ + ดอกขาวเล็ก 1 ดอกข้างศีรษะ | มือเปล่า | เหลืองส้ม `#F2A51E` | ยืนร่าเริง ยิ้มกว้างเห็นฟัน มือข้างตัว | ไม่มีอาวุธ · ลูกส้ม แมลง และตัวช่วยที่ลอยอยู่ตัดออกทั้งหมด |
| Sesame | เสื้อยืดขาวแขนยาว คอกลม | กระโปรงกางเกงยีนส์ทรงยาวถึงครึ่งแข้ง แคบ ไม่บาน | รองเท้าส้นเตี้ยดำ + ถุงเท้าครีม | ผมดำยาวตรงเดิม รวบเรียบอยู่หลังตัว · ดอกขาวเล็ก 1 ดอกข้างศีรษะ | มือเปล่า | ดำงา `#2E2A2E` + ครีมงาช้าง `#EFE3C8` | ยืนเรียบร้อย นิ่ง ยิ้มมุมปาก มือข้างตัว | ตะเกียง/ตราผนึกที่ลอยข้างตัว ตำแหน่งเดิม ชิ้นหลักชิ้นเดียว |

- เหมือนกันทุกตัว: หน้า สีตา สีผม ผิว และสัดส่วน chibi เดิม · ผมกว้างรวมไม่เกิน ~75% ของเดิม · กิ๊บอยู่ด้านข้าง · **กลางกระหม่อมเรียบโล่ง ไม่มีปอยผมชี้** (ไว้สวมหมวก)
- สี: เสื้อ `#FFFFFF` เงาเทาอมฟ้าอ่อน · ยีนส์ `#4A86C5` · **ห้ามใช้ฟ้ายีนส์ที่ส่วนอื่น** · มีเส้นขอบเข้มคั่นเสื้อกับยีนส์ทุกเฟรม · ไม่มีแสงสีสะท้อนบนผ้า
- ตัดออก: เสื้อคลุม เกราะ ผ้าคลุม ริบบิ้นยาว ชายผ้า สร้อย เส้นแสงและประกายรอบตัว

## ท่าภาพใหญ่ (card / roster / icon)
- ท่ายืนแบบเดียวกับ `assets/art/skins121/momo/card_momo__plain.webp`: เฉียงขวาเล็กน้อย ตัวตรง เท้าห่างประมาณช่วงไหล่ แขนแนบตัว · ไม่มีอาวุธ ไม่มีของลอย ไม่มีอะไรบังไหล่
- card 768×1024: ยอดผม y ≈ 40 · พื้นรองเท้า y ≈ 1005 · กลางตัว x ≈ 384 · กว้างรวมผมไม่เกิน 480px · แสดงสูง ~360px
- roster: ครึ่งตัว พื้นโปร่ง หน้าอยู่กลางภาพ · icon: อกขึ้นไป แสดง ~90px

## ไฟล์ที่ต้องการ (ชีต = เฟรม 128×128 ซ้าย→ขวา บน→ล่าง ไม่มีช่องว่าง · จำนวนเฟรมห้ามน้อยกว่านี้)
### Mint — 15 ไฟล์ · โฟลเดอร์ `assets/incoming/plain122/mint/`
| ไฟล์ | ขนาด | เฟรม | ต้นแบบ |
|---|---|---|---|
| `card_mint__plain.png` | 768×1024 | 1 | `assets/character_cards/card_mint_frostleaf.webp` |
| `roster_mint__plain.png` | 768×460 | 1 | `assets/art/hero_roster/mint.webp` |
| `skin_icon_mint_plain.png` | 256×256 | 1 | จาก card |
| `char_mint__plain.png` | 1024×128 | 8 (8×1) | `assets/char_mint_frostleaf_sheet.webp` |
| `char_mint_run__plain.png` | 512×384 | 12 (4×3) loop | `assets/char_mint_frostleaf_run_sheet.webp` |
| `char_mint_bloom_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/mint_clean.webp` |
| `char_mint_impaler_run_motion823__plain.png` | 1024×128 | 8 (8×1) loop | `assets/art/hero_motion823/mint_run.webp` |
| `char_mint_attack__plain.png` | 1024×128 | 8 (8×1) | `assets/char_mint_attack_sheet.webp` |
| `char_mint_gale__plain.png` | 1024×128 | 8 (8×1) | `assets/char_mint_gale_sheet.webp` |
| `char_mint_hurt__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero-hurt3a/char_mint_hurt.webp` |
| `char_mint_victory__plain.png` | 512×256 | 8 (4×2) | `assets/art/hero_poses83/char_mint_victory.webp` |
| `char_mint_lance_charged__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/mint_lance_throw_charged_sheet.webp` |
| `char_mint_impaler_charge__plain.png` | 1024×128 | 8 (8×1) | `assets/art/mint55/char_mint_impaler_charge.webp` |
| `char_mint_impaler_move__plain.png` | 1024×128 | 8 (8×1) loop | `assets/art/mint55/char_mint_impaler_move.webp` |
| `char_mint_impaler_release__plain.png` | 1024×128 | 8 (8×1) | `assets/art/mint55/char_mint_impaler_release.webp` |

### Cocoa — 22 ไฟล์ · โฟลเดอร์ `assets/incoming/plain122/cocoa/`
| ไฟล์ | ขนาด | เฟรม | ต้นแบบ |
|---|---|---|---|
| `card_cocoa__plain.png` | 768×1024 | 1 | `assets/character_cards/card_cocoa.webp` |
| `roster_cocoa__plain.png` | 768×460 | 1 | `assets/art/hero_roster/cocoa.webp` |
| `skin_icon_cocoa_plain.png` | 256×256 | 1 | จาก card |
| `char_cocoa__plain.png` | 1024×128 | 8 (8×1) | `assets/char_cocoa_awakened_sheet.webp` |
| `char_cocoa_run__plain.png` | 512×384 | 12 (4×3) loop | `assets/char_cocoa_run_sheet.webp` |
| `char_cocoa_titan_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/cocoa.webp` |
| `char_cocoa_titan_run_motion823__plain.png` | 1024×128 | 8 (8×1) loop | `assets/art/hero_motion823/titan_run.webp` |
| `char_cocoa_rocket_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/rocket.webp` |
| `char_cocoa_attack__plain.png` | 1024×128 | 8 (8×1) | `assets/char_cocoa_attack_sheet.webp` |
| `char_cocoa_titan_slam__plain.png` | 512×384 | 12 (4×3) | `assets/art/bp_fx/cocoa_titan_leap_slam_sheet.webp` |
| `char_cocoa_titan_hop__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_titan_light_hop_sheet.webp` |
| `char_cocoa_titan_charge__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_titan_charge_sheet.webp` |
| `char_cocoa_titan_walk__plain.png` | 512×384 | 12 (4×3) loop | `assets/art/bp_fx/cocoa_titan_charge_walk_sheet.webp` |
| `char_cocoa_titan_colossus__plain.png` | 512×512 | 16 (4×4) | `assets/art/bp_fx/cocoa_titan_colossus_sheet.webp` |
| `char_cocoa_fire_jab__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_fire_jab_sheet.webp` |
| `char_cocoa_fire_fin__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_fire_finisher_sheet.webp` |
| `char_cocoa_rocket__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_rocket_launch_sheet.webp` |
| `char_cocoa_dash_leap__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_dash_leap_sheet.webp` |
| `char_cocoa_dash_jab__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_dash_jab_sheet.webp` |
| `char_cocoa_phantom__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_phantom_rush_sheet.webp` |
| `char_cocoa_hurt__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero-hurt3a/char_cocoa_hurt.webp` |
| `char_cocoa_victory__plain.png` | 512×256 | 8 (4×2) | `assets/art/bp_fx/cocoa_victory_sheet.webp` |

### Taro — 9 ไฟล์ · โฟลเดอร์ `assets/incoming/plain122/taro/`
| ไฟล์ | ขนาด | เฟรม | ต้นแบบ |
|---|---|---|---|
| `card_taro__plain.png` | 768×1024 | 1 | `assets/character_cards/card_taro.webp` |
| `roster_taro__plain.png` | 768×460 | 1 | `assets/art/hero_roster/taro.webp` |
| `skin_icon_taro_plain.png` | 256×256 | 1 | จาก card |
| `char_taro__plain.png` | 1024×128 | 8 (8×1) | `assets/char_taro_awakened_sheet.webp` |
| `char_taro_run__plain.png` | 512×384 | 12 (4×3) loop | `assets/characters/taro_run_sheet.webp` |
| `char_taro_plasma_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/taro_clean.webp` |
| `char_taro_hurt__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero-hurt3a/char_taro_hurt.webp` |
| `char_taro_victory__plain.png` | 512×256 | 8 (4×2) | `assets/art/hero_poses83/char_taro_victory.webp` |
| `char_taro_attack__plain.png` | 512×256 | 8 (4×2) | `assets/characters/taro_attack_sheet.webp` |

### Yuzu — 9 ไฟล์ · โฟลเดอร์ `assets/incoming/plain122/yuzu/`
| ไฟล์ | ขนาด | เฟรม | ต้นแบบ |
|---|---|---|---|
| `card_yuzu__plain.png` | 768×1024 | 1 | `assets/character_cards/card_yuzu.webp` |
| `roster_yuzu__plain.png` | 768×460 | 1 | `assets/art/hero_roster/yuzu.webp` |
| `skin_icon_yuzu_plain.png` | 256×256 | 1 | จาก card |
| `char_yuzu__plain.png` | 512×256 | 8 (4×2) | `assets/characters/yuzu_sheet.webp` |
| `char_yuzu_run__plain.png` | 512×384 | 12 (4×3) loop | `assets/characters/yuzu_run_sheet.webp` |
| `char_yuzu_attack__plain.png` | 512×256 | 8 (4×2) | `assets/characters/yuzu_attack_sheet.webp` |
| `char_yuzu_combo_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/yuzu_combo.webp` |
| `char_yuzu_hurt__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero-hurt3a/char_yuzu_hurt.webp` |
| `char_yuzu_victory__plain.png` | 512×256 | 8 (4×2) | `assets/art/hero_poses83/char_yuzu_victory.webp` |

### Sesame — 9 ไฟล์ · โฟลเดอร์ `assets/incoming/plain122/sesame/`
| ไฟล์ | ขนาด | เฟรม | ต้นแบบ |
|---|---|---|---|
| `card_sesame__plain.png` | 768×1024 | 1 | `assets/character_cards/card_sesame.webp` |
| `roster_sesame__plain.png` | 768×460 | 1 | `assets/art/hero_roster/sesame.webp` |
| `skin_icon_sesame_plain.png` | 256×256 | 1 | จาก card |
| `char_sesame__plain.png` | 1024×128 | 8 (8×1) | `assets/char_sesame_awakened_sheet.webp` |
| `char_sesame_run__plain.png` | 512×384 | 12 (4×3) loop | `assets/characters/sesame_run_sheet.webp` |
| `char_sesame_meteor_motion823__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero_motion823/sesame_clean.webp` |
| `char_sesame_hurt__plain.png` | 1024×128 | 8 (8×1) | `assets/art/hero-hurt3a/char_sesame_hurt.webp` |
| `char_sesame_victory__plain.png` | 512×256 | 8 (4×2) | `assets/art/hero_poses83/char_sesame_victory.webp` |
| `char_sesame_attack__plain.png` | 512×256 | 8 (4×2) | `assets/characters/sesame_attack_sheet.webp` |

**รวม 64 ไฟล์** · ในด่านตัวสูง ~40px บนจอ → พื้นสีก้อนใหญ่ ขอบเข้ม ไม่มีลาย

**ส่งเป็นรอบ:** รอบแรก = `card_*__plain` ครบ 5 ตัว ให้เจ้าของดูแบบก่อน · จากนั้นทีละฮีโร่: Mint → Taro → Yuzu → Sesame → Cocoa (ชีตเยอะสุด ไว้ท้าย)

## กติกาชีต
- เฟรมที่ N ท่าเดียวกับเฟรมที่ N ของต้นแบบ · เท้าคลาดไม่เกิน 6px · กึ่งกลางตัวไม่เกิน 10px · มือและอาวุธอยู่ตำแหน่งเดิม
- ขนาดตัวต่อชีตเท่าต้นแบบ (บางชีตวาดเล็กกว่าโดยตั้งใจ)
- ตัดออก: กระสุน แสงวาบ เส้นหมัด ฝุ่น ออร่าแดงของ Titan เงาม่วงใน phantom นวมที่บินออกไปใน rocket วงแสงรอบตัว (เกมวาดเอง) · คงไว้: ดาวมึนและตา X ตอนล้ม
- rocket เฟรมที่ต้นแบบมือเปล่าหลังปล่อยนวม → วาดมือเปล่าเหมือนกัน
- ต้นแบบบางเฟรมมีผม/เท้าโดนตัดที่ขอบ หรือมีลายตารางหมากรุกติดมา (`char_cocoa` `char_mint`) → วาดให้ครบตัวและพื้นโปร่งสะอาด ห้ามลอกข้อเสียมา
- Cocoa ร่าง Titan (`titan_*`) ใส่เอี๊ยมชุดเดียวกัน ขยายตามร่าง
- ห้ามภาพสั่น: ชุดและผมเหมือนกันทุกเฟรม · ผมไม่แตะขอบเฟรม

## ข้อห้าม
- ห้ามตัวหนังสือ โลโก้ ลายบนเสื้อ · ห้ามวาดปีก สัตว์เลี้ยง หรือของแต่งติดมา · ห้ามเปลี่ยนหน้า สีตา สีผม สัดส่วน
- ห้ามชุดเปิดเผยร่างกาย (ตัวละครเป็นเด็ก chibi): เสื้อคลุมเอวและหน้าท้องมิด กางเกงหลวม

## MANIFEST
ต่อไฟล์: `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth`, `frameHeight`, `frameCount`, `columns`, `loop`, `anchor`, `background`, `sourceKey` · card เพิ่ม `face` [x, y, ความกว้างหน้า] และ `feetY` · `QA_REPORT.json` = เท้า/กึ่งกลาง/ขอบต่อเฟรม

## โน้ตฝั่งโค้ด
- ขยาย `scripts/pack-plain121.py` ให้รับหลายฮีโร่ → `assets/art/skins122/<hero>/` · เพิ่มใน `LAZY_MENU_ART_RE` · stage/menu-lazy ห้าม boot
- `SKINS`: ต่อฮีโร่ 2 แถว `<h>_plain` (`free:1,def:1`) + `<h>_battle` (`base:1`) · **เปิดเป็นค่าเริ่มต้นทีละตัวเมื่อไฟล์ของตัวนั้นครบ** (`skinReady` กันไว้แล้ว)
- เพิ่ม `LOBBY_FACE.<h>__plain`, `BP_FOOT`, `COS_ANCHOR`, `PLAIN_MASK` ต่อฮีโร่ · Mint: หอกสีฟ้าต้องไม่ติดหน้ากากกางเกง · Cocoa: เอี๊ยมทับเสื้อ
- ปุ่มสีเสื้อ/กางเกงใช้ `Cos.tee` ค่าเดียวทุกตัว → ถามเจ้าของว่าจะแยกต่อฮีโร่ไหมตอนผูก
- ตรวจว่าเอฟเฟกต์หมัด/ออร่า/เงาที่ตัดออกจากชีต Cocoa มีเอฟเฟกต์ในเกมแทนครบ
- ขนาดคาด ~3 MB (แอป ~181 MB · เพดาน 190)

## ส่งมอบ
ส่งครบ 24 ธ.ค. (`asset-delivery/plain122-support123`) · ผูก v8.3.206 · สคริปต์แพ็กลบแสงขาว/ลายตารางหลัง cut-in, ปรับขนาดตัวใน `char_mint_gale` และเส้นเท้าใน `char_cocoa_attack` · จุดยึดหมวก/แว่นของ 5 ตัวยังไม่ทำ
