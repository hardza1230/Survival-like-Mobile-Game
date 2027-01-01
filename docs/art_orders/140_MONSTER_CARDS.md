# 140 — การ์ดมอนสเตอร์ 124 ใบ · ใบสั่งงานอาร์ต

สถานะ: ✅ ผูกแล้ว v8.3.296 · เขียน 31 ธ.ค. 2026 · แก้ v8.3.293 (มอนทุกตัวมีการ์ด: 30 → 124 ภาพ) · โค้ดพร้อมแล้ว ตอนนี้ใช้ภาพมอนและบอสที่มีอยู่แทน
ส่งไฟล์ที่ `assets/incoming/cards140/` พร้อม `MANIFEST.json`, `PROMPTS.json`, `QA_REPORT.json`
สไตล์ตาม `00_STYLE_GUIDE.md` · PNG32 · **ห้ามมีตัวหนังสือในภาพ** · prompt พร้อมใช้ครบ 124 ภาพ: `140_PROMPT.txt`

## ระบบในเกม (อ้างอิง)
ผู้เล่นได้การ์ดจากมอน มินิบอส หรือบอสที่ล้ม แล้วเอาไปใส่ช่องบนอุปกรณ์ที่หน้า Upgrade → Cards · การ์ดหายากมาก (มอน 1 ใน 6,000 · มินิบอสและบอส 1%) ภาพจึงต้องดูเป็นของสะสม
โค้ดวาดกรอบการ์ด ชื่อ และจำนวนเอง ภาพที่สั่งคือ **ภาพวาดด้านในการ์ดเท่านั้น** · ใบที่ยังไม่มีโค้ดจะทำเป็นเงามืดเอง

## ไฟล์ที่ต้องการ
ไฟล์ละ 1 ด่าน รวม 15 ไฟล์ · ทุกไฟล์ **2048×1536 = 4×3 ช่อง × 512** · ภาพนิ่ง 1 ภาพต่อช่อง · ช่องที่เหลือเว้นว่างโปร่งใส · ส่งทีละ Chapter ได้

| ไฟล์ | ด่าน | จำนวนภาพ | ลำดับช่อง (ซ้าย→ขวา บน→ล่าง ห้ามสลับ) |
|---|---|---|---|
| `mc_s00.png` | C1-1 | 10 | 1 Sour Worker Ant · 2 Scout Ant · 3 Armored Soldier Ant · 4 Acid Spitter Ant · 5 Acid Bomber Ant · 6 Acid Poison Ant · 7 Dasher Ant · 8 Siege Ant · 9 Ruby-Fang Guard (มินิบอส) · 10 Ant Empress (บอส) |
| `mc_s01.png` | C1-2 | 8 | 1 Rotten Foam Spawn · 2 Backflow Fiend · 3 Sewage Spitter Bubble · 4 Ferment Pressure Sac · 5 Armored Grate Crab · 6 Loose Pipe Bubble · 7 Valve Maw (มินิบอส) · 8 Clogmaw (บอส) |
| `mc_s02.png` | C1-3 | 7 | 1 Boiling Mochi Ember · 2 Dashing Chili · 3 Air-Gun Chili Grinder · 4 Chili Pressure Pot · 5 Charcoal Furnace Golem · 6 Boiling Pan (มินิบอส) · 7 Mr. Griddle (บอส) |
| `mc_s03.png` | C1-4 | 7 | 1 Frozen Sugar Spirit · 2 Dashing Ice Shard · 3 Cold Syrup Turret · 4 Frost Pressure Bubble · 5 Frozen Gate Warden · 6 Giant Ice Block (มินิบอส) · 7 Ice Cream Golem (บอส) |
| `mc_s04.png` | C1-5 | 7 | 1 Void Shard · 2 Crown-Ripper Fiend · 3 Banquet Eye · 4 Bomb-Mouth Truffle · 5 Crown Oven Guard · 6 Banquet Executioner (มินิบอส) · 7 Hunger’s Mouth (บอส) |
| `mc_s05.png` | C2-1 | 8 | 1 Ferment Sprout · 2 Vine Hunter · 3 Spore Lantern · 4 Rotten Fruit Pod · 5 Root-Back Beetle · 6 Thorn Oracle · 7 Sporewarden Mantis (มินิบอส) · 8 Rootmother’s Bud (บอส) |
| `mc_s06.png` | C2-2 | 9 | 1 Mycelium Drifter · 2 Cap Hopper · 3 Puffcap Sniper · 4 Mold Sac · 5 Mycelium Bulwark · 6 Threadweaver Oracle · 7 Sporeling · 8 Fungal Juggernaut (มินิบอส) · 9 Mycelium Behemoth (บอส) |
| `mc_s07.png` | C2-3 | 9 | 1 Hive Husk Drone · 2 Needle Wasp · 3 Stinger Marksman · 4 Boiling Honey Sac · 5 Comb Knight · 6 Dirge Moth · 7 Hungry Grub · 8 Royal Stinger (มินิบอส) · 9 Hornet Queen (บอส) |
| `mc_s08.png` | C2-4 | 10 | 1 Thornbud Stalker · 2 Summer Sunscarab · 3 Autumn Leafblade · 4 Frozen Bellwraith · 5 Thunder Husk · 6 Equinox Gardener · 7 Four-Faced Wisp · 8 Bloom Sprout · 9 Season Keeper (มินิบอส) · 10 Chronobloom (บอส) |
| `mc_s09.png` | C2-5 | 9 | 1 Crown Rootling · 2 Thorn Charger · 3 Bramble Assassin · 4 Sap Oracle · 5 Memory Seed Bomb · 6 Bark Bulwark · 7 Root Choir Leech · 8 Ancient Root Knight (มินิบอส) · 9 True Rootmother (บอส) |
| `mc_s10.png` | C3-1 | 8 | 1 Straw Reaperling · 2 Cinder Locust · 3 Husk Crow · 4 Bursting Grain Sack · 5 Plough Boar · 6 Haystack Hulk · 7 Scarecrow Reaper (มินิบอส) · 8 Harvest Colossus (บอส) |
| `mc_s11.png` | C3-2 | 8 | 1 Core Gnawer · 2 Peel Serpent · 3 Cherry Slinger · 4 Rotting Fig · 5 Stump Gnasher · 6 Harvest Husk · 7 Husk Gardener (มินิบอส) · 8 Hollow Bloom (บอส) |
| `mc_s12.png` | C3-3 | 8 | 1 Shardling · 2 Razor Dragonfly · 3 Lens Bloom · 4 Smoke Cloche · 5 Framework Crab · 6 Chandelier Walker · 7 Prism Sentinel (มินิบอส) · 8 Glass Gardener (บอส) |
| `mc_s13.png` | C3-4 | 8 | 1 Lock Imp · 2 Key Hound · 3 Drawer Archer · 4 Sealed Jar · 5 Strongbox Guard · 6 Bronze Owl Sentinel · 7 Vault Keeper (มินิบอส) · 8 Seedwarden (บอส) |
| `mc_s14.png` | C3-5 | 8 | 1 Hollow Acolyte · 2 Thorn Panther · 3 Watching Bloom · 4 Cursed Seed · 5 Root Paladin · 6 Hand of the Throne · 7 Crown Thorn Knight (มินิบอส) · 8 First Planter (บอส) |

**รวม 15 ไฟล์ (124 ภาพ: มอน 94 · มินิบอส 15 · บอส 15)** · แสดงจริง 50–70 px ในหน้าการ์ด และ 22 px ในช่องอุปกรณ์

ทุกช่อง: ภาพวาดเต็มช่องสี่เหลี่ยม ฉากหลังเบลอของด่านนั้น ตัวละครกินพื้นที่ราว 75% อยู่กลางช่อง ท่าประจำตัวที่เห็นนิสัยชัด (วิ่ง พุ่ง ยิง ตั้งโล่ ระเบิด) · ไม่มีช่องไฟและไม่มีเส้นแบ่ง

## ต้นแบบ (ต้องหน้าตาตรงกับในเกม)
ภาพต้นแบบแยกด่าน มีเลขช่องและชื่อ: `140_refs/ref140_cXY.png` (15 ไฟล์ แนบไปกับ prompt ทุกครั้ง) · ภาพรวม 124 ตัวเรียงลำดับเดียวกับตาราง ต่อเนื่องทุกด่าน: `assets/art/cards140/mcards.webp` (12×11 ช่อง × 112) · ไฟล์ต้นทางเต็มความละเอียดหาได้จากคีย์ใน ประวัติ git ของ `scripts/pack-monster-cards.py` (ลบแล้ว v8.3.296)
Loose Pipe Bubble (C1-2 ช่อง 6), Siege Ant (C1-1 ช่อง 8) และ Dasher Ant (C1-1 ช่อง 7 · เตี้ยล่ำกว่า Scout พุ่งหัว) ยังไม่มีภาพของตัวเอง ให้วาดใหม่: ฟองสไลม์มีท่อหลวมเสียบอยู่ · มดเกราะหนักแบกเครื่องกระทุ้งประตู

## ข้อห้าม
- ห้ามตัวหนังสือ ตัวเลข กรอบการ์ด ดาว ตราเกรด หรือขอบมน (โค้ดวาดเอง)
- ห้ามบอสใส่มงกุฎของ First Tree (ตาม `docs/STORY_CANON.md`)
- ห้ามฉากหลังแย่งตัวละคร: ตรวจที่ 56 px ต้องรู้ว่าเป็นตัวไหน และที่ 22 px สีหลักต้องต่างกัน ใส่ภาพตรวจทั้งสองขนาดใน QA
- ภาพบอสต้องดูหรูที่สุด (แสงขอบทอง มุมกล้องต่ำ) มินิบอสรองลงมา (แสงขอบม่วงอ่อน)

## MANIFEST
ทุกแถวมี `key`, `file`, `bytes`, `sha256`, `width`, `height`, `frameWidth` 512, `frameHeight` 512, `frameCount` = จำนวนภาพในตาราง, `columns` 4, `loop` = false, `anchor` = center, `background` = opaque, `cells` = ชื่อช่องตามลำดับ

## โน้ตฝั่งโค้ด
- แพ็กทุกแผ่นรวมเป็นคีย์เดิม `mcards` (12 คอลัมน์ · ช่อง 112–144 px · ลำดับ = `MCARDS` = `mcardFrame`) เขียนทับ `assets/art/cards140/mcards.webp`
- จุดที่แสดง: `cardFace` ใน `src/29-game-monster-cards.js` · โหลดเมื่อเปิดหน้าการ์ด (`loadCardArt`) ห้าม boot · ไม่มีภาพ = ใช้อีโมจิ ⚔️ 🛡️

## ส่งมอบ
- ส่งครบ 1 ม.ค. · bytes/sha256 ตรงทุกไฟล์ · แพ็กด้วย `scripts/pack-orders139-145.py`
