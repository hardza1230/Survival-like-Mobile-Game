# 128 — ภาพยืนของ Outfit 12 ชุด · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.245 (12/12 · รอ QA มือถือ) · เขียน 27 ธ.ค. 2026 · โค้ดเตรียมจุดยึดในด่านไว้แล้ว v8.3.238 (ช่องหมวก/แว่น/แก้มเปิดเองเมื่อมีคีย์ `stand_*`)
ส่งไฟล์ที่ `assets/incoming/stand128/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 alpha จริง · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้: `128_PROMPT.txt`

## ระบบในเกม (อ้างอิง)
- เจ้าของ 27 ธ.ค.: ชุด Everyday ยืนตรง แต่ Outfit อื่นเป็นท่าต่อสู้ มีอาวุธและเวทติดมา สลับชุดแล้วดูเป็นคนละตัว → วาดภาพยืนให้ทุก Outfit ท่าเดียวกับ Everyday
- ใช้ใน Lobby และหุ่นลองชุดของ Wardrobe (สูงบนจอ ~360px) · ผู้เล่นใส่หมวก แว่น แก้ม ปีก และสัตว์เลี้ยงทับได้
- ภาพท่าต่อสู้เดิมยังใช้ในหน้ารายละเอียดฮีโร่และตอนปลดล็อก ไม่ต้องแก้

## ไฟล์ที่ต้องการ (ทุกไฟล์ 768×1024 · 1 เฟรม · พื้นโปร่ง)
| ไฟล์ | ท่าและหัวจาก (ทับกันพอดี) | ชุดจาก | ของบนหัว |
|---|---|---|---|
| `stand_momo.png` | `assets/art/skins121/momo/card_momo__plain.webp` | `assets/character_cards/card_momo.webp` | กิ๊บสตรอว์เบอร์รีด้านข้าง · กลางหัวโล่ง |
| `stand_mint.png` | `assets/art/skins122/mint/card_mint__plain.webp` | `assets/character_cards/card_mint_frostleaf.webp` | ดอกไม้และใบด้านข้าง · กลางหัวโล่ง |
| `stand_cocoa.png` | `assets/art/skins122/cocoa/card_cocoa__plain.webp` | `assets/character_cards/card_cocoa.webp` | กิ๊บหมีด้านข้าง · **ตัดครีมบนหัวออก** |
| `stand_taro.png` | `assets/art/skins122/taro/card_taro__plain.webp` | `assets/character_cards/card_taro.webp` | กิ๊บเข็มทิศด้านข้าง · กลางหัวโล่ง |
| `stand_yuzu.png` | `assets/art/skins122/yuzu/card_yuzu__plain.webp` | `assets/character_cards/card_yuzu.webp` | ใบและดอกด้านข้าง · กลางหัวโล่ง |
| `stand_sesame.png` | `assets/art/skins122/sesame/card_sesame__plain.webp` | `assets/character_cards/card_sesame.webp` | ดอกไม้ด้านข้าง · กลางหัวโล่ง |
| `stand_momo__sakura.png` | เหมือน `stand_momo` | `assets/art/skins69/momo/card_momo__sakura.webp` | ดอกซากุระด้านข้าง · กลางหัวโล่ง |
| `stand_mint__snow.png` | เหมือน `stand_mint` | `assets/art/skins69/mint/card_mint__snow.webp` | มงกุฎหิมะ คงไว้ |
| `stand_cocoa__chef.png` | เหมือน `stand_cocoa` | `assets/art/skins69/cocoa/card_cocoa__chef.webp` | หมวกเชฟ คงไว้ |
| `stand_taro__star.png` | เหมือน `stand_taro` | `assets/art/skins69/taro/card_taro__star.webp` | หมวกดาว คงไว้ |
| `stand_yuzu__summer.png` | เหมือน `stand_yuzu` | `assets/art/skins69/yuzu/card_yuzu__summer.webp` | หมวกฟางและแว่นคาดหัว คงไว้ |
| `stand_sesame__moon.png` | เหมือน `stand_sesame` | `assets/art/skins69/sesame/card_sesame__moon.webp` | ฮู้ดกระต่าย คงไว้ |

**รวม 12 ไฟล์** · ส่งรอบแรก 2 ภาพ (`stand_momo`, `stand_cocoa__chef`) ให้เจ้าของดูก่อน แล้วค่อยทำอีก 10

## กติกาภาพ
- หน้า ดวงตา และแนวผมหน้า ทับภาพ Everyday ของฮีโร่ตัวเดียวกัน คลาดไม่เกิน 8px · พื้นรองเท้า y ≈ 1005 · กลางตัวตรงกับภาพ Everyday
- ทรงผมและความหนาผมเท่าภาพ Everyday · เฉพาะกิ๊บเปลี่ยนตามชุด
- แขนแนบตัวเหมือน Everyday · ถุงมือ/นวมเป็นส่วนของชุด วาดได้แต่ขนาดเล็กพอดีมือ
- ชายผ้า ผ้าคลุม กระโปรง ห้อยลงตามปกติ ไม่ปลิว · กว้างรวมไม่เกิน 560px เพื่อให้เห็นปีก

## ข้อห้าม
- ห้ามอาวุธ โล่ ไม้เท้า ของลอย เส้นแสง ประกาย หยดช็อกโกแลต เงาพื้น
- ห้ามแว่น หมวก ปีก หรือสัตว์เลี้ยงเพิ่มจากตาราง · ห้ามเปลี่ยนหน้า สีตา สีผม สัดส่วน
- ตัวละครเป็นเด็ก chibi: ชุดมิดชิด คลุมเอวและหน้าท้อง ใส่กางเกงซับใต้กระโปรง

## MANIFEST
ต่อไฟล์: `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth`, `frameHeight`, `frameCount` (1), `columns` (1), `loop` (false), `anchor` (`bottom`), `background` (`transparent`), `face` [x, y, ความกว้างหน้า], `feetY` · `QA_REPORT.json` = ระยะคลาดของหน้าจากภาพ Everyday + ตรวจ alpha

## โน้ตฝั่งโค้ด
- แพ็กเป็น `assets/art/stand128/<key>.webp` (q80) · เพิ่มใน `LAZY_MENU_ART_RE` ห้าม boot · คาดรวม 1–2 MB
- `ASSET_IMAGES.stand_<hero>[__<tag>]` → `Cos.outfitArt` / `Cos.wearOk` (src/08) เปิดช่องของชุดนั้นเอง ทั้งในด่านและเมนู
- เปลี่ยนภาพใน Lobby (`skinKey('card_'+c)`) และ `wardHero` เป็น `stand_*` · ไม่มีภาพ = ใช้ `card_*` เดิม · หน้ารายละเอียดฮีโร่และฉากปลดล็อกใช้ `card_*` ต่อ
- `plainLobby` ต้องรับ `stand_*` และกรองด้วย `Cos.wearOk` · ใช้ `COS_WEAR_CARD` เดิม · เพิ่ม `LOBBY_FACE` ถ้าจำเป็น
- จุดยึดในด่านพร้อมแล้ว: `COS_ANCHOR_OUT` 116 ชีต


### ผูกแล้ว v8.3.245
- `scripts/pack-art128-129.py` → `assets/art/stand128/` 0.74 MB · menu-lazy · `Cos.standKey` / `lobbyKey` ใช้ใน Lobby และหุ่น Wardrobe · ยังไม่โหลดเสร็จใช้ `card_*`
- `stand_momo__sakura` มีมงกุฎดอกไม้บนหัว จึงปิดช่องหมวกของชุดนี้ (`no:['hat']`)
