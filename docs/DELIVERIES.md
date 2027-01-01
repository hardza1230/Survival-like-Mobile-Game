<!-- scripts/bump-version.mjs keeps the newest two release notes in this file (Latest + Previous); older ones move to docs/CLAUDE_HISTORY.md -->

# Latest delivery: v8.3.297 — Real Art for Bosses, Elites and Dreams
Art orders 147–155 packed by `scripts/pack-orders147-155.py` (3.2 MB, stage/menu lazy, old look kept as fallback): boss gimmick props (`GMK_ART`, `gmkSpr`), Support and Duo moves (`SUP_ART148`, `supTrickArt`), Story touch objects and C2-2 water (`SMAP_TRICK_ART`), thorn wall pieces, 16 card icons, Sugar Chest, Golden Mochi, The Ravenous One, Root Hollow special rooms, Dream Gate planks and edges (`dreamPlankArt`, `dreamEdgeDraw`), 9 stage Elites (`ELITE154`, `eliteArtSize`; picture 130 world px, hit circle unchanged), stage/chapter/difficulty emblems, melted hero on the defeat page (`defeatHero`). Also 9 bot-finding fixes: card slots after Merge, Boss Rush flag leaking into Story, game day never steps back (`gameDate`), Mochi town offline sales count + save repair (`townFix`) + seed tray above plots, Hunger Rift returns to its own page, 5 texts, Hunt the Threat pays 3/6/10/14 currency by tier. Tests: `tests/orders147-155-art.test.cjs`, icons ignored in the `cocoa-builds` baseline.

# Previous delivery: v8.3.296 — New Art Everywhere

- **อาร์ตใบ 139, 140, 141, 144, 145 (เจ้าของ 1 ม.ค.):** แพ็ก 13 ไฟล์รวม ~0.73 MB (`scripts/pack-orders139-145.py`) · โหลดตอนเปิดหน้า ไม่แตะตอนบูต · ไม่มีภาพ = ของเดิม
- **การ์ด 124 ใบ:** ภาพวาดจริงทุกใบ ทับคีย์ `mcards` (ช่อง 112 → 128)
- **สวนโมจิ:** บ้าน ผัก ดิน + พื้นหญ้า `town_ground` และเคาน์เตอร์ `town_shop`
- **ไอคอน:** Settings 10 แถว · พลัง Wardrobe 12 · Dream Filling 5 (`icoImg`/`icoText`) · ป้าย Elite 8 (`eliteAffixTag` โหลดพร้อมด่าน)
- **🍭 Lollipop:** ไอคอนแทนอีโมจิที่ยอดเงินและปุ่มจ่าย · ภาพในร้าน 🍭 ผูกแล้ว แต่ร้านยังปิด
- ใบ 142–143 อาร์ตครบ รอระบบเมืองรอบ 2–3
