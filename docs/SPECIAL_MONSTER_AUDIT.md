# ตรวจมอนพิเศษทุกตัว: มีแผ่นท่า (sprite sheet) ครบไหม · 15 ธ.ค. 2026 · เกม v8.3.162

ตรวจจากโค้ดจริง (`src/04` ASSET_FX/ASSET_SHEETS · จุดเกิดใน `src/21`, `src/23`, `src/24`, `src/28`, `src/29`) ไม่ได้ดูจากเอกสารเก่า
"ครบ" = มีท่าเดิน/ลอยแบบขยับได้ + ท่าตาย (ตัวที่ตีผู้เล่นตรง ๆ ควรมีท่าตีด้วย)

## สรุป
- 🔴 **ไม่มีภาพของตัวเองเลย (ยืมมอนด่านแล้วย้อมสี):** Fog Wraith · Golden Thief · Shadow Twin → **ใบ 114**
- 🟠 **มีภาพเดิน/ลอยแล้ว แต่ไม่มีท่าตาย (ตายแล้วหายวับ):** นักล่า Hunt 7 สี · Soul Keeper · ลูกน้อง Herald 3 · Mirror Shade · Sapper → **ใบ 113 (เขียนใหม่)**
- 🔧 **อาร์ตครบแล้ว แต่โค้ดยังไม่ใช้ (แก้โค้ดได้เลย ไม่ต้องรออาร์ต):** Abyss Brute (ชีต 16 เฟรมมีท่ายืน/ง้าง/ทุบ/โดนตี/ตาย แต่โค้ดเล่นแค่เดิน 4 เฟรม) · บทสอน Hunt (ยังใช้ภาพนิ่ง Sugar Stalker แทนชีตนักล่า)
- ✅ ที่เหลือครบ

## ตารางทุกตัว
| มอน | อยู่ที่ไหน | ภาพตอนนี้ | เดิน | ตี | ตาย | ผล |
|---|---|---|---|---|---|---|
| **Fog Wraith** | Clear the Fog | มอนด่านย้อมขาวฟ้า | ✗ | ✗ | ✗ | 🔴 ใบ 114 |
| **Golden Thief** | อีเวนต์โจรทอง | Elite ด่านย้อมทอง | ✗ | – (วิ่งหนี) | ✗ | 🔴 ใบ 114 (+ท่าหนีหาย) |
| **Shadow Twin** | ลูกเล่นบอส "เงา" | Elite ด่านย้อมม่วง + ออร่าใบ 95 | ✗ | ✗ | ✗ | 🔴 ใบ 114 |
| นักล่า Hunt 7 สี + Captain | Hunt | `sb_hunter_*` 16 เฟรม (ใบ 112) | ✓ 8 | ✓ ง้าง 4 + ตี 4 | ✗ | 🟠 ใบ 113 |
| Soul Keeper | ภารกิจรอง Soul | `sb_soul` 16 เฟรม | ✓ | ✓ | ✗ | 🟠 ใบ 113 |
| ลูกน้อง Herald (Healer/Booster/Possessor) | Herald | `hh87_*` 8 เฟรมวน | ✓ | – (บัฟ/ฮีล) | ✗ | 🟠 ใบ 113 |
| Mirror Shade | Mirror Path | `mp85_shade` 6 เฟรมวน | ✓ | ✗ | ✗ | 🟠 ใบ 113 |
| Sapper | Siege | `hs85_sapper` 8 เฟรมวน | ✓ | – (วิ่งชนหม้อ) | ✗ | 🟠 ใบ 113 |
| Abyss Brute | Hunger Crack | `hc94_abyss_brute` 16 เฟรม | ✓ (ใช้ 4) | มีในชีต ไม่ได้ใช้ | มีในชีต ไม่ได้ใช้ | 🔧 แก้โค้ด |
| Sugar Stalker (บทสอน) | บทสอน Hunt | ภาพนิ่ง 1 เฟรม | ✗ | ✗ | ✗ | 🔧 ใช้ชีตนักล่าแทน |
| Herald | Herald | `hh_herald` 6 + ตี 6 + ตาย 8 | ✓ | ✓ | ✓ | ✅ |
| Hand Lord · Breachlord | Hunger’s Mouth | 6 + ตี 6 + ตาย 8 | ✓ | ✓ | ✓ | ✅ |
| Breach Mite/Maw/Clawhand/Watcher (+Breach Elite ใช้ร่วม) | Hunger’s Mouth | `brm_*` เดิน 6 + ตาย 6 | ✓ | – | ✓ | ✅ |
| Grandma’s Golem | Pot/Golem | `gg_golem` 6 + ตี 6 + ตาย 8 | ✓ | ✓ | ✓ | ✅ |
| Warlord | Siege | `hs_warlord` 6 + ตี 6 + ตาย 8 | ✓ | ✓ | ✓ | ✅ |
| Crown Root (หัว) | Lure the Crown Root | 12 วน + โดนตี 6 + แตก 12 | ✓ | ✓ (รากพุ่ง) | ✓ | ✅ |
| Moth · Bee | Defend Nectar · Shake Trees | 8 เฟรมวน (ตัวเล็ก 44–56 px) | ✓ | – | ใช้ประกายกลาง | ✅ ไม่ต้องมี (เล็กเกินเห็น) |
| Mimic Chest · Feast Target · Jelly | อีเวนต์/บอส | ชีต idle/เดิน/โดนตี/ตาย | ✓ | ✓ | ✓ | ✅ |
| บอส Hunger Rift 4 สี | Hunger Rift | `boss_hr_*` | ✓ | ✓ | ✓ | ✅ |
| Elite ประจำด่าน C1–C3 | ทุกด่าน | ชีตของด่าน (C2-2/C2-3/C2-5 ใช้ตัวโล่ของด่าน · C3 `c3_elite_animated`) | ✓ | ✓ | ✓ | ✅ |
| Gauntlet · Rare · Duel · Breach Elite | Delve/อีเวนต์ | Elite ด่าน + ย้อมสี | ✓ | ✓ | ✓ | ✅ ตั้งใจใช้ Elite ด่าน (สีบอกชนิด) |
| Miniboss / Boss ทุกด่าน + Pinnacle | Story | `boss_ink816_*` 18 เฟรม | ✓ | ✓ | ✓ | ✅ |
| มอนปกติทุกด่าน C1–C3 | Story | ชีตเดินต่อด่าน | ✓ | – | ✓ | ✅ |

## เลิกใช้แล้ว (ไม่ต้องทำ)
- Fog Shade `e96_shade_walk` — หมอกแบบเก่าเลิกใช้ตั้งแต่ Clear the Fog เป็นแบบสภาพอากาศ (v8.3.93) · ECRS v8.3.94 ถอดออกจากแอปแล้ว
- ท่าเดิน Sugar Stalker / Stalker Captain ตามใบ 113 เดิม — Hunt ใช้นักล่าใบ 112 แล้ว · ท่าตี/ตาย Captain ใบ 77 ก็ไม่ได้ใช้แล้วด้วยเหตุผลเดียวกัน
