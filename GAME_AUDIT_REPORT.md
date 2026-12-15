# GAME AUDIT REPORT — Mochi Mayhem v8.3.125

ตรวจเมื่อ 8 ธ.ค. 2026 · ตรวจแบบอ่านอย่างเดียว ไม่ได้แก้โค้ด · อ้างอิงที่ `src/NN-*.js` (`game.js` สร้างจาก src)
ผู้ตรวจรับบท Senior Game Engineer + QA Lead · แต่ละข้อมีไฟล์และบรรทัดกำกับ · ตัวเลขที่ขึ้นต้นด้วย "วัดแล้ว" มาจาก headless probe รอบ audit ก่อนหน้า (ใช้หาบั๊กเท่านั้น ไม่ใช่จูนบาลานซ์)

**สรุปสั้น:** มี 4 จุดที่เสี่ยงทำให้ผู้เล่นเสียของหรือแอปพัง
1. เพลงที่ถอดรหัสแล้วค้างในหน่วยความจำ
2. เซฟเสียแล้วถูกรีเซ็ตเงียบ ๆ
3. ไม่มีพักเกมอัตโนมัติตอนสลับแอป
4. ค่าค้างของศัตรูที่นำกลับมาใช้จาก pool

---

## 1. Critical Bugs & Lifecycle

### 1.1 เพลงที่ถอดรหัสแล้วสะสมในหน่วยความจำตลอด session
- **Severity:** High
- **Location:** `src/22-game-menu-heroes-expedition-forge.js` (Line 1805) · `src/02-audio.js` (Line 207–212)
- **Issue:**
  - `evictOtherBgm` ลบออกจาก cache เฉพาะคีย์ที่ตรงกับ `/^bgm_(?:[smb]\d|stage|boss|ch\d)/`
  - คีย์ที่ไม่ตรง จึงไม่เคยถูกลบ:
    - เพลงบอสคุณภาพเต็มกลุ่ม `KEEP_HQ` คือ `bgm_c11_boss`, `bgm_c2_boss`, `bgm_c3_boss` (และ `bgm_c11_stage`)
    - `bgm_endgame`, `bgm_ex_*`, `bgm_menu_*`, `bgm_a04_bgm_story_*`, `bgm_a04_bgm_title`, `bgm_a04_bgm_bazaar`
  - คอมเมนต์ในโค้ดเองระบุว่าเพลงที่ถอดรหัสแล้วใช้ RAM ประมาณ 20 MB ต่อเพลง
  - ถ้าเล่นหลายด่านและหลายหน้าเมนูต่อเนื่อง จะสะสมได้ 10–15 เพลง (≈200–300 MB)
  - บนเครื่อง RAM 3–4 GB ความเสี่ยงคือ WebView ถูกฆ่าหรือ `webglcontextlost` (`src/30-bootstrap.js` Line 69 รีโหลดหน้า) ผู้เล่นจะเห็นเป็นแอปเด้งหลังเล่นนาน
- **Fix Proposal:**
  - เปลี่ยนจาก blacklist เป็น whitelist คือเก็บไว้เฉพาะ `cur` + เพลงด่านปัจจุบัน + mini/boss ของด่านนั้น + `bgm_main` แล้วลบคีย์ `bgm_*` อื่นทั้งหมด
  - เรียก `evictOtherBgm` ตอนกลับ hub และตอนคอมิกจบด้วย ไม่ใช่เฉพาะตอนเข้าด่าน

### 1.2 เซฟเสียแล้วถูกรีเซ็ตเงียบ ๆ และเซฟไม่สำเร็จก็ไม่มีใครรู้
- **Severity:** High
- **Location:** `src/09-save-stats-cloud-gm.js` (Line 4 · Line 72 · Line 97)
- **Issue:**
  - `Save.load()` ครอบ `JSON.parse(localStorage.getItem('mochi_save'))` ด้วย `catch(e){}`
    - ถ้าสตริงเสีย (เขียนไม่ครบตอนแบตหมด หรือ quota เต็ม) `this.data` จะคงค่าเริ่มต้น
    - เซฟครั้งถัดไป (`save()` Line 72) จะเขียนข้อมูลว่างทับของเดิมทันที
    - ไม่มีคีย์สำรอง (backup) ไว้เลย
  - `isFreshSave()` (Line 97) จะมองว่าเป็นเซฟใหม่ แล้ว adopt cloud ได้ถ้าผู้เล่นล็อกอินไว้
    - ผู้เล่นที่ไม่ได้ล็อกอินจะเสียความคืบหน้าทั้งหมด
  - `localStorage.setItem` ใน `save()` ก็ถูกกลืนด้วย `catch(e){}`
    - ถ้าพื้นที่เต็ม จะไม่มีการเตือน และความคืบหน้าหลังจากนั้นหายทั้งหมด
- **Fix Proposal:**
  - เขียนลง `mochi_save_bak` ก่อนทับ `mochi_save` ทุกครั้ง (rotate 1 ชุด)
  - ตอน load: ถ้า parse ไม่ได้ ให้ลองอ่าน backup ก่อน ถ้ายังไม่ได้ให้เก็บสตริงเสียไว้ที่ `mochi_save_corrupt` และห้ามเขียนทับจนกว่าจะ adopt cloud หรือผู้เล่นยืนยัน
  - ถ้า setItem ล้มเหลว ให้แสดง toast และส่ง Tele event

### 1.3 Cloud sync ถือว่า "rev เท่ากัน = ข้อมูลเหมือนกัน"
- **Severity:** Medium
- **Location:** `src/09-save-stats-cloud-gm.js` (Line 85–91)
- **Issue:**
  - `if(lr===rr)act='same'` เทียบแค่ตัวนับ `rev`
  - ถ้า 2 เครื่องเล่นแยกกันจนถึง rev เดียวกัน (เช่น 120 ทั้งคู่) ระบบจะ `setBase(rr)` โดยไม่เตือน
  - จากนั้นเครื่องไหน push ก่อนจะทับอีกเครื่องเงียบ ๆ
- **Fix Proposal:** เพิ่ม `savedAt` + `lastDev` (หรือ hash ของข้อมูล) ในการเทียบ ถ้า rev เท่ากันแต่ `lastDev` ต่างกัน ให้เข้าเส้นทาง `ask`

### 1.4 ศัตรูที่นำกลับมาใช้จาก pool พกสถานะภารกิจจากชีวิตก่อน
- **Severity:** High
- **Location:**
  - spawn: `src/27-game-hero-skills.js` (Line 151, 172–174)
  - kill: `src/28-game-combat-enemies.js` (Line 36 ล้าง `_wispRaider`/`_fleeing` · `killEnemy` Line 30)
  - ลูป AI: `src/29-game-bosses-vfx-update.js` (Line 1353–1361)
- **Issue:**
  - `spawnEnemy` ใช้ `getFirstDead()` แล้ว reset เฉพาะบางฟิลด์ (`frozen`, `knock`, `_timeStop`, `dashState`, `shooter`…)
  - ฟิลด์ที่ไม่ถูก reset ทั้งตอนเกิดและตอนตาย: `_goTo`, `_decoyT/_decoyX/_decoyY`, `_huntFlee`, `_objectiveMark`, `_phaseGateLocked`, `_bigHold`, `_hideOk`
    - ตอนตาย (Line 36) ล้างแค่ `_wispRaider` กับ `_fleeing`
  - ลูป AI อ่านฟิลด์พวกนี้ทุกเฟรม ผลที่ตามมา:
    - ศัตรูตัวใหม่เดินไปจุด `_goTo` ของภารกิจเก่า
    - วิ่งหนีผู้เล่น (`_huntFlee`)
    - ถูกยกเว้นจากการย้ายเมื่อหลุดจอ (Line 1356 เช็ก `_objectiveMark/_goTo`)
    - `_phaseGateLocked` ทำให้ระบบเล็งเป้าข้ามไป (`src/20-game-core-hud.js` Line 800, 822)
  - อาการที่ผู้เล่นเห็น: มอนบางตัวเดินแปลก ๆ หรือยิงไม่โดน หลังภารกิจรองจบ แบบสุ่มและทำซ้ำยาก
- **Fix Proposal:** ทำฟังก์ชัน `resetEnemyRuntime(e)` จุดเดียว ล้างทุกฟิลด์ runtime (ใช้รายการ key ชุดเดียว) แล้วเรียกทั้งใน `spawnEnemy` หลัง `getFirstDead` และใน `killEnemy`

### 1.5 เส้นเตือนพุ่งของ dasher ค้างในฉากหลังล้างเวฟหรือจบบอส
- **Severity:** Medium
- **Location:**
  - สร้าง: `src/29-game-bosses-vfx-update.js` (Line 1384)
  - ล้าง: `src/24-game-missions.js` (Line 1338 `clearEnemies`) · `src/22-game-menu-heroes-expedition-forge.js` (Line 1767) · `src/27-game-hero-skills.js` (Line 34 `stopEnemyPresentation`)
- **Issue:**
  - `e._dashTel` (image `vfx_line`) ถูกทำลายเฉพาะใน kill path (`src/28` Line 34, 93) และใน `src/26` Line 135
  - `clearEnemies()` กับเส้นทางจบบอสเรียก `stopEnemyPresentation(e)` ซึ่งไม่แตะ `_dashTel`
  - ถ้าล้างเวฟระหว่าง dasher กำลังชาร์จ เส้นแดงจะค้างลอยในโลก
  - เมื่อ sprite นี้ถูกนำกลับมาใช้ ก็จะใช้ image ค้างตัวเดิมต่อ (`if(!e._dashTel)`)
- **Fix Proposal:** ย้ายการทำลาย `_dashTel` (+ `killTweensOf`) เข้า `stopEnemyPresentation` ให้เป็นจุดเดียว

### 1.6 แข่งกันตั้งค่า `maxParallelDownloads` ทำให้ loader ช้าถาวร
- **Severity:** Medium
- **Location:** `src/20-game-core-hud.js` (Line 279, 281)
- **Issue:**
  - `ensureGroup` แบบ strict เก็บ `priorParallel=this.load.maxParallelDownloads` แล้วตั้งเป็น 12 จากนั้นคืนค่าใน `clean()`
  - ถ้ามี strict 2 ชุดซ้อนกัน (เช่น `ensureStageArt` + `prepareStageEncounter` หรือกดเข้าด่านซ้ำหลัง retry):
    - ชุดที่ 2 จะเก็บ prior=12 ไว้
    - ชุดแรกคืนค่าเป็น 32 แล้วชุดที่ 2 คืนค่าทับเป็น 12
  - ผลคือ loader ทั้ง session (preloadAll, เมนู, คอมิก) โหลดพร้อมกันได้แค่ 12 แทน 32
- **Fix Proposal:** เก็บค่าเดิมระดับ scene ครั้งเดียว (`this._baseParallel ??= …`) และนับจำนวน strict ที่ทำงานอยู่ด้วยตัวนับ คืนค่าเมื่อตัวนับกลับเป็น 0

### 1.7 `die()` ทำงานล้างสถานะก่อนเช็กว่าตายไปแล้วหรือยัง
- **Severity:** Low
- **Location:** `src/29-game-bosses-vfx-update.js` (Line 1137)
- **Issue:**
  - `clearChapterCombatWave(true)`, `delveRunFail()`, `clearBossStory()`, `clearSesRune()`, `clearTaroCombat()`, `_heroScreen.kill()` ถูกเรียกก่อน `if(this.state==='dead')return`
  - ถ้าโดน 2 แหล่งในเฟรมเดียวกัน (ชน + ระเบิด) ทุกฟังก์ชันจะถูกเรียกซ้ำ
  - ตอนนี้ `delveRunFail` กันซ้ำได้ด้วย `delveLive=0` แต่ฟังก์ชันอื่นไม่ได้รับประกันแบบเดียวกัน
- **Fix Proposal:** ย้าย guard `state==='dead'` ขึ้นเป็นบรรทัดแรก

### 1.8 `touchEnemy` ไม่เช็ก state
- **Severity:** Low
- **Location:** `src/28-game-combat-enemies.js` (Line 822) เทียบกับ `hurtPlayer` (Line 886)
- **Issue:**
  - `hurtPlayer` มี `if(this.state!=='play')return` แต่ `touchEnemy` ไม่มี
  - ถ้า physics ยังเดินในสถานะที่ไม่ใช่ `play` (เช่น `startskill`, `reward`, ช่วงตายก่อนเปิดหน้าจบ) การชนยังลด HP และเรียก `die()` ซ้ำได้
- **Fix Proposal:** เพิ่ม `this.state!=='play'` ใน guard บรรทัดแรก

### 1.9 ตัวจับเวลาที่ไม่มีวันหยุด
- **Severity:** Low
- **Location:** `src/05-assets-audio-loading.js` (Line 1032)
- **Issue:**
  - `setInterval(()=>{…put();},4000)` ไม่ได้เก็บ handle ไว้ใน `L._tipT` (บรรทัดเดียวกันมีโค้ด clear `L._tipT` แต่ไม่ได้ assign ค่าใหม่)
  - ผลคือเขียน DOM ทุก 4 วิตลอดชีวิตแอป แม้หน้าโหลดจะซ่อนไปแล้ว
- **Fix Proposal:** `L._tipT=setInterval(...)` และ clear ตอน `GameLoader.hide`

### 1.10 เข้าด่านครั้งแรกของ session ขึ้นกับการโหลดไฟล์จำนวนมาก
- **Severity:** Medium
- **Location:** `src/22-game-menu-heroes-expedition-forge.js` (Line 1874–1882) · `src/20-game-core-hud.js` (Line 330–360 `stageRequiredKeys`)
- **Issue:**
  - วัดแล้ว: ด่าน 9 (Chapter 2) ครั้งแรกต้องทำ 3 ขั้นต่อกัน
    1. `preloadAll` ประมาณ 9 วิ
    2. strict load ประมาณ 420 ไฟล์ (48 วิตอนจำกัด 4 ไฟล์พร้อมกัน · ประมาณ 17 วิที่ 12 ไฟล์ใน v8.3.125)
    3. `warmStageTex` อีกประมาณ 11 วิ
  - ระหว่างนั้นม่านค้างอยู่ที่ hub
  - `stageRequiredKeys` รวม key กลางของทุกด่าน (vfx_lvl_*, vfx_xp_*, hh_*, gp_*) ที่ `preloadAll` ไม่ได้โหลดไว้
- **Fix Proposal:**
  - ย้าย key กลางพวกนั้นเข้า `preloadAll` หรือ prefetch ตอนอยู่ hub แบบ idle
  - ทำ `warmStageTex` ขนานกับการโหลดแทนการรอต่อคิว

---

## 2. Performance & Scaling

### 2.1 สร้าง array ใหม่ทุกเฟรมต่อศัตรู 1 ตัว (GC churn)
- **Severity:** Medium
- **Location:** `src/29-game-bosses-vfx-update.js` (Line 1361, 1365)
- **Issue:**
  - ในลูป `enemies.children.iterate` ที่รันทุกเฟรม มี `['wind','strike','attack'].includes(...)` (ทุกตัว) และ `['drone','honeyBomb','dartwing'].includes(...)` (ด่าน 8)
  - ทั้งสองแบบสร้าง array ใหม่ทุกครั้ง
  - มอน 100–120 ตัว × 60 fps = 6,000–7,000 array/วิ → GC เป็นจังหวะ ผู้เล่นเห็นเป็นกระตุกสั้น ๆ ช่วงมอนหนาแน่น
- **Fix Proposal:** ยกเป็น `const` Set ระดับไฟล์ (`POSE_FLIP=new Set([...])`) แล้วใช้ `.has()`

### 2.2 `spawnEnemy` สร้าง object หลายก้อนต่อการเกิด 1 ตัว
- **Severity:** Low–Medium
- **Location:** `src/27-game-hero-skills.js` (Line 159, 172) · `src/24-game-missions.js` (Line 2103 `diffMul`)
- **Issue:**
  - ทุกครั้งที่เกิดมอน 1 ตัว จะสร้าง object literal 5 ก้อน (`ch2Frame/mycoFrame/nectarFrame/seasonFrame/rootFrame`) + array `storyHp` 15 ช่อง
  - `diffMul()` ถูกเรียก 2 ครั้ง และสร้าง object ด้วย spread ทุกครั้ง
  - ช่วงเกิดเป็นชุด (`spawnBatch` 10–20 ตัว) จะเกิด allocation ก้อนใหญ่
- **Fix Proposal:** ยกตาราง frame และ `storyHp/storyDmg` เป็น const ระดับ module · cache `diffMul()` ต่อเวฟ

### 2.3 `countActive(true)` ถูกสแกนซ้ำหลายรอบต่อการตัดสินใจเกิด 1 ครั้ง
- **Severity:** Low
- **Location:** `src/23-game-run-waves.js` (Line 1126–1135, 1194, 1197, 1230) · `src/27-game-hero-skills.js` (Line 148)
- **Issue:**
  - `countActive` วนทั้ง group ขนาด `maxSize:600` (`src/20` Line 48) ทุกครั้งที่เรียก
  - ในเส้นทางเกิดมอนถูกเรียก 3–6 ครั้งต่อ tick และอีก 1 ครั้งต่อตัวใน `spawnEnemy`
- **Fix Proposal:** นับจำนวนที่ active ครั้งเดียวต่อเฟรม (ให้ลูป AI นับไว้) แล้วส่งค่าต่อ

### 2.4 Code VFX ที่วาด Graphics ใหม่ทุกเฟรม
- **Severity:** Medium
- **Location:** `src/27-game-hero-skills.js` (Line 655–664 `healAuraCode`) · `src/28-game-combat-enemies.js` (Line 1008–1015 `codeLane`, Line 600, 1017) · `src/27` (Line 704, 759)
- **Issue:**
  - ticker ที่ผูกกับ `postupdate` แต่ละตัวทำ `g.clear()` แล้ววาด fill/stroke/path ใหม่ทุกเฟรม (`codeLane` วาดลูกศรเป็น loop)
  - Phaser Graphics บน WebGL ต้อง tessellate ใหม่บน CPU ทุกครั้ง
  - ช่วงบอสที่มีเส้นเตือนหลายเส้น + ออร่าฮีล + กระสุนเยอะ จะกิน CPU ซ้ำซ้อน
  - ticker ปลดตัวเองเมื่อ `!img.active` เท่านั้น ถ้าเป้าหมายถูก `setVisible(false)` แต่ยัง active ticker จะยังรันต่อ
- **Fix Proposal:** วาดเป็น texture ครั้งเดียว (`generateTexture`) แล้วเลื่อนหรือหมุน sprite แทน · หรือจำกัดจำนวน lane ที่วาดพร้อมกัน

### 2.5 ภาพเตือนพุ่งไม่ได้ใช้ pool
- **Severity:** Low
- **Location:** `src/29-game-bosses-vfx-update.js` (Line 1384, 1393)
- **Issue:** dasher ทุกตัว ทุกรอบพุ่ง จะทำ `add.image` + tween แล้ว `destroy` · ด่านที่ dasher เยอะจะมี churn ของ GameObject + tween สูง
- **Fix Proposal:** ใช้ pool เล็ก ๆ ของ `vfx_line` (แนวเดียวกับ `fxFree`)

### 2.6 Bundle ใหญ่ ต้อง parse ทุกครั้งที่เปิดเกม
- **Severity:** Medium
- **Location:** `www/game.js` (4,089,557 bytes หลัง minify) · `src/01-changelog.js` (416 KB · 1,703 บรรทัด)
- **Issue:**
  - WebView บนมือถือราคาประหยัดต้อง parse และ compile 4 MB ก่อนจะเห็นหน้าแรก
  - CHANGELOG ทั้งก้อนติดไปกับ bundle ทั้งที่หน้า News แสดงทีละ 3 รายการ (`src/21-game-menu-hub.js` Line 617–622)
- **Fix Proposal:** แยก CHANGELOG และ voice catalog (`A07_CATALOG`) เป็นไฟล์ JSON ที่โหลดแบบ lazy · ตัด CHANGELOG เก่าใน build store

### 2.7 คูลดาวน์ไม่มีเพดานล่าง ทำให้สกิลยิงได้ทุกเฟรม
- **Severity:** Medium
- **Location:** `src/00-config.js` (Line 72 `STAT_CAPS.cdMulMin:0`) · `src/07-heroes-cards-talents.js` (`cdMul*=0.90/0.93/0.88`) · `src/26-game-cards-attacks.js` (`cdMul*=0.6`)
- **Issue:**
  - ตัวคูณทุกตัวเป็นแบบคูณ จึงเข้าใกล้ 0 โดยไม่มีพื้น
  - ในโหมด endless หรือ Delve ที่สะสมการ์ดได้มาก cd อาจต่ำกว่า 1 เฟรม → ยิงทุกเฟรม → `bullets` (maxSize 500) เต็ม
  - pool ที่เต็มทำให้กระสุนหายเงียบ ๆ (`getFirstDead` คืน null) และ CPU พุ่ง
  - เจ้าของล็อกไว้ว่า "ไม่มีเพดาน" (v6.17) จึงต้องตัดสินใจร่วมกับเจ้าของ
- **Fix Proposal:** กำหนด floor ทางเทคนิค (เช่น cd ≥ 0.08 วิ) แยกจากเพดานบาลานซ์ หรือแปลงส่วนเกินเป็นดาเมจแทน

---

## 3. Balance & Math Check

### 3.1 HP ศัตรูขึ้นลงไม่เป็นลำดับ (ด่าน 3–5)
- **Severity:** Medium
- **Location:** `src/27-game-hero-skills.js` (Line 172 `waveCurve`)
- **Issue:**
  - `waveCurve=[1,1.08,1.17,1.27,1.38][wave] × (stage 2–4 && wave≤1 ? 1.35 : 1)` ให้ผลดังนี้:

    | Wave | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|
    | ตัวคูณ HP | 1.35 | 1.458 | 1.17 | 1.27 | 1.38 |

  - HP ตก 20% ตอนเข้าเวฟ 3 แล้วค่อยไต่กลับ เวฟ 2 จึงหนักที่สุดในด่าน (ขัดกับการไต่ระดับ)
  - ผู้เล่นจะรู้สึกว่าเวฟต้นด่านยากกว่าท้ายด่าน
- **Fix Proposal:** ทำให้เส้นเพิ่มเสมอ เช่น ใช้ `max(ตัวคูณเดิม, 1.458)` จากเวฟ 3 ขึ้นไป หรือกระจาย 1.35 ไปทุกเวฟ (ต้องให้เจ้าของเลือกตัวเลข)

### 3.2 ตัวคูณ Chapter 2 ใช้กับเฉพาะ recipe/endgame
- **Severity:** Medium (ต้องยืนยันว่าตั้งใจหรือไม่)
- **Location:** `src/27-game-hero-skills.js` (Line 172 `c2Mul=!this.recipeMode?1:…`) · `src/00-config.js` (Line 57–61)
- **Issue:**
  - คอมเมนต์ใน `BALANCE` บอกว่า "C2-2 benchmark เทียบ C2-1: HP ≈×1.35" แต่โค้ดคืน 1 เสมอใน Story
  - `c2*.hp/dmg` จึงมีผลแค่ endgame ส่วน Story ใช้ตาราง `storyHp` อย่างเดียว
  - `maxLive` ของ `c2*` กลับถูกใช้ใน Story (`src/23-game-run-waves.js` Line 1156)
  - ครึ่งหนึ่งของค่าใน config จึงไม่มีผลในโหมดหลัก ใครมาจูนภายหลังอาจปรับตัวเลขที่ไม่มีผล
- **Fix Proposal:** ยืนยันกับเจ้าของ ถ้าตั้งใจ ให้ย้ายเป็น `ENDGAME_C2` และเขียนคอมเมนต์ให้ตรง

### 3.3 HP กระโดดตอนเข้า Chapter 3
- **Severity:** Low–Medium
- **Location:** `src/27-game-hero-skills.js` (Line 172 `storyHp`)
- **Issue:**
  - อัตราเพิ่มของ `storyHp` ต่อด่านคือ ×1.29 จนถึง idx 11
  - จากนั้นเปลี่ยนเป็น ×1.40 ติดต่อกัน 3 ด่าน (16.46→23.05→32.27→45.17)
  - หลัง idx 14 ใช้ `×1.4^(n-14)` แต่ `storyDmg` หลัง 14 ใช้ ×1.13
  - HP ศัตรูโตเร็วกว่าดาเมจผู้เล่นที่ได้จากการ์ด/เลเวลต่อด่าน → เสี่ยงเป็นกำแพงที่ C3-3 ถึง C3-5
- **Fix Proposal:** เทียบกับ DPS ผู้เล่นจริงจาก Tele (`mx.dealt`) ของ C3 ก่อนจูน

### 3.4 ดาเมจชนตัวบอส (ผลจาก audit ก่อนหน้า)
- **Severity:** Medium (แก้บางส่วนใน v8.3.125)
- **Location:** `src/28-game-combat-enemies.js` (Line 829–832) · `src/08-economy-gear-shop.js` (Line 919)
- **Issue:**
  - วัดแล้วที่ Lv1: ชนบอสเสีย 42% ชนมินิเสีย 37% ต่อครั้ง
  - v8.3.125 เพิ่มเวลาอมตะเป็น 1.0 วิ และผลักออก ~94 px แล้ว
  - แต่ดาเมจต่อครั้งยังเท่าเดิม `e.dmg` ของบอสเต็มค่า × `dmgCurve` ส่วนท่าบอสแต่ละท่าทำได้แค่ 13–28%
  - การเดินชนตัวบอสจึงยังเป็นแหล่งดาเมจใหญ่ที่สุดในศึกบอส
  - Pan Flip (พุ่ง 37% + วง 28% ภายใน 0.55 วิ) ยังเสีย HP ~65% ในไม่ถึง 1 วิ
- **Fix Proposal:** แยก `contactDmg` ของบอส/มินิออกจาก `e.dmg` (เช่น 50–60% ของค่าท่า) และรอผล QA บนมือถือหลัง v8.3.125 ก่อนจูนต่อ

### 3.5 ศัตรูอึดขึ้นตามจำนวนที่ฆ่า (ลงโทษคนเล่นเก่ง)
- **Severity:** Low
- **Location:** `src/24-game-missions.js` (Line 2099 `killPowerMul`)
- **Issue:** นอก story budget HP ศัตรูจะ ×(1 + 0.005×kills) จนถึง ×2.8 ที่ 360 kills · ใครฆ่าเร็วจะเจอมอนอึดเร็วกว่า → reward/time แบนลง
- **Fix Proposal:** ผูกกับเวลาหรือเวฟแทนจำนวน kill

### 3.6 `newbieEase` ทำงานกับทุกคนทุกรอบ
- **Severity:** Low
- **Location:** `src/24-game-missions.js` (Line 2101)
- **Issue:** `stageKills<25 → ×0.85` ไม่ได้เช็กว่าเป็นผู้เล่นใหม่ ทำให้ 25 ตัวแรกของทุกด่าน ทุกรอบ (รวม endgame) เบาลง 15% และเพิ่ม `×0.6` ที่ด่าน 0 ทุกครั้ง
- **Fix Proposal:** จำกัดด้วย `!Save.data.tutorialDone` หรือ `stageMastery[idx]` ยังไม่ผ่าน

### 3.7 ลดดาเมจที่รับได้ไม่มีพื้น
- **Severity:** Low–Medium
- **Location:** `src/00-config.js` (Line 72 `dmgTakenMin:0`) · `src/08-economy-gear-shop.js` (Line 901 `armorDamageMultiplier`)
- **Issue:**
  - `dmgTakenMul` คูณซ้อนจากหลายแหล่ง (gear `Math.pow(0.90..0.95,n)`, talent, การ์ด) แล้วคูณกับ armor `100/(100+armor)`, `wardMul`, `cocoaGuard`, `uqGuardMul`, `sentryWardMul` (`src/28` Line 829)
  - ไม่มีพื้นรวม endgame จึงอาจไปถึงสถานะเกือบอมตะ ซึ่งขัดกฎ "ยิ่งยาก รางวัลยิ่งดี" ของ Delve
- **Fix Proposal:** กำหนดพื้นรวม (เช่น ดาเมจที่รับ ≥ 15% หลังคูณทุกตัว) เฉพาะ endgame

---

## 4. Edge Cases & Mobile UX

### 4.1 ไม่มีพักเกมอัตโนมัติตอนสลับแอปหรือพับจอ
- **Severity:** High
- **Location:** `src/09-save-stats-cloud-gm.js` (Line 65–66 ทำแค่ flush เซฟ) · `src/27-game-hero-skills.js` (Line 826–828 ใช้แค่เช็กอัปเดต) · `src/22-game-menu-heroes-expedition-forge.js` (Line 1623 `togglePause`)
- **Issue:**
  - ไม่มี handler `visibilitychange` / `appStateChange` / `game.events 'hidden'` ที่เรียก `togglePause()`
  - Phaser หยุด loop ตอน hidden แต่เมื่อกลับมาเกมจะเดินต่อทันทีกลางฝูงมอน ไม่มีหน้าพัก
  - ถ้าโดนสายเข้าหรือดึง notification shade ลง ผู้เล่นมีโอกาสตายทันทีที่กลับมา
- **Fix Proposal:** ตอน hidden หรือ `isActive=false` ถ้า `state==='play'` ให้เรียก `togglePause()` · ตอนกลับมาให้ค้างหน้าพักไว้รอผู้เล่นกดเล่นต่อ

### 4.2 กดพักแล้ว tween และ setTimeout ยังเดิน
- **Severity:** Medium
- **Location:**
  - `src/22-game-menu-heroes-expedition-forge.js` (Line 1624 มีแค่ `physics.pause` + `time.paused`)
  - `src/28-game-combat-enemies.js` (Line 1318 บอสวาร์ปด้วย tween + `body.reset`)
  - `src/20-game-core-hud.js` (Line 1298–1303 `killSlowmo` ใช้ `setTimeout` จริง)
- **Issue:**
  - `togglePause` ไม่ได้เรียก `this.tweens.pauseAll()` บอสที่กำลังวาร์ปจึงเลื่อนตำแหน่งต่อระหว่างพัก
  - `killSlowmo` ใช้ setTimeout จริงมาคืน `timeScale` ระหว่างพัก (ถ้าพักช่วงสโลว์โม ค่าจะถูกตั้งกลับไม่ตรง flow)
- **Fix Proposal:** เพิ่ม `tweens.pauseAll()/resumeAll()` ใน `togglePause` และเปลี่ยน `killSlowmo` ให้ใช้ `this.time.delayedCall` (หรือเช็ก `state==='paused'` แล้วเลื่อนเวลาไป)

### 4.3 กดรัว: ระบบกันซ้ำทำงานแค่บางเส้นทาง
- **Severity:** Medium
- **Location:** `src/21-game-menu-hub.js` (Line 47, 58–59 `_pressBounce`) · `src/02-audio.js` (Line 124–127 `uiAction`)
- **Issue:**
  - `_pressBusy` กันซ้ำเฉพาะปุ่มที่มีชิ้นส่วนให้เด้ง
  - ปุ่ม `z.nav`, `z.noBounce`, ปุ่มที่หาชิ้นเด้งไม่เจอ และปุ่มตอน `state!=='menu'` จะเรียก `fn()` ทันทีโดยไม่ล็อก
  - ถ้าหน้า rebuild แล้วปุ่มซื้อ/อัปเกรด/ใช้ของยังอยู่ตำแหน่งเดิม การแตะ 2 ครั้งเร็ว ๆ จะทำรายการ 2 ครั้ง (ใช้ Thread/Sugar ซ้ำ)
- **Fix Proposal:** ทำ lock กลางใน `handleTap` (เช่น 250 ms ต่อ zone เดียวกัน) และใส่ guard `busy` ในฟังก์ชันที่ใช้เงิน

### 4.4 จอขอบเต็ม (edge-to-edge) และรอยบาก
- **Severity:** Medium (ต้องตรวจบนเครื่องจริง)
- **Location:** `index.html` (Line 8 `viewport-fit=cover`) · `package.json` (Line 14 `@capacitor/android ^8.5.2`) · `src/30-bootstrap.js` (Line 11–20 `viewSize`)
- **Issue:**
  - ใช้ `viewport-fit=cover` แต่ทั้ง `index.html` และ src ไม่มี `env(safe-area-inset-*)` หรือการอ่าน inset เลย (ค้นแล้วไม่เจอ)
  - Capacitor 8 target SDK 35+ ซึ่ง Android 15 บังคับ edge-to-edge
  - ถ้า WebView วาดใต้ status bar หรือ gesture bar ปุ่มพัก/HP ด้านบนและปุ่ม Dash/Unique ด้านล่างอาจถูกบัง หรือกดชนกับ gesture ระบบ
- **Fix Proposal:** อ่าน inset (CSS `env()` ส่งเข้า JS หรือ plugin SystemBars) แล้วเลื่อน HUD ตามนั้น · ตรวจบน Pixel Android 15+ และเครื่องที่มีรอยบาก

### 4.5 Watchdog หน้าโหลดใช้นาฬิกาจริง
- **Severity:** Low
- **Location:** `src/22-game-menu-heroes-expedition-forge.js` (Line 1860–1863 `runWatch`) · `src/20-game-core-hud.js` (Line 287–296 `check`)
- **Issue:**
  - `Date.now()` และ `setTimeout` เดินต่อตอนแอปอยู่เบื้องหลัง
  - ถ้าผู้เล่นสลับแอปช่วงโหลดเกิน 20 วิ (strict stalled) หรือ 45 วิ (RUN_WAIT_MAX) จะกลับมาเจอหน้า error "Some artwork could not be prepared" ทั้งที่ไม่ได้มีปัญหาเน็ต
- **Fix Proposal:** หยุดนับระหว่าง `document.hidden` (รีเซ็ต `_stageArtProgressAt` ตอนกลับมา)

### 4.6 ตารางคะแนนเชื่อข้อมูลจาก client
- **Severity:** Medium (ก่อน Production)
- **Location:** `src/09-save-stats-cloud-gm.js` (Line 617 upsert `leaderboard` จาก `this.scores(Save.data)`) · GM (Line 583)
- **Issue:**
  - คะแนนคำนวณจาก localStorage แล้ว upsert ตรงด้วย anon key แก้ save หรือใช้ GM บน `*.github.io` ก็ปลอมอันดับได้
  - `GM_ENABLED` ทำงานแบบ fail-open (`catch(e){ return true; }`)
  - รหัส `GM_CODE='1234'` อยู่ใน source แบบ plaintext
- **Fix Proposal:** ย้ายการส่งคะแนนไป Edge Function ที่ตรวจความสมเหตุสมผล · RLS ห้าม upsert ตรง · เปลี่ยน catch ให้ return false

---

## 5. Cleanup & Tech Debt

### 5.1 Flag ทดสอบที่ต้องปิดก่อน Production
- **Severity:** High (เฉพาะตอนขึ้น Production · Closed test ใช้ได้)
- **Location:**
  - `src/08-economy-gear-shop.js` (Line 981 `ADS_TEST=true`)
  - `src/09-save-stats-cloud-gm.js` (Line 453 `BETA_BUILD=true` → ส่งสถิติทุกคนโดยไม่ต้องยินยอม · Line 429)
  - `src/07-heroes-cards-talents.js` (Line 172 `HEROES_ALL_OPEN=true`)
  - `capacitor.config.json` (Line 6 `server.url` ชี้ github.io)
- **Issue:**
  - ทุก build ที่ลืมรันสคริปต์ลบ `server.url` จะโหลดโค้ดจากเว็บ (ผิดนโยบาย Play)
  - `BETA_BUILD` ส่งข้อมูลโดยไม่ขอ consent
- **Fix Proposal:** รวม flag เป็น `BUILD_PROFILE` ชุดเดียวที่ CI ตั้งตาม job (debug/store/release) และให้ CI ล้มถ้า release ยังมี `server.url` หรือ `ADS_TEST=true`

### 5.2 Asset ที่ไม่มีโค้ดอ้างถึง ~192 MiB
- **Severity:** Low (ไม่ติดไปกับแอป แต่ทำให้ repo บวม)
- **Location:** `assets/` (ไม่นับ `incoming/`)
- **Issue:**
  - ไฟล์สื่อ 640 จาก 5,013 ไฟล์ไม่มี literal `'assets/…'` ใน `game.js` หรือ `index.html` (รวม 200,968,415 bytes)
  - ตัวอย่าง:
    - `assets/audio/bgm/bgm_boss1.mp3`, `assets/audio/bgm/Main menu.mp3`
    - `assets/art/lobby_hero/*/lh_*_act*.webp` (ระบบ LH sheets ถูกลบตั้งแต่ v7.9.61)
    - `art/boss_body816/818`, `art/boss_outline814/815`
  - `.git` ใหญ่ 3.9 GB ทำให้ CI checkout และ session ใหม่ช้า
- **Fix Proposal:** ย้ายไฟล์ที่ไม่ใช้ไป archive branch หรือ release asset แล้วลบออกจาก main · เพิ่มเทสที่ล้มเมื่อมีไฟล์ใน `assets/art|audio` ที่ไม่ถูกอ้างถึง

### 5.3 Dead code ที่ยังอยู่ใน bundle
- **Severity:** Low
- **Location:** `src/10-stages-bosses-story.js` (Line 793 คอมิก `s01` ไม่มีใน `MC_STAGE_STORY`/`MC_GALLERY` Line 910–912) · `src/29-game-bosses-vfx-update.js` (Line 1305 `drainPull=null` ค้างจากระบบที่ลบแล้ว) · `src/05` comment `LH_USE_SHEETS ลบแล้ว`
- **Issue:** โค้ดและข้อมูลฉากที่ไม่มีทางถึง ทำให้ audit อ่านผิด (รอบก่อนรายงาน s01 ขาดเสียง ทั้งที่ฉากเลิกใช้แล้ว) และเพิ่มขนาด bundle
- **Fix Proposal:** ลบหรือย้ายไป `docs/` · เพิ่มเทสว่าทุก id ใน `MOTION_COMICS` ต้องถูกอ้างจาก gate/gallery

### 5.4 Error ถูกกลืนเงียบ และมี optional call จำนวนมาก
- **Severity:** Medium
- **Location:** ทั่ว `src/2*.js` (`this.x?.(` 2,598 จุด) · `catch(e){}` อย่างน้อย 247 จุดใน `src/*.js`
- **Issue:**
  - ถ้าชื่อเมธอดผิดหรือเมธอดถูกลบ `?.()` จะข้ามเงียบโดยไม่ error
  - `catch(e){}` กลืน error ในเส้นทางสำคัญ (เซฟ 1.2, loader, เสียง)
  - QA จึงเห็นแค่ "ฟีเจอร์ไม่ทำงาน" โดยไม่มี stack trace
- **Fix Proposal:** ใน build dev/beta ให้ `catch` ส่ง `Tele.ev('swallowed',…)` ผ่าน helper เดียว · ทำเทสที่ไล่ชื่อ `this.X?.(` ทุกตัวว่ามีเมธอดชื่อนั้นอยู่ใน `Game.prototype`

### 5.5 Comment ภาษาไทยเสียจากการ find/replace
- **Severity:** Low
- **Location:** `src/20-game-core-hud.js` (Line 54, 56 "สำWaitง", "ดWaitป") · `src/26-game-cards-attacks.js` (Line 96 "กWaitบ") · `src/29` (Line 1380 "เข้าfind") · พบรูปแบบ `[ไทย]Wait` 47 จุด
- **Issue:** เคยมีการแทนคำว่า "รอ"→"Wait" (และ "หา"→"find") แบบทั้งไฟล์ ทำให้ comment อ่านไม่ออก และเสี่ยงว่า string ในเกมเคยโดนแทนแบบเดียวกัน
- **Fix Proposal:** แก้ comment กลับ และเพิ่ม lint ห้ามอักษรไทยติดกับคำอังกฤษ

### 5.6 ไฟล์ใหญ่ ผูกกันแน่น และ patch prototype ตอนรัน
- **Severity:** Low–Medium
- **Location:**
  - `src/24-game-missions.js` (372 KB) · `src/21` (361 KB) · `src/22` (352 KB) · `src/27` (346 KB)
  - `src/30-bootstrap.js` (Line 40 `NAV_WRAP` ห่อเมธอดของ `Game.prototype` ตอน boot)
  - `src/30-bootstrap.js` (Line 46–51 แทน `Phaser.Core.TimeStep.prototype.stepLimitFPS`)
- **Issue:**
  - บรรทัดเดียวยาวหลายพันตัวอักษร ทำให้ review และ diff ยาก
  - การ patch Phaser internals จะพังเงียบเมื่ออัปเกรด Phaser
  - `update()` ไม่ clamp `dt` เอง ฝากไว้กับ `smoothStep` ของ Phaser ที่ถูก patch
- **Fix Proposal:**
  - clamp `dt` ใน `update` (เช่น ≤ 0.1 วิ)
  - ปัก Phaser 3.80.1 และเพิ่มเทสที่เช็กว่า `TimeStep.prototype.stepLimitFPS` ยังมีอยู่
  - ค่อย ๆ แยก mission/hero เป็นไฟล์ย่อยเมื่อแตะส่วนนั้น

---

## Action Plan — Top 5 Priority (ก่อน Closed test 25 ธ.ค.)

| ลำดับ | เรื่อง | ทำไมต้องก่อน | ขนาดงาน |
|---|---|---|---|
| **1** | **1.1 ลบเพลงออกจาก cache แบบ whitelist** | กันแอปเด้งหลังเล่นนานบนเครื่อง RAM น้อย เป็นจุดที่ tester เจอบ่อยที่สุดในการทดสอบยาว | เล็ก (1 ฟังก์ชัน + เทส) |
| **2** | **1.2 เซฟสำรอง + ไม่เขียนทับเมื่อ parse ไม่ได้** | ผู้เล่นเสียความคืบหน้าถาวร = รีวิว 1 ดาว · ป้องกันง่ายแต่แก้ย้อนหลังไม่ได้ | เล็ก–กลาง |
| **3** | **4.1 + 4.2 พักเกมอัตโนมัติตอน hidden + หยุด tween ตอนพัก** | มือถือโดนสลับแอปตลอด กลับมาแล้วตายทันทีเป็นประสบการณ์แย่ที่สุดของเกมแนว survival | เล็ก |
| **4** | **1.4 + 1.5 รีเซ็ตสถานะศัตรูจาก pool จุดเดียว + ล้าง `_dashTel`** | บั๊กสุ่มที่ทำซ้ำยาก ถ้าเจอใน Closed test จะเสียเวลาไล่นาน | กลาง |
| **5** | **1.6 + 1.10 แก้ race ของ `maxParallelDownloads` และ prefetch key กลาง** | ลดเวลาม่านค้างตอนเข้า Chapter 2/3 ครั้งแรก ซึ่งน่าจะเป็นต้นเหตุ "หน้า Home ค้าง" | กลาง |

**ถัดไป (หลัง Closed test / ก่อน Production):**
- 5.1 flag Production และ `server.url`
- 4.6 ตารางคะแนนฝั่ง server
- 4.4 safe-area
- 3.1 / 3.2 / 3.3 ตัวเลขบาลานซ์ (ต้องให้เจ้าของเลือก)
- 2.1 / 2.4 GC และ Graphics
- 4.3 lock การกดซื้อซ้ำ

**ข้อจำกัดของรายงาน:**
- ตรวจจากการอ่านโค้ด + ผลวัด headless เดิม ยังไม่ได้รันบนมือถือจริง
- ข้อ 4.4 (safe-area) และ 1.1 (หน่วยความจำจริง) ต้องยืนยันบนเครื่อง
- ตัวเลขบาลานซ์ (หมวด 3) เป็นการชี้ความผิดปกติของสูตร ไม่ใช่ค่าที่แนะนำให้ใช้ ตามกฎเจ้าของต้องเลือกตัวเลขเอง


---
## สถานะการแก้ (อัปเดต v8.3.126)
- ✅ Top 5 แก้แล้วใน v8.3.126: 1.1 (BGM whitelist) · 1.4 (save backup/corrupt fallback/quota toast) · 4.1 (auto-pause + pause tween ฟิสิกส์) · 2.2 (`resetEnemyRuntime` + `_dashTel`) · 1.9 (ตัวนับ strict load)
- ✅ v8.3.127 (เจ้าของเลือก A+B+C): 5.1 (release guard `check-release-flags.mjs`) · 4.3 (ล็อกกดรัวกลาง 0.4 วิ) · 4.4 (safe-area insets)
- ✅ v8.3.128 (เจ้าของเลือก): 3.1 ทาง ก (เกลี่ย ×1.1234 ทุกเวฟ) · 3.2 แก้คอมเมนต์ · 2.1 (Set แทน array ทุกเฟรม) · 3.3 รอดูสถิติดาเมจจริงก่อน · 2.4 เลื่อนไปหลัง Closed test
- ข้อที่เหลือรอเจ้าของเลือก (ดู Top 5 ถัดไปในคำตอบ/`docs/STATUS.md`)
- 🟡 สาขา `qa/closed-test-8.3.163` (15 ธ.ค. · ยังไม่ปล่อย): 1.3 (rev เท่ากันแต่คนละเครื่อง → ถาม) · GM ปิดเมื่อเช็กโดเมนพัง · ลบเทสซ้ำใน check:tests · เพลงหน้าโหลด +2 dB · Clear the Fog หมอกขาวทึบทั้งจอ (RT.draw ไม่ใช้ alpha กับแปรง → ตั้ง alpha ที่แปรงก่อนวาด)
