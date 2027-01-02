/* ============================================================
   MOCHI MAYHEM — Prototype (Phaser 3)  v3
   - Floating joystick (left) + basic Dash button (right)
   - Active Skill button (player-triggered, cooldown)
   - Auto coatings (Sprinkle / Sugar Ring / Chili)
   - Pickups + level-up (manual tap hit-test)
   - No Toast meter (kept basic). One-thumb, mobile-first.
   ============================================================ */

const HUD_ROWS={objective:69,progress:104,bossName:131,bossBg:149,bossBar:151,bossHp:156};   // v8.0.11 แถวหัวเดียว (เลื่อนขึ้น 22) · ไม่มีหลอด EXP ข้างบน
function prizeWheelLayout(w,h,imageW,imageH){
  const cx=w/2,cy=h*0.47,R=Math.min(w*0.36,150);
  // Cover the viewport while keeping the painted ring's center under the wheel.
  const bgScale=Math.max(w/imageW,cy/(imageH*0.432),(h-cy)/(imageH*0.568));
  return {cx,cy,R,bgScale,bgY:cy+imageH*(0.5-0.432)*bgScale};
}

const WORLD = 4000;
const PERF_LIVE_MUL = 0.8;   // v5.49: ลดมอนบนจอ 20% (มือถือกระตุก)
const FX_POOL_MAX = 24;   // v8.3.95 perf C: เก็บเอฟเฟกต์ไว้ใช้ซ้ำสูงสุดต่อคีย์
const FX_PER_FRAME = 6;      // v5.49: เอฟเฟกต์ตกแต่งสร้างได้ไม่เกินนี้ต่อเฟรม
// v5.50: ระดับประหยัด 0-2 (Auto ปรับตาม FPS · Low=2 · High=0) → ลดงบ FX และจำนวนมอน
const BUILD_RUSH_N=12;   // มอนบนจออย่างน้อยเท่านี้ทันทีหลังเลือกสาย Build
const SIT_CARD_MS=3000,SIDE_CARD_LOOK_MS=800;   // v8.3.290 การ์ดสถานการณ์อยู่บนจอ 3 วิ (นับเฉพาะตอนเล่น) · ใบภารกิจรองที่หงายค้าง 0.8 วิก่อนขึ้นกล่อง
const MSG_WAIT_MS=5000;   // ข้อความรองรอคิวได้นานสุดเท่านี้
/* สีปุ่มกฎเดียว: go = ไปต่อ (ทอง) · pay = จ่าย/ยืนยัน (เขียว) · alt = รอง (ม่วง) · leave = ออก (แดง) */
const BTN={go:0xd9971c,pay:0x2f9a66,alt:0x5a3f8c,leave:0xb23a4a};
/* VFX Quality: Low 0 · Mid 1 · High 2 (ค่าเก่าไม่มี = High) → Mid = ครึ่งหนึ่งของ High แบบเห็นชัด: อนุภาคครึ่ง ไม่มีหางกระสุน เศษมอนน้อยลง */
const KP_STAR_PX=32,KP_BURST_PX=36,KP_DUST=3.6;   /* v8.3.299 ขนาดบนจอ (px) ของประกาย/ก้อนแตก · ฝุ่น = เท่าของรัศมีเดิม */
const KP_SCORCH={max:6,px:190,a:.7,hold:350,fade:900,depth:-99380,mapDepth:-99030};   /* v8.3.300 รอยไหม้จากระเบิด */
function vfxMid(){ return typeof Save!=='undefined'&&Save.data?.settings?.vfx===1; }
const PERF={mob:0,lvl:0,low:0,high:0,acc:0};
/* v8.3.97 เจ้าของ: เลือก 30/60 FPS ใน Settings (ค่าเริ่มต้น 60) · ตัวจำกัดใน src/30 อ่านค่านี้ทุกเฟรม = เปลี่ยนแล้วมีผลทันที · เกณฑ์ FPS ต่ำ/สูงคิดเทียบเพดานนี้ */
// v8.3.99 เจ้าของ 5 ธ.ค. (ความรู้สึกตอนเล่น): Story = วงเตือนท่าบอส/ลำแสงพุ่งชาร์จนานขึ้น 0.2 วิ (Delve/endgame เท่าเดิม · ไม่แตะเลือดบอส)
const STORY_TELE_ADD_MS=200;
// สกิล Unique: พร้อมแล้วปล่อยไว้ 10 วิ = ปุ่มเด้ง+เสียงเตือน (ไม่เกิน 1 ครั้ง/20 วิ) · กดแล้ว = หยุดภาพ 60ms + จอสั่น + ซูม 0.5 วิ (ไม่เกิน 1 ครั้ง/3 วิ)
const UQ_NUDGE_IDLE_MS=10000,UQ_NUDGE_GAP_MS=20000,UQ_PUNCH_GAP_MS=3000,UQ_PUNCH_ZOOM=1.06;
const CINE_TAP_MIN_MS=1200;
// v8.3.101 เจ้าของ 5 ธ.ค.: Elite มีคุณสมบัติ (affix) 8 แบบ · Story C3 25% · C4+ 40% · Delve 50% (ชั้น 15+ ได้ 2 อย่าง) · C1–C2 ไม่มี · คุณสมบัติละ XP +50% และโอกาสดรอป ×(1+จำนวน)
/* v8.3.156 เจ้าของ 13 ธ.ค.: Story มี 3 ระดับอีกครั้ง (ใช้ DIFFS เดิม: กลาง HP ×1.75 ดาเมจ ×1.18 รางวัล ×1.85 · ยาก ×2.8/×1.38/×3.0) · ครั้งแรก = ง่าย ไม่มี popup · ด่านที่ผ่านแล้ว popup เลือกระดับก่อนเข้า
   ดาว: ง่าย 1★ · กลาง 2★ · ยาก 3★ (ได้ดาวระดับล่างด้วย · ดาวเดิมคงไว้) · ยาก: มอนทั่วไป 15% ได้ม็อด 1 อย่าง (ไม่ใส่ฝูง Horde/ลูกแตก · ป้ายวงสีไม่มีชื่อ · สูงสุดพร้อมกัน HARD_MOB_AFX_MAX) + Elite ได้ทุกตัว · บอส/มินิไม่ได้ */
const STORY_DIFF_ON=true,STORY_DIFF_NAMES=['Easy','Medium','Hard'],STORY_DIFF_STARS=[1,3,7],HARD_MOB_AFX=.15,HARD_MOB_AFX_MAX=24,HARD_MOB_AFX_SKIP=['splitter','warden'],HARD_BOSS_AFX_SKIP=['swift','splitter'],BOSS_HP_PER_CARD=.02;
/* v8.3.278 เจ้าของ: เลเวลสูงทำให้บอสง่าย → เลเวลที่เกิน 16 เพิ่ม HP บอส/มินิบอส +6% ต่อเลเวล (มอนและ Elite ใช้ BOSS_HP_PER_CARD เดิม) */
const BOSS_HP_LV_KNEE=16,BOSS_HP_LV_LATE=.06;   /* v8.3.159 เจ้าของ: HP บอสตามการ์ด +2%/ใบ · Hunger’s Mouth เริ่ม 16/14 วิ เพดาน 25 อยู่ที่ src/11 HM_LIFE_* */
/* v8.3.227 เจ้าของ: Dash Boxer รัวไป → พุ่งถึงแล้วชาร์จ 0.15 วิก่อนทุบ · ดาเมจทุบ +20% · Phantom Rush ห่างกันคงที่ 0.30 วิ + ชาร์จ 0.08 */
const COCOA_LEAP={glide:.2,charge:.15,slam:1.2,rushGap:.3,rushGlide:.14,rushCharge:.08};
const HC_SOFT_EDGE=true,COCOA_DASH_IFRAME_GAP=1,WHEEL_NEW_W=4,WHEEL_FRAG_N=5,WHEEL_EXP_FRAC=.5;   /* v8.3.160 ช่องวงล้อใหม่ น้ำหนักเท่าช่องรางวัลกลาง ๆ */
const BOSS_BOMB=[null,{piles:12,gear:1,field:0,thread:2},{piles:20,gear:2,field:1,thread:4},{piles:30,gear:3,field:2,thread:10,up:1}],STORY_HARD_LEGEND=.01,STORY_LEGEND_CAP=1;   /* v8.3.160 เจ้าของ: loot bomb บอสตามระดับ ง่าย/กลาง/ยาก · Story คิดเกรดของแบบเดิม (ไม่ใช้ค่าความยาก 2–3) + ยาก Legend +1% · Legend ไม่เกิน 1 ชิ้นต่อด่าน */
const BOSS_WALL_W=70,BOSS_WALL_H=44,BOSS_WALL_DELAY={wax:.4,prison:.9};   // v8.3.164 เจ้าของ: กรงบอสต้องขังจริง (ผนังตันกว้าง/สูง px · วินาทีก่อนผนังแข็ง · Honey Prison หนีทันถ้าออกก่อน 0.9 วิ)
const SIDE_C1_IN_C2=true;   // v8.3.164 เจ้าของ: กองภารกิจรอง C2–C3 รวมภารกิจ C1 (Herald · Mouth · Pot · Pantry) ฉบับเต็ม น้ำหนักปกติ
const SFX_CRIT_GAP=.2,SFX_RECIPE_GAP_MS=600;   // v8.3.164 เจ้าของ: เสียงติ้งตอนตีถี่เกิน (สูตร Grandma ยิงได้ 8 ครั้ง/วิ เดิมเว้น 140ms · คริเดิมเว้น .09 วิ)
const GEAR_TRADE_IN_BAZAAR=true;   // v8.3.165 เจ้าของ: Gear Trade-in ย้ายกลับไปเป็นแท็บใน Bazaar (เดิม v8.3.77 อยู่ในกระเป๋า Equipment)
const GEAR_AUTO_BTN=false;   // v8.3.164 เจ้าของ: เอาปุ่ม ⚡ Auto (รวมของอัตโนมัติ) ในหน้า Equipment ออก · Merge ทีละชิ้นยังใช้ได้
const ELITE_AFX_CHANCE={c3:.25,c4:.40,delve:.50,medium:.5/* Story ระดับ Medium ตั้งแต่ C1-3 */},ELITE_AFX_DOUBLE_DEPTH=15,ELITE_AFX_XP=.5;
const ELITE_AFX={swiftSpd:1.4,armorDr:.7,volatileR:110,volatileMs:800,volatileHp:.15,vampHeal:.15,splitN:2,frostR:120,frostSlow:.75,wardenEvery:6,wardenR:170,wardenShield:.2,toxicEvery:1,toxicLife:3,toxicR:38,toxicDmg:.35};
const ELITE_AFFIXES=[
  {id:'swift',emoji:'⚡',name:'Swift',color:0xffe14d},
  {id:'armored',emoji:'🛡️',name:'Armored',color:0xb8c7d9},
  {id:'volatile',emoji:'💥',name:'Volatile',color:0xff6a3d},
  {id:'vampiric',emoji:'🩸',name:'Vampiric',color:0xe0335a},
  {id:'splitter',emoji:'🫧',name:'Splitter',color:0x8fe3ff},
  {id:'frost',emoji:'🧊',name:'Frost',color:0x9fe6ff},
  {id:'warden',emoji:'🔰',name:'Warden',color:0x6fb6ff},
  {id:'toxic',emoji:'☠️',name:'Toxic',color:0x7dff6a}
];   // v8.3.100 ฉากเรื่อง: แตะข้ามได้หลังหน้าค้าง 1.2 วิ (กันกดรัวแล้วข้ามทั้งเรื่อง)
// v8.3.98 เจ้าของ: ปุ่ม x1–x4 สร้างไว้ทดสอบ → ผู้เล่นไม่เห็น
// v8.3.202 เจ้าของ: ผู้เล่นได้ปุ่มเร่งเฉพาะด่าน Story ที่เคยผ่านแล้ว · ×1.5 ฟรี · ×2 = ซื้อถาวร (SPEED2_PRICE)
function speedRunOk(g){ return !!(g&&g._spdOk&&!g._inTutorial&&!g.recipeMode&&!g.riftMode&&!g.bossRush&&!g._gateRun&&!g._mouthRed&&!g._dream); }
function speedSteps(g){ return speedRunOk(g)?(Save.data.speed2?[1,1.5,2]:[1,1.5]):[1]; }
function speedNext(g){ const L=speedSteps(g); return L.find(v=>v>(g?.gameSpeed||1))||L[0]; }
function speedBtnOn(g){ return speedSteps(g).length>1; }
let FPS_CAP_SET=60;
function fpsCapNow(){ return FPS_CAP_SET===30?30:60; }
function perfQuality(){ const st=Save.data&&Save.data.settings; const q=st&&st.quality; return q===0||q===1||q===2?q:0; }
const COLORS = {
  bg1: 0x3b3357, mochi: 0xfff2f7, mochiEdge: 0xff9ec4, candy: 0xffd166,
  pink: 0xff85b3, grape: 0xa98cf0, toast: 0xf0b35a, mint: 0x66d3b3, ice: 0xa9dcff,
  grid: 0x4f456e,
};

/* ---- BALANCE 2.2: ค่ากลางเดียว ปรับง่ายและกัน power creep ---- */
const BALANCE = {
  moveSpeed: 166,
  // v8.3.128 (audit 3.2 เจ้าของ): c2*.hp/dmg/speed มีผลเฉพาะ recipe/endgame (`recipeMode`) · Story Chapter 2 ใช้ตาราง storyHp/storyDmg ใน src/27 แทน
  // ส่วน maxLive (เพดานมอนบนจอ คุมมือถือ) มีผลทั้ง Story และ endgame (src/23)
  c2Mycelium:{ hp:1.145, dmg:1.19, speed:1.08, maxLive:104 },
  c2Nectar:{ hp:1.12, dmg:1.08, speed:1.06, maxLive:96 },
  c2Seasons:{ hp:1.14, dmg:1.10, speed:1.07, maxLive:92 },
  c2Root:{ hp:1.16, dmg:1.12, speed:1.08, maxLive:88 },
  // ปรับสมดุลใหม่ให้มี trade-off ชัด: ยิงไว = ดาเมจเบา · ออกช้า = ดาเมจหนัก
  skillPower: {
    sprinkle:0.82, star:0.95, thunder:0.80, whirl:0.88,   // sprinkle/whirl = สายสแปมเบา
    boomer:1.00, frost:0.72, popcorn:0.78, bubble:1.05,
    mine:1.00, beam:1.15, meteor:1.18, cloud:0.85,   // beam/meteor = นุ๊กหนักออกช้า
    rocket:1.12, mirror:0.88, decoy:0.82,
  },
};

// v4.55: เพดานสแตตผู้เล่นจุดเดียว — applyMeta / previewStats / cookDish / การ์ด endless ใช้ชุดเดียวกัน
const STAT_CAPS = { dmgMul:Infinity, critChance:1, cdMulMin:0, dmgTakenMin:0, speedMul:Infinity };   // v6.17: เจ้าของสั่งไม่มีเพดาน (crit 100% = ธรรมชาติ)
function clampPlayerStats(p){ if(p._uqGlass){p.maxhp=Math.max(1,Math.round(p.maxhp*p._uqGlass));p._uqGlass=0;} const td=p._tmpDmg||0,tc=p._tmpCrit||0; p.dmgMul=Math.max(0.1,Math.min(STAT_CAPS.dmgMul,(p.dmgMul||1)-td))+td; p.critChance=Math.min(STAT_CAPS.critChance,(p.critChance||0)-tc)+tc; p.cdMul=Math.max(STAT_CAPS.cdMulMin,p.cdMul); p.dmgTakenMul=Math.max(STAT_CAPS.dmgTakenMin,p.dmgTakenMul); p.baseSpeed=Math.min(BALANCE.moveSpeed*STAT_CAPS.speedMul,p.baseSpeed); }
const TAU = Math.PI * 2;   // global — Game scene (บอส/VFX) อ้างถึง TAU ด้วย เดิมประกาศเฉพาะใน Boot.create → "TAU is not defined"

/* ---- เวอร์ชัน + บันทึกUpdates (build-www ดึงไปทำ version.json ให้หน้า download) ---- */
const VO_BOSS_VOL=1;   // v8.2.50 เสียงพากย์บอสในการต่อสู้ (เสียงพากย์ทั่วไป .65)
const GAME_VERSION = '8.3.299';
const COMBAT_WARN_FILL = 0.8515625;
try{ localStorage.setItem('mochi_last_ver',GAME_VERSION); }catch(e){}   // v7.8.104 index.html เทียบกับ version.json → ถ้าไม่ตรงโหลด game.js แบบ fresh
// v7.8.100 Lens of Surprise: ทุกรอบ Story ตั้งแต่ด่าน 3 สุ่มลักษณะพิเศษ 1 อย่าง (มีของแลกตามกฎเหล็ก)
const RUN_TRAITS=[
  {id:'swift',emoji:'⚡',name:'Swift Swarm',desc:'Enemies move 15% faster · +25% EXP',spd:1.15,player:p=>{p.xpMul=(p.xpMul||1)*1.25;}},
  {id:'sugar',emoji:'🍬',name:'Sugar Rush',desc:'Enemies have 15% more HP · +35% Sugar from kills',hp:1.15,player:p=>{p.sugarFindMul=(p.sugarFindMul||1)*1.35;}},
  {id:'frenzy',emoji:'🔥',name:'Frenzy',desc:'You attack 15% faster · but take 15% more damage',player:p=>{p.cdMul=(p.cdMul||1)*0.87;p.dmgTakenMul=(p.dmgTakenMul||1)*1.15;}},
  {id:'lucky',emoji:'🍀',name:'Lucky Day',desc:'Miniboss chests upgrade more often',lucky:true},
];
const WHEEL_RELIC_CHANCE=0.30;   // v7.8.97 เจ้าของเลือก 30%
const MIMIC_WHEEL_CHANCE = 0.12, CH1_CALM_UNTIL = 5;   // v8.2.54 ECRS2 S4: Chapter 1 (ด่าน 0–4) ไม่มี Run trait / วงล้อ Mimic → ลดการตัดสินใจของมือใหม่   // v6.89.1 โอกาสวงล้อหยุดที่ MIMIC
// v6.88 APK ขั้นต่ำ: bump เฉพาะตอนที่ตัวแอป (native) เปลี่ยนจนต้องลงใหม่ · APK เวอร์ชันต่ำกว่านี้จะเห็นป้ายแจ้งเตือน
const MIN_APK_VERSION = '6.88.0';
const APK_DOWNLOAD_URL = 'https://github.com/hardza1230/Survival-like-Mobile-Game/releases/download/latest/mochi-mayhem-debug.apk';
// Miniboss rewards: choose damage at an HP cost, or recovery.
const CROSSROADS=[
  {id:'blood',name:'Blood Pact',desc:'+25% damage for 90 seconds',detail:'Lose 30% of current HP',artKey:'prize_jackpot',color:0xff6f9d},
  {id:'rest',name:'Recover HP',desc:'Restore 40% of maximum HP',detail:'No cost',artKey:'heal',color:0x8ff0b0}
];
// v4.89.1: เวลาอมตะหลังโดนตี ×0.6 (เจ้าของ: อยากให้โดนตีถี่ขึ้น) · ชน 0.6→0.36s · กระสุน 0.5→0.3s
const HURT_SAFE_C11 = 0.4;   // เจ้าของ 31 ธ.ค. 2026: เฉพาะ C1-1 อมตะหลังโดน 0.4 วิ (hurtSafe)
const HURT_SAFE = 0.2;   // v8.3.253 เจ้าของ: อมตะหลังโดน 0.2 วิ ใน Story + Nightmare (เดิม 0.4–0.48) · ชนตัวบอส/มินิบอสยัง 1 วิ (BIG_TOUCH_IFRAME) · โหมดอื่นใช้ HURT_IFRAME_MUL
const HURT_IFRAME_MUL = 0.8;   // v6.55.68 เจ้าของ: อมตะหลังโดนตีนานขึ้น (0.6→0.8)
const STORE_APK_URL = 'https://github.com/hardza1230/Survival-like-Mobile-Game/releases/download/store-apk-latest/mochi-mayhem-store-test.apk', STORE_VERSION_URL = 'https://hardza1230.github.io/Survival-like-Mobile-Game/version.json';   // v8.3.9 Store-like test APK update check
const COUNTER_STUN_SEC = 2;   /* v8.3.15 เจ้าของ: เตะของใส่บอส = บอสสตั้น 2 วิ (เดิม 1.2) */
function verNewer(a,b){ const n=v=>String(v).split('.').map(x=>parseInt(x,10)||0),x=n(a),y=n(b); for(let k=0;k<3;k++)if((x[k]||0)!==(y[k]||0))return (x[k]||0)>(y[k]||0); return false; }
const RELEASES_URL = 'https://github.com/hardza1230/Survival-like-Mobile-Game/releases/download/latest/mochi-mayhem-debug.apk';
// v6.55.17: HP บอส/มินิ ด่าน 3-5 (Chapter 1) ของจริง
// v6.55.26: ดาเมจฐานฮีโร่ 90% → 100% (เลิกงง) · HP ศัตรูทุกตัว ×1/0.9 ให้ความยากเท่าเดิม

function realStageBossMul(i,endgame){return i===2||i===3?1.6:i===4?1.25:(i>=5&&!endgame)?2:1;}   // v6.68: C2–C3 story boss/mini HP ×2
const STORY_WAVE_QUOTA_OFF=true;   // v8.3.150 เจ้าของ: ไม่จำกัดจำนวนมอนต่อเวฟ (quota ด้านล่างใช้แค่เป้า Fill + ลูกน้องบอส) · false = กลับไปแบบเดิม
const STORY_LIVE_CAP_OFF=true;   // v8.3.151 เจ้าของ: Story ไม่จำกัดเพดานบนจอแยก (ใช้เพดานกันกระตุกเดียวกับโหมดอื่น) · ไม่จำกัดมอนยิง/ช่วงมินิ-บอส · Swarm ทุกเวฟ · Overtime/ประตู Herald ไม่ตัด EXP · false = กลับไปแบบเดิม
const STORY_WAVE_PLAN=[
  {quota:50,live:18,reward:20},{quota:56,live:22,reward:30},{quota:64,live:26,reward:40},
  {quota:72,live:30,reward:50},{quota:80,live:34,reward:60}
];
// Chapter 1 first-clear director. Each phase grows its pattern pool across the chapter.
const C1_COMBAT_PATTERNS={
  warm:['Ambush','Stampede'],
  pressure:['Pincer','Hunter Pack','Commander','Barrage','Spore Bloom','Splitters','Sniper Nest'],
  recovery:['Loot Rush'],
  escalation:['Barrage','Fortress','Commander','Hazard Shift','Stampede','Shield Carrier','Elite Duo','Spore Bloom'],
  swarm:['Last Stand','Pincer','Ambush','Shrinking Arena','Splitters']
};
// v8.3.10 เจ้าของ: เวฟ C1 สั้นลง (เดิม 30/45/–/105/60 วิ) · ช่วงพักต้นเวฟ 4 (เดิม 30 วิ)
const C1_WAVE_SEC=[48,60,0,60,60,60,60],C1_RECOVERY_SEC=8;   // v8.3.13 เจ้าของ: ทุกเวฟไม่เกิน 30 วิ · v8.3.106 เจ้าของ 6 ธ.ค.: ด่านจบเร็วไป → เวฟละ 60 วิ (เวฟแรก 48)
/* v8.3.106 เจ้าของ: ภารกิจรองไม่ต้องเดินไปเหยียบ → เริ่มเองรอบตัวผู้เล่น (ว่าง 4 วิ · เวฟเหลือ ≥ 25 วิ) · เตาโกเลมยังเดินไปเปิดเหมือนเดิม */
const SIDE_AUTO=true,SIDE_AUTO_DELAY=4,SIDE_AUTO_MIN_LEFT=25,SIDE_AUTO_FIRST=20;   // v8.3.123 FTUE เจ้าของ: ภารกิจรองแรกของด่านเริ่มเองได้หลังวินาทีที่ 20 (เดิม ~5 วิ ชนกับแบนเนอร์เปิดด่าน)
const SIDE_SPREAD=true;   // v8.3.171 เจ้าของ 20 ธ.ค.: เกลี่ยภารกิจรองเท่า ๆ กันทั้งด่าน (5 เวฟ = 2,4,5 · 6 = 2,4,6 (v8.3.175 เดิม 2,5,6) · 7 = 2,5,7 · 1-1 สองใบ = 2,5)
function sideSpreadWaves(st,n){ if(!st||!(n>0))return null; const L=[]; for(let w=1;w<(st.waves||5);w++)if(w!==st.miniAt)L.push(w); if(!L.length)return null; if(n===1)return [L[0]]; const o=[]; for(let k=0;k<n;k++)o.push(L[Math.min(L.length-1,Math.floor(k*(L.length-1)/(n-1)))]); return o; }
/* v8.3.187 เจ้าของ 23 ธ.ค.: Grandma’s Pot = หม้อเดินตาม (ไม่มีวง ไม่ขัง) · v8.3.200 เจ้าของ 24 ธ.ค. "จบเร็วเกินไปมาก" → ต้มตามเวลา: รอบแรก 30 วิเต็ม ฆ่ามาก = เลเวลหม้อสูง (GP_LV.need → GP_LV.get) · ต้มต่อรอบละ 20 วิเต็ม ฆ่าครบ GP_COOK.need = +GP_COOK.get × ตัวคูณ · Salty มอน HP +30% ×1.3 · Spicy พริกตก ×1.5 · ต้มต่อไม่ทัน เสีย 30% · v8.3.287 เจ้าของ (31 ธ.ค.): หม้อเต็ม = จบรอบทันที · ความจุ 3 เท่า 7 เลเวล · ราคาโต๊ะ ×1.5 (ของ ≤ 6 คงเดิม) */
const GP_SEC=[30,20],GP_ROUNDS={c1:2,full:3},GP_LV={c1:{need:[10,25,45,65,90,110,135],get:[8,14,20,26,32,38,44]},full:{need:[25,60,100,150,200,250,300],get:[10,18,28,36,44,52,60]}},GP_COOK={c1:{need:25,get:12},full:{need:60,get:14}},GP_STYLE={plain:{mult:1},salty:{mult:1.3,hp:1.3},spicy:{mult:1.5}},GP_BURN=.3,GP_FOOD=['🍡','🍓','🥕','🍄','🍯'],GP_POPUP=true;
/* v8.3.107 เจ้าของ: Reroll 3 แล้ว +3 · 🌟 Legend Box 35 (8%/ช่อง) */
const GP_REROLL=[3,3],GP_LEGEND={cost:53,p:.04},GP_SLOTS=8,ULT_POPUP=true,DEAL_NAME_PX=13,DEAL_CARD_W=76,SIDE_PAUSE_TIMER=false;   /* v8.3.161 เจ้าของ: ภารกิจข้างไม่หยุดเวลาด่าน (เวลาเดินเสมอ) · v8.3.130 Fun Audit (เจ้าของ): ช่วง leftovers เดินออกนอกวงได้ · อยู่นอกวง 🍲 ลด 1/วิ แบบ Siege */
const SIDE_TAG=true,FP_ROLE_ICON={tank:'🛡️',shooter:'🏹'};
/* v8.3.132 เจ้าของ 9 ธ.ค. (แผน docs/SIDE_MISSION_REWORK_PLAN.md §2): Hunger Rift = Rift Gate เฟสแรก
   เศษ Hunger 4 สีตามบท (C1 เหลือง · C2 แดง · C3 น้ำเงิน · Delve เขียว) · 60 เศษสีเดียว (เดิม 100 · v8.3.176) = หินสี 1 ก้อน · หน้า Event → เลือกสี → ด่านยาว 3 ชั้น (~8–10 นาที) + บอสยูนีค
   ภาพบอสชั่วคราว = บอสเดิมย้อมสี (รออาร์ตใหม่ทุกตัว) · หิน 🪨 เดิมยังใช้ Domain ได้ และ Domain รับหินสีได้ด้วย */
const GATE_ON=true,HFRAG_PER_STONE=60,GATE_LEN=3,GATE_MIN_DEPTH=5,GATE_BOSS_HP=1.5,GATE_REWARD={cur:3,box:1,sugar:2},
  HR_COLORS=[{k:'y',em:'🟡',name:'Honey',map:'Cracked Honey Fields',boss:'The Starving Honey Queen',theme:6,tint:0xffd34d,src:'Chapter 1',rule:'honey'},
    {k:'r',em:'🔴',name:'Chili',map:'Chili Furnace',boss:'The Chili Furnace Giant',theme:2,tint:0xff7a5a,src:'Chapter 2',rule:'lava'},
    {k:'b',em:'🔵',name:'Frost',map:'Sugar Ice Cave',boss:'The Frozen Jelly Snail',theme:3,tint:0x8fd0ff,src:'Chapter 3',rule:'shards'},
    {k:'g',em:'🟢',name:'Rot',map:'Rotting Root Woods',boss:'The Hungry Tree',theme:5,tint:0x9be36a,src:'the Root Hollow',rule:'roots'}],
  GATE_RULE={honey:{every:5,n:2,r:80,slow:.7,dur:7,txt:'Sticky honey pools slow you down'},lava:{every:6,n:3,r:80,txt:'Lava bursts erupt around you'},shards:{every:4.5,n:4,r:56,txt:'Ice shards rain from the ceiling'},roots:{every:7,n:2,r:66,root:1.4,txt:'Roots burst up and hold you in place'}};   // v8.3.131 เจ้าของ (โน้ต 9 ธ.ค.): ป้ายนับชิดขวา · ไอคอนบทบาทรูปปั้น Frozen Pantry
/* v8.3.108 เจ้าของ: ของตกพื้นใหม่ 4 ชิ้น (C2+ · ตุ๊กตาโกโก้ C3+) · จานคุณยายใหม่ 6 จาน (มีผลจนจบด่าน) · ของสวมใส่เปิดทันทีตอนเก็บ */
/* v8.3.161 เจ้าของ: การ์ดโลภ (บัพมอนแลกรางวัล) ตั้งแต่ C1-3 · ~1/4 ช่องสุดท้ายของการ์ดเลเวลอัพ · ซ้อนได้ 3 ใบ/ด่าน */
const GREED_P_LV=.02,GREED_SURE_LV=15;   // v8.3.165 เจ้าของ: โอกาสการ์ดโลภ = 25% + 2% ต่อเลเวลหลัง Lv2 · Lv15+ การันตี 1 ใบ/ด่าน ถ้ายังไม่เคยออก
const GREED_ON=true,GREED_FROM=2,GREED_P=.25,GREED_MAX=3,GREED_CARDS=[{id:'juicy',em:'🩸',name:'Juicy Foes',hp:.15,sugar:.25,desc:'Foes have +15% HP. Boss kill: +25% of this stage’s Sugar.'},{id:'boss',em:'👑',name:'Hungry Boss',bossHp:.25,bossDmg:.10,gear:1,desc:'Boss has +25% HP and +10% damage. Boss kill: +1 Gear box.'},{id:'feast',em:'🔥',name:'Elite Feast',eliteRate:.3,eliteDrop:2,desc:'Elites come 30% more often. Elite Gear drop chance ×2.'}];
/* v8.3.161 เจ้าของ: สัญญาต้องสาป ปลดหลังผ่าน Chapter 2 · ครั้งเดียวต่อด่าน ที่เลเวล 15 หรือฆ่ามินิบอสตัวแรก · เลือก 1 จาก 2 หรือข้าม */
const OATH_ON=true,OATH_UNLOCK=10,OATH_LV=15,OATH_CARDS=[{id:'glass',em:'🗡️',name:'Glass Oath',dmg:.4,hp:-.25,desc:'+40% damage. Max HP −25% for this stage.'},{id:'restless',em:'🌀',name:'Restless Oath',cd:-.25,desc:'Attacks and skills recharge 25% faster. You cannot heal this stage.'},{id:'greedy',em:'🧲',name:'Greedy Oath',pickup:1,sugar:.3,foeSpd:.15,desc:'+100% pickup range and +30% Sugar on boss kill. Foes move 15% faster.'}];
/* v8.3.161 เจ้าของ: ดาเมจโจมตีพื้นฐานของฮีโร่อื่นเท่า Strawberry (วัด DPS เป้าเดียว Lv1: Strawberry 10 · Taro 16 · Sesame 21 · Mint 31 · Yuzu 50 · Cocoa 62)
   ตัวคูณทั้งเส้น (ทุกเลเวล) · ตัวตีหมู่ยังได้เปรียบตอนเจอฝูง = เอกลักษณ์เดิม */
const HERO_BASIC_DMG={momo:1,mint:.55,cocoa:.16,taro:.64,yuzu:.2,sesame:.32};   // v8.3.164 เจ้าของ: Mint เวฟแรกตีไม่ตาย → .38→.55
/* v8.3.173 เจ้าของ: ช่วงต้นด่าน 3 ตัวที่อ่อน (วัด C1-3 เวฟ 1–2) ตีแรงขึ้นที่ Lv1 แล้วลดเป็นเส้นตรงจนเท่าเดิมที่ Lv10 · Sesame .47→.32 (แรงกว่าเพื่อน ~5 เท่า) */
/* v8.3.182 เจ้าของ (ชุด "อีกสักด่าน"): Golden Mochi = ไม่ได้เลเวล 30 วิ มอนทองโผล่ใกล้ตัว ฆ่าแล้วได้ EXP 1 เลเวล (≤3/ด่าน) · Unique โดน ≥10 ตัวใน 3 วิ = คืนคูลดาวน์ 25% (ครั้งเดียวต่อการกด) */
/* v8.3.203 เจ้าของ 24 ธ.ค.: Elite/มอนพิเศษใน Story ถึกขึ้นตาม Chapter (C1-1 เท่าเดิม) + BOSS_HP_PER_CARD ต่อเลเวลเหมือนบอส · ตัวที่คูณเลือดเองอยู่แล้วใช้ค่าที่มากกว่า (อย่างน้อย ELITE_BIG_MIN เท่าของ Elite) */
const ELITE_TOUGH=[1.3,2,2.5],ELITE_BIG_MIN=1.25;
/* v8.3.221 เจ้าของ 25 ธ.ค.: ท้ายด่านชิวเกินไป → มอนโตตามเรา (Story ตั้งแต่ C1-2 สำหรับ Elite · ตั้งแต่ Chapter 2 สำหรับที่เหลือ)
   Elite ทั่วไป/Rare/นักล่า Hunt: เลือด C1/C2/C3 และดาเมจ (Elite ของภารกิจรอง โจร และบอสไม่เปลี่ยน) · เลือดมอนตามเวฟ · มาตรความหิว (up = วิที่เลือดเกิน hi ติดกัน · ค่าต่อขั้น) · ฮีลส่วนที่เกินครึ่งหลอด */
const ELITE_UP={hp:[2,3,4],dmg:1.3,rareHp:6,rareDmg:1.5},HUNT_UP={hp:2,cap:4.5,dmg:2,cd:1.2};
/* v8.3.222 เจ้าของ: พื้นมีลูกเล่นประจำด่าน + จุดน่าแวะ · mob/mini/player = สัดส่วนเลือดเต็ม · period = รอบปะทุ/น้ำพัด (วิ) · comet = ดาวตกทุกกี่วิ
   v8.3.229 Chapter 2: ฝนน้ำหมัก · ฝักสปอร์ระเบิดต่อกัน · แอ่งน้ำผึ้ง · C2-4 สลับ 4 แบบตามเวฟ · รากหนาม
   v8.3.230 Chapter 3: ไฟลามพื้น · ผลไม้เน่าหล่นใส่ · คริสตัลยิงเศษแก้ว · แผ่นรูน · C3-5 แผ่นรูน 2 + กระแสพลัง 2 ('a+b' = สลับชนิดทีละจุด · as = ใช้กติกาของชนิดเดิม) */
const FLOOR_KIND={0:'acid',1:'stream',2:'vent',3:'ice',4:'comet',5:'rain',6:'pod',7:'honey',8:['pod','honey','rain','ice'],9:'thorn',10:'fire',11:'fruit',12:'crystal',13:'rune',14:'seal+flow'},FLOOR={n:4,mob:.3,mini:.02,player:.04,warn:1,again:3,freeze:1.6,period:[4.6,6.2],comet:[8,11],near:[210,560],ahead:[380,640],far:950,stream:{len:560,w:130,t:2.4,player:90,mob:170},pod:{n:3,gap:92,wake:120,chain:.3,grow:6,space:330},honey:{mob:.5,elite:.75},rain:[70,430],fruit:[0,280],fire:{n:4,gap:84,burn:2.6,grow:5},crystal:{n:8,speed:420,reach:300,hit:26},rune:{step:54,grow:6}};
const FLOOR_LOOK={acid:{key:'fl_acid',r:82,col:0xb6d63c,warn:0xd8ff4a,txt:'🟢 Dissolved',title:'🟢 Acid pools',desc:'Lure monsters through the acid — it does not hurt you'},
  stream:{key:'drain_grate',bed:'fl_stream',r:60,col:0x5fdcf5,warn:0xffe27a,txt:'🌊 Swept',title:'🌊 Rushing drains',desc:'When a channel flashes, a surge sweeps everyone along'},
  vent:{key:'fl_vent',r:80,col:0xff6a2a,warn:0xff4a2a,txt:'🔥 Roasted',title:'🌋 Lava vents',desc:'They erupt on a beat — lure the swarm in, then step away'},
  ice:{key:'fl_ice',r:90,col:0x9fe6ff,warn:0x9fe6ff,txt:'❄️ Frozen',title:'❄️ Ice patches',desc:'Monsters freeze on them — but they slow you down too'},
  comet:{key:'fl_crater',drop:'biome_sweet_bomb',em:'☄️',r:92,col:0xffd166,warn:0xffd166,txt:'☄️ Crushed',title:'☄️ Sugar comets',desc:'Stand in the bright ring as one lands for a Sugar Rush'},
  rain:{key:'fl_brew',drop:'biome_sour_drip',em:'💧',r:76,col:0xbfe06a,warn:0xe6ff7a,txt:'💧 Soaked',title:'🌧️ Ferment rain',desc:'Heavy drops fall on a beat — leave the ring, let the swarm walk in'},
  pod:{key:'fl_mycel',pod:'fl_pod',fx:'vfx_b07_spore_mortar',r:78,col:0xb48cff,warn:0xd9b0ff,txt:'🟣 Popped',title:'🟣 Spore pods',desc:'Walk close to light a pod, then step back — the whole cluster pops in a chain'},
  honey:{key:'fl_honey',r:92,col:0xffc24a,warn:0xffc24a,txt:'🍯 Stuck',title:'🍯 Honey pools',desc:'Monsters get stuck and hurt in the honey — it slows you down too'},
  thorn:{key:'fl_root',fx:'fl_thorn',r:78,col:0xd59ac0,warn:0xff8fb8,txt:'🌿 Pierced',title:'🌿 Thorn roots',desc:'The roots tremble, then stab upward — lead the swarm over them'},
  fire:{key:'fl_tinder',flame:'st_burn',fx:'vfx815_b11_impact',r:62,col:0xff8a3a,warn:0xffa04a,txt:'🔥 Scorched',title:'🔥 Creeping fire',desc:'Dry patches catch fire one after another — draw the swarm across the line'},
  fruit:{key:'fl_rot',drop:'dec_c32_hollow_apple',em:'🍎',fx:'tw95_fruit_splat',fw:1.1,r:84,col:0xff7a6a,warn:0xffb09a,txt:'🍎 Splatted',title:'🍎 Rotten windfall',desc:'Rotten fruit drops where you stand — move, and let the swarm take the hit'},
  crystal:{key:'fl_crystal',shard:'fl_shard',r:58,col:0x9ff4ee,warn:0xb8fff8,txt:'💠 Shredded',title:'💠 Singing crystals',desc:'They hum, then fire glass in eight lines — stand between the lines'},
  rune:{key:'fl_rune',fx:'vfx815_b14_impact',r:105,col:0xffcf5c,warn:0xffd76a,txt:'✨ Blasted',title:'✨ Rune plates',desc:'Step on a plate to arm it, then run — it blows up one second later'},
  seal:{as:'rune',key:'fl_seal',fx:'vfx815_b15_impact',r:105,col:0xe2a0ff,warn:0xffd76a,txt:'✨ Blasted'},
  flow:{as:'stream',key:'dec_c35_gold_root',bed:'fl_flow',r:60,col:0xffe0a0,warn:0xffe27a,txt:'🌊 Swept'},
  'seal+flow':{title:'👑 Runes and currents',desc:'Let a surge carry the swarm onto a plate, then arm it'}};
const POI={plan:{0:[['jar','xp']],1:[['jar','heart']],3:[['nest'],['jar','item']]},delay:6,dist:[430,680],jars:3,orbs:6,nestFrom:1,mobs:8,wake:300,arrow:1000};
const POI_LOOK={jar:{r:74,col:0xff9ec4,call:'🍯 Jam jars nearby'},nest:{r:105,col:0xffb04a,call:'🎁 A guarded nest nearby'}};
const STORY_WAVE_HP=[1,1.1,1.3,1.6,1.9,2.2,2.5];
const HUNGER={stage:6/* เริ่ม C2-2 · C2-1 มีเลือดมอนตามเวฟ + Elite ×3 ใหม่พร้อมกันอยู่แล้ว */,max:5,ramp:{6:3,7:4}/* Easy: C2-2 สูงสุด 3 ขั้น C2-3 4 ขั้น แล้วค่อยเต็ม 5 · Medium/Hard เต็ม 5 ทุกด่าน */,up:12,hi:.6,lo:.35,downEvery:5,dmg:.15,spd:.04,spawn:.1,sugar:.05,heal:.6,healFrom:.5};
/* ความหิวเต็ม 5 ขั้นครบ 10 วิ → Elite ตะกละ 1 ตัว · ล้มใน 25 วิ = ความหิวเหลือ 2 ขั้น + Sugar · ไม่ทัน = กลายเป็น Elite ธรรมดา ตัวใหม่มาอีกใน 30 วิ (ตัวเลข AI เลือก) */
const HUNGER_HERALD={after:10,sec:25,again:30,to:2,sugar:[0,15,25],spd:1.5};
const GOLD_MOCHI_AFTER=30,GOLD_MOCHI_MAX=3,UQ_CROWD_N=10,UQ_CROWD_SEC=3,UQ_CROWD_CD=.25;
const HERO_EARLY_DMG={mint:1.8,momo:1.5,taro:1.5},HERO_EARLY_LV=10;
function heroEarlyMul(ch,lv){ const m=(typeof HERO_EARLY_DMG!=='undefined'&&HERO_EARLY_DMG[ch])||1; return 1+(m-1)*Math.max(0,Math.min(1,(HERO_EARLY_LV-Math.max(1,lv||1))/(HERO_EARLY_LV-1))); }
function heroBasicMul(ch,lv){ return ((typeof HERO_BASIC_DMG!=='undefined'&&HERO_BASIC_DMG[ch])||1)*(lv?heroEarlyMul(ch,lv):1); }
const FIELD_ITEM_FROM=1;   /* v8.3.165 เจ้าของ: ดรอปน้อยไป → ลัง 6→10% · Elite 20→30% · เว้น 40→25 วิ (FIELD_ITEM_DROP) */   /* v8.3.161 เจ้าของ: ไอเทมสนามตกตั้งแต่ C1-2 ขึ้นไป (เดิมปลดตาม Chapter 2/3) */
const FIELD_ITEMS=[{k:'dango',em:'🍡',name:'Dango Bomb',ch:2,c:0xff9ec4},{k:'jelly',em:'🧊',name:'Jelly Freeze',ch:2,c:0x9fe8ff},{k:'tornado',em:'🌀',name:'Sugar Tornado',ch:2,c:0xffe08a},{k:'decoy',em:'🍫',name:'Cocoa Decoy',ch:3,c:0xd09a6a}];
const FIELD_ITEM_DROP={crate:.1,elite:.3,gap:25},FIELD_ITEM_FX={dangoPct:1,dangoElite:.5,dangoMini:.25,dangoBoss:.1,freeze:3,freezeBoss:.8,tornadoT:8,tornadoR:260,decoyT:6,decoyR:400};
const POWER_SCALES_ENEMY=false;   // v8.3.114 เจ้าของ: พลังผู้เล่นไม่ปรับความยากมอน
/* v8.3.209 เจ้าของ 24 ธ.ค.: เปิดกล่อง/วงล้อ/ความสะใจ — ฆ่ารวดเดียว [จำนวน, ข้อความ, สี] ใน MULTI_WIN วิ เว้น MULTI_CD วิ · ของดีกระแทกจอ (ms) */
/* v8.3.210 เจ้าของ 24 ธ.ค.: ทุบหีบ 3 ที (ไม่แตะ 1.2 วิ = ทุบให้เอง) · พลิกล็อก Epic/Legend 25% (+0.8 วิ · พลิกขึ้นเท่านั้น ผลสุ่มเท่าเดิม) · เงาปริศนา 0.6 วิ */
const SWEET_HEAL=.002;   /* v8.3.212 เจ้าของ: Sweet Infusion ฮีล 0.5% → 0.2% HP ต่อ 0.3 วิที่ตีโดน (ไม่มีขั้นต่ำแล้ว) */
/* v8.3.213 เจ้าของ 24 ธ.ค.: ของประจำภารกิจรอง 8 แบบ · เศษ CHARM_PER → เครื่องราง 1 (ใช้ก่อนเข้าด่าน Story ได้ครั้งละ 1) · เศษต่อครั้งตามระดับง่าย/กลาง/ยาก · หน้าใช้เปิดหลังผ่าน C1-5 · ไม่มีใบไหนเพิ่มดาเมจ */
/* v8.3.214 เจ้าของ 24 ธ.ค.: Mayhem Finale ของภารกิจรองใน Story · ฝูงท้าย 80 ตัว (HP 1) → ภาพช้า → ระเบิดตามธีม · ธรรมดาตายทั้งจอ Elite −30% บอส/มินิบอสไม่โดน */
const FIN_HORDE=80,FIN_BATCH=40,FIN_SLOW=600,FIN_ELITE=.3,FIN_MID_R=320,FIN_LAST=6,FIN_XP=.5;
/* v8.3.231 เจ้าของ: Light the Mirror Path → "โลกในกระจก" (Mirror World) · เดินเข้ากระจก = ด่านเป็นแก้ว 20 วิ · ร่างสะท้อนช่วยสู้ 50% · มอนตายแล้วแตกใส่ข้างๆ 35% (Elite 3% · บอสไม่โดน) · เงากระจก 3 ตัว · เงาดำของฮีโร่แบบ Rogue Exile สุ่มความเก่งและของดรอป */
const MW={sec:20,near:74,ally:.5,allyCd:.45,allyR:420,mob:.35,elite:.03,r:95,again:.25,perTick:4,shades:3,shadeAt:[1,4,7],shadowAt:2.5,col:0x7fb6ea,floor:0x4f6fd0};
/* w = น้ำหนักสุ่มดาว · hp/dmg = เท่าของ Elite ด่านนั้น · n = ของที่ดรอป · sk = จำนวนท่า · afx = ม็อด Elite */
const MW_SHADOW=[{w:30,hp:.7,dmg:.8,n:1,sk:1,afx:0},{w:30,hp:1.1,dmg:1,n:2,sk:1,afx:0},{w:22,hp:1.7,dmg:1.2,n:3,sk:2,afx:1},{w:13,hp:2.4,dmg:1.4,n:4,sk:2,afx:1},{w:5,hp:3.2,dmg:1.7,n:6,sk:3,afx:2}],MW_SHADOW_RND=.15,MW_SHADOW_SPD=[62,108],MW_DROP=[['gear',.35],['cur',.35],['sugar',.3]],MW_STAR_COL=[0xc9c4d8,0x8fe0a0,0x6fb6ff,0xc98cff,0xffc34d];
/* สกิลของเงา = ท่าของฮีโร่ตัวนั้น · t: fan กระสุนพัด · line ลำแสงตามแนวเตือน · zone วงเตือนแล้วระเบิด · dash พุ่งทุบ · big = วงเดียวใหญ่ */
const MW_KIT={
  momo:[{n:'Berry Shotgun',t:'fan',fx:'bpx_momo810_seed',s:64},{n:'Sniper Shot',t:'line',fx:'bpx_momo810_blast',hit:'bpx_momo810_sniperhit'},{n:'Seed Burst',t:'zone',fx:'bpx_momo810_seedpop'}],
  mint:[{n:'Ice Shards',t:'fan',fx:'bpx_mint819_shard',s:62},{n:'Frost Lance',t:'line',fx:'bpx_mint819_lance',hit:'bpx_mint819_blast'},{n:'Hailstorm',t:'zone',fx:'bpx_mint_hail'}],
  cocoa:[{n:'Shadow Fists',t:'fan',fx:'bpx_cocoa810_shadowfist',s:78},{n:'Dash Slam',t:'dash',fx:'bpx_cocoa810_shockwave'},{n:'Titan Slam',t:'zone',big:1,fx:'bpx_cocoa810_slam'}],
  taro:[{n:'Spark Volley',t:'fan',fx:'bpx_taro810_spark',s:70},{n:'Rift Bolt',t:'line',fx:'bpx_taro810_bolt',hit:'bpx_taro810_burst'},{n:'Thunder Strikes',t:'zone',fx:'bpx_taro810_strike'}],
  yuzu:[{n:'Arrow Volley',t:'fan',fx:'bpx_yuzu810_arrow',s:74},{n:'Piercing Arrow',t:'line',fx:'bpx_yuzu810_pierce',hit:'bpx_yuzu810_fire'},{n:'Citrus Comet',t:'zone',big:1,fx:'bpx_yuzu810_comet'}],
  sesame:[{n:'Rune Orbs',t:'fan',fx:'ses_orb_p',s:34},{n:'Sunlance',t:'line',fx:'ses_cast_ppm',hit:'ses_cast_pmb'},{n:'Rune Burst',t:'zone',fx:'ses_cast_ppp'}]};
/* cd = พักระหว่างสกิลตามดาว · shots/zones = จำนวนตามดาว · dmg = สัดส่วนของดาเมจเงา · tele = เวลาเตือน (ms) */
const MW_CAST={cd:[3,2.8,2.5,2.3,2.1],shots:[3,3,4,5,5],zones:[1,2,3,3,4],fan:.6,line:.9,zone:.8,tele:760,r:62,big:105,lineH:46,lineL:460,tint:0xb58cff,warn:0xd46bff};
/* ภาพ: aura = แผ่นเปลว (0 ไม่มี) · w = ขนาดเปลว · a = ความเข้ม · ghost = เงาตามหลัง · pulse = คลื่นใต้เท้า */
const MW_LOOK=[{aura:0,w:0,a:0},{aura:1,w:120,a:.75},{aura:2,w:145,a:.8,ghost:1},{aura:2,w:180,a:.95,ghost:1,pulse:1.4},{aura:3,w:225,a:1,ghost:1,pulse:.9}];
const FIN_FX={hungerHerald:{c:0xb36bff,slam:'GATES SHATTERED'},hungersMouth:{c:0xc07bff,slam:'MOUTH IMPLODED'},grandmasPot:{c:0xff8a3c,slam:'SOUP’S UP'},frozenPantry:{c:0x9fe0ff,slam:'ALL SHATTERED'},grandmasGolem:{c:0xffb46b,slam:'MONSTER SMASH'},
  hunt:{c:0xff5a6a,slam:'THREAT DOWN'},capture:{c:0xc58bff,slam:'CRACK ERUPTED'},cleanAir:{c:0xe8f6ff,slam:'FLAVOUR BACK'},seasonCycle:{c:0xff9dc4,slam:'FOUR SEASONS'},shakeTrees:{c:0x9cff6b,slam:'FRUIT BOMB'},mirrorPath:{c:0xbfe8ff,slam:'WORLD SHATTERED'},purge:{c:0xffe6a0,slam:'PURE LIGHT'},defendNectar:{c:0xff8fb5,slam:'FULL BLOOM'},vaultAltar:{c:0xffd166,slam:'JACKPOT'}};   /* v8.3.215 ครบทุกภารกิจรอง */
const CHARM_PER=20,CHARM_GAIN=[5,7,10],CHARM_OPEN=5,CHARM_FX={elite:1.5,golem:2,sugar:.3,box:1.5,heal:.3,healAt:.25};
const CHARMS=[
  {k:'herald',m:'hungerHerald',fem:'📯',frag:'Horn Shard',em:'📯',name:'Herald’s Horn',desc:'Elites appear 50% more often'},
  {k:'pot',m:'grandmasPot',fem:'🌶️',frag:'Spice Pinch',em:'🍲',name:'Spice Jar',desc:'Start with 1 of Grandma’s dishes'},
  {k:'golem',m:'grandmasGolem',fem:'🗿',frag:'Dough Crumb',em:'🗿',name:'Monster Dough',desc:'Start with 2 Rare monster parts'},
  {k:'fog',m:'cleanAir',fem:'🫧',frag:'Fog Drop',em:'🧴',name:'Bottled Fog',desc:'Clear the stage: +30% of its Sugar'},
  {k:'trees',m:'shakeTrees',fem:'🌰',frag:'Golden Seed',em:'🌳',name:'Seed Pouch',desc:'Gear boxes drop 50% more often'},
  {k:'mirror',m:'mirrorPath',fem:'🔮',frag:'Mirror Shard',em:'💠',name:'Mirror Charm',desc:'Clear the stage: +1 gear box'},
  {k:'vault',m:'vaultAltar',fem:'🗝️',frag:'Key Piece',em:'🔑',name:'Vault Key',desc:'Clear the stage: +1 Epic or better box'},
  {k:'nectar',m:'purge',fem:'🌸',frag:'Nectar Drop',em:'🍯',name:'Nectar Vial',desc:'Heal 30% once when HP falls below 25%'}
];
const CHEST_HITS=3,CHEST_AUTO_MS=1200,CHEST_FLIP=.25,CHEST_FLIP_MS=800,CHEST_SIL_MS=600,CHEST_DROP_MS=620,CHEST_COL={common:0x8bd3a0,rare:0xffcf5a,epic:0xc9a3ff,legend:0xff8f3a};
const MULTI_KILL=[[15,'GREAT!',0xffe27a],[30,'AMAZING!',0xff9ad0],[50,'MOCHI MAYHEM!',0xff7a4a]],MULTI_WIN=1.5,MULTI_CD=8,LOOT_SLAM_MS={epic:700,legend:1000},KILL_ZOOM={elite:.03,mini:.05};
const GP_DISH_FX={teaSpd:1.2,teaT:20,lootMul:1.5,stewHp:.15,threads:2,curryDmg:.2,brothHeal:.4,shield:3,crumbs:5},GEAR_OPEN_NOW=true;
// v8.3.10 เจ้าของ: ภารกิจแทรกโผล่เฉพาะที่เคยเจอ · home = ด่านที่ภารกิจเต็มอยู่ (C1-2 Hunger’s Mouth · C1-3 Grandma’s Pot · C1-4 Frozen Pantry)
const C1_SIDE_EVENTS=[
  {name:'Hunger Herald',home:0,mission:'hungerHerald',half:true,key:'hh_gate',icon:'📯',color:0xff8fb1,types:['fast','basic','basic','dasher'],reward:22},
  {name:'Hunger’s Mouth',home:1,mission:'hungersMouth',half:true,key:'hm_hand',icon:'✦',color:0xbc89ff,types:['fast','fast','dasher'],reward:24},
  {name:'Grandma’s Pot',home:2,mission:'grandmasPot',half:true,key:'gp_pot',icon:'♨',color:0xffcd88,types:['basic','fast'],hold:7,reward:26},
  {name:'Frozen Pantry',home:3,mission:'frozenPantry',half:true,key:'fp_jar',icon:'❄',color:0x9fe0ff,types:['tank','basic','basic'],reward:28},
  {name:'Patchwork Monster',home:4,key:'gg_oven',icon:'🗿',color:0xf2b06b,types:['tank','tank','fast'],reward:30,g2:true}   // v8.3.27 = เตาโกเลมแบบใหม่ (Metamorph)
];
/* v8.3.24 เจ้าของ: ภารกิจรอง C2–C3 = ภารกิจเต็มเดิม เดินไปเหยียบวัตถุ = เริ่ม (ระบบ side mission) · home = ด่านที่เจอครั้งแรก · generic = สุ่มได้ทุกด่านหลังจากนั้น
   Escort the Wisp = ภารกิจเฉพาะด่าน C2-1 (มีวัตถุในด่านนี้เท่านั้น) */
/* v8.3.30 เจ้าของ 27 พ.ย.: ภารกิจรอง C1 = ภารกิจฉบับเต็ม หาร 2 (เวลา + เป้า/จำนวน) · Golem ยังเป็นเตาแบบใหม่ */
const C1_SIDE_HALF=.5;
/* v8.3.31 เจ้าของ 27 พ.ย.: ปิด Boss Rage ทุกโหมด (บอสไม่ถึก/แรงขึ้นตามจำนวนมอนที่ฆ่า) · รางวัลบอสใช้ระดับ Normal */
const BOSS_RAGE_ON=false;
/* v8.3.31 เจ้าของ 27 พ.ย.: เอาเสียง Ambient ด่าน/บอสออกทั้งหมด (ฟังเป็น noise) */
const STAGE_AMBIENT_ON=false;
/* v8.3.32 เจ้าของ 27 พ.ย.: บอส/มินิบอส Story ไม่เร่งคูลดาวน์ท่า (เดิม ×1.45 บอส · ×1.3 มินิ · เลือด <30% ×1.2) · Delve/Rift คงเดิม */
const STORY_BOSS_AGGRO=1;
const DELVE_AGGRO_STEP=.05,DELVE_AGGRO_MAX=1.6;
/* v8.3.34 เจ้าของ 27 พ.ย. (แผน E+B อนุมัติ): Mochi Garden แทน Expedition · ส่งฮีโร่ 1–3 ตัวเดินเก็บของ 1/4/8 ชม. (ออฟไลน์ก็เดิน) · 3 เขต (ฉาก Patrol ใบ 70)
   ฮีโร่ +15%/ตัว · ทริป 8 ชม.+ +10% · กล่อง Gear 8%/ชม. · โปสการ์ด 15%/ชม. · โมจิผู้ช่วย 15 ตัว (ผ่านด่าน Story ละตัว) ช่อง 2 ต่อเขต · แคมป์ 5 เลเวล */
const ENDGAME_SLOT_ON=true;   /* v8.3.243 เจ้าของ: ย้าย Delve ไปหน้า Event · ช่อง ENDGAME (Lobby + การ์ดหน้า Chapter) ปิดไว้รอ Endgame ใหม่ docs/NIGHTMARE_DESIGN.md */
const GARDEN_ON=true;
const GARDEN_ZONES=[{id:'pantry',name:'Pantry Path',em:'🍓',ch:0,open:5,sugar:60,cream:.5},{id:'ferment',name:'Ferment Garden',em:'🌺',ch:1,open:10,sugar:100,cream:1},{id:'grove',name:'Seed Grove',em:'🌟',ch:2,open:15,sugar:150,cream:1.5}];
const GARDEN_TRIP_H=[1,4,8],GARDEN_HERO_BONUS=.15,GARDEN_LONG_BONUS=.1,GARDEN_BOX_P=.08,GARDEN_CARD_P=.15,GARDEN_SLOTS=2;
const GARDEN_CAMP=[{lv:1,bonus:0},{lv:2,cost:500,bonus:.1},{lv:3,cost:1500,bonus:.2,slots:3},{lv:4,cost:4000,bonus:.3},{lv:5,cost:10000,bonus:.45,long:12}];
const GARDEN_HELPER_XP=[0,10,30,60,100],GARDEN_TRAITS=[{k:'sugar',em:'🍬',name:'Sugar',v:.05},{k:'cream',em:'🟢',name:'Twist Cream',v:.05},{k:'box',em:'🎁',name:'Gear box',v:.02},{k:'card',em:'💌',name:'Postcard',v:.05}];
const GARDEN_HELPERS=['Pip','Bun','Dango','Kiki','Puff','Momi','Tofu','Sakura','Nori','Yomo','Ume','Kuri','Hana','Kinako','Mame'].map((name,i)=>({id:'h'+i,name,stage:i,trait:GARDEN_TRAITS[i%4]}));
const GARDEN_CARDS=['Ruby naps in a teacup','Grandma’s old recipe tin','A sugar ant parade','Moonlit berry patch','The singing kettle','Frosting footprints','A lost mitten of Mint','Cocoa’s secret training spot','Taro chasing fireflies','Yuzu’s lemon boat','Sesame reading by candle','The first seed sprouts'].map((t,i)=>({id:'c'+i,t}));   // v8.3.33 เจ้าของ: ความดุบอส Delve ชั้น 1 = ×1.0 · +0.05/ชั้น · สูงสุด ×1.6 (ชั้น 13+)
/* v8.3.32 เจ้าของ: วง Glacier Bloom ของ Mint (กด Unique ค้าง) ย่อทั้งภาพและวงตี ×0.7 */
const MINT_BLOOM_SCALE=.7;
const C1_POT_R=95;   // v8.3.25 เจ้าของ: วง Grandma’s Pot ใหญ่ขึ้น (เดิม 58)
/* v8.3.273 เจ้าของ 29 ธ.ค.: Patchwork Monster (แทน Golem ของ v8.3.27) · ชิ้นส่วน 6 ช่อง × 7 ตระกูล × 3 ระดับ · โค้ดท่า/ภาพอยู่ที่ src/29-game-kitchen-monster.js
   ดรอป: มอน 5% ชิ้นธรรมดา · มินิบอส Rare 2 · บอส Epic 3 · 70% ตระกูลของด่าน 30% ตระกูลอื่น · ถุง 18 ชิ้น เก็บข้ามด่าน · แผงอบเปิดเองเมื่อมีครบ G2_ASK ช่อง
   minion = ลูกน้องที่ช่องหัวใจเรียก · fx = ผลเสริมที่ตระกูลใส่ให้ท่าของช่องนั้น */
const G2_KINDS=[{k:'ant',em:'🐜',name:'Ant',fx:'acid puddle',minion:'shooter',c:0x9dff45},{k:'drain',em:'🌀',name:'Drain',fx:'slows you',minion:'fast',c:0x72e8d1},{k:'chili',em:'🌶️',name:'Chili',fx:'fire pool',minion:'dasher',c:0xff8a5a},{k:'frost',em:'❄️',name:'Frost',fx:'ice shards',minion:'tank',c:0x9fe0ff},{k:'oven',em:'🔥',name:'Oven',fx:'bigger hits',minion:'basic',c:0xd59cff},{k:'garden',em:'🍄',name:'Garden',fx:'sprouts a foe',minion:'fast',c:0xb5d957},{k:'ash',em:'🌾',name:'Ash',fx:'hits twice',minion:'dasher',c:0xffb070}];
const G2_TIERS=['','Common','Rare','Epic'],G2_DROP_MOB=.05,G2_SLOTS=6,G2_MAX_INV=18,G2_PICK_R=40,G2_PICK_LIFE=30,G2_ASK=4;
const C2_SIDE_MISSIONS=[
  {g2:true,home:5,generic:true,mission:'',key:'gg_oven',icon:'🗿',color:0xf2b06b,name:'Patchwork Monster'},
  {mission:'vaultAltar',home:13,key:'ult_altar',icon:'🗝️',color:0xff8fb0},
  {mission:'purge',home:5,key:'mo96_escort',icon:'🕯️',color:0xffe08a},
  {mission:'hunt',home:5,generic:true,key:'mo96_hunt',icon:'🎯',color:0xff8a5a},
  {mission:'capture',home:5,generic:true,key:'mo96_crack',icon:'🕳️',color:0xb48cff},
  {mission:'cleanAir',home:6,key:'mo96_fog_wisp',icon:'🫧',color:0x9fe0c0},
  {mission:'shakeTrees',home:11,key:'msn71_tree',icon:'🌳',color:0xc9e07a},
  {mission:'mirrorPath',home:12,key:'cs105_mirror_obj',icon:'🔮',color:0x9fe0ff}   /* v8.3.236 ตัด Defend Nectar (C3-5) */
];
/* v8.3.12 เจ้าของ: ภารกิจหลัก C1 = สถานการณ์การต่อสู้ทุกเวฟ (เวฟ 1,2,4,5 · เวฟ 3 = มินิบอส) · pattern = รูปแบบศัตรู · goal = เป้าโบนัส EXP
   goal 'leader' = ล้มหัวหน้า · 'pack' = ล้มทั้งกลุ่มภายใน C1_SIT_SEC · 'dodge' = ไม่โดนพื้นอันตรายจนจบ */
/* v8.3.83 เจ้าของ 3 ธ.ค.: ยุบกองประจำด่าน 60 อันเป็นการ์ดละท่าเข้ากองกลาง SIT_POOL · ตารางนี้เหลือแค่ "ท่าประจำด่าน" (น้ำหนักสุ่ม ×SIT_STAGE_THEME_MUL ในด่านนั้น) */
const SIT_STAGE_THEME=[
  ['Ambush','Fortress','Barrage','Stampede'],['Pincer','Commander','Hazard Shift','Last Stand'],['Hunter Pack','Barrage','Fortress','Stampede'],['Commander','Fortress','Hazard Shift','Pincer'],['Commander','Barrage','Hazard Shift','Last Stand'],
  ['Ambush','Splitters','Hazard Shift','Last Stand'],['Spore Bloom','Pincer','Commander'],['Splitters','Stampede','Elite Duo','Last Stand'],['Pincer','Fortress','Elite Duo','Hazard Shift'],['Ambush','Fortress','Last Stand'],
  ['Sniper Nest','Shield Carrier','Shrinking Arena'],['Ambush','Splitters','Sniper Nest','Stampede'],['Sniper Nest','Shield Carrier','Shrinking Arena'],['Shield Carrier','Fortress','Elite Duo'],['Commander','Sniper Nest','Shrinking Arena','Last Stand']
];
const SIT_STAGE_THEME_MUL=2,SIT_C1_HIGH_MUL=.5,SIT_FIRST_ID='ambush',SIT_FIRST_ARC={span:Math.PI*.55,name:'First Pack',hint:'They come from one side — back away and keep hitting'};   /* C1-1 Easy เวฟแรกมาจากด้านเดียว · Medium/Hard ยังล้อมวง */ const GUARD_OPEN={wind:220,sec:2,bumpCd:1.1};   /* มินิบอส C1-1: หลบพุ่งพ้น = มึน 2 วิ ดาเมจ +25% */

const C1_SIT_SEC=20,C1_SIT_XP=.5;
const C1_SIT_EMOJI={Ambush:'🕳️',Fortress:'🛡️',Barrage:'🎯',Stampede:'💨',Pincer:'↔️',Commander:'👑','Hazard Shift':'⚠️','Last Stand':'🔥','Hunter Pack':'🐺','Spore Bloom':'🍄','Splitters':'🫧','Sniper Nest':'🏹','Shield Carrier':'🛡️','Elite Duo':'👥','Shrinking Arena':'⭕','Root Lure':'🐛',Crossfire:'✚','Shield Wall':'🧱',Spiral:'🌀','Sniper Line':'🎯','Dasher Wave':'⚡','Twin Flanks':'⚔️','Boiling Floor':'🫧',Juggernaut:'🦏','Mortar Rain':'☄️','Box-In':'📦',Relay:'🏃','Healer Cult':'💚','Mirror Squad':'🪞',Minefield:'💣','Blitz Rush':'🔺','Hot Potato':'🥔','Syrup Floor':'🍯','Giant & Tiny':'🐘','Red Light':'🚦','Pinata Parade':'🪅','Golden Caravan':'🛒','Blessing Circle':'✨','Secret Ingredient':'🍯','Elite Triumvirate':'👑','Rift Tear':'🌀','Secret Feast':'🍽️','Rainbow Stampede':'🌈','Rift Overdrive':'⚡','Vault Guard':'🗝️',Starfall:'🌠'};
/* v8.3.71 Phase 2: Combat Situation Rarity Weight system + 15 Common + 5 Weird situations (Rare/Mythic pool expands in Phase 3) */
/* v8.3.83 เจ้าของ: 5 เทียร์แบบไอเทม Common→Rare→Epic→Legend→Mythic · น้ำหนัก 60/25/10/4/1 · C1 (ด่าน 1–5) Epic ขึ้นไป ×SIT_C1_HIGH_MUL · รางวัล Sugar/XP ต่อเทียร์ = AI ตั้ง */
const SIT_RARITY_WEIGHT={common:60,rare:25,epic:10,legend:4,mythic:1};
const SIT_RARITY_META={
  common:{label:'',col:'#ffe9bd',bar:0xffd166,xpMul:1,sugar:0},
  rare:{label:'✦ Rare',col:'#ffcf5a',bar:0xffcf5a,xpMul:1.25,sugar:12},
  epic:{label:'💜 Epic',col:'#c9a3ff',bar:0xc9a3ff,xpMul:1.5,sugar:22},
  legend:{label:'🔥 Legend',col:'#ff8f3a',bar:0xff8f3a,xpMul:2.0,sugar:40},
  mythic:{label:'🌟 Mythic',col:'#ff5d8f',bar:0xff5d8f,xpMul:2.5,sugar:60}
};
const SIT_POOL=[
  // v8.3.83 การ์ดจากกองประจำด่านเดิม (ยุบเป็นการ์ดละท่า)
  {id:'ambush',name:'Ambush',pattern:'Ambush',rarity:'common',goal:'pack',hint:'Monsters burst out all around you — break out of the ring'},
  {id:'fortress',name:'Fortress',pattern:'Fortress',rarity:'common',goal:'pack',hint:'Shields in front, shooters behind — go around the line'},
  {id:'barrage',name:'Barrage',pattern:'Barrage',rarity:'common',goal:'pack',hint:'Shooters fire from range — close in and take them out'},
  {id:'stampede',name:'Stampede',pattern:'Stampede',rarity:'common',goal:'pack',hint:'A pack charges in a line — dash through the gap'},
  {id:'pincer',name:'Pincer',pattern:'Pincer',rarity:'common',goal:'pack',hint:'They close in from both sides — break out to one side'},
  {id:'commander',name:'Commander',pattern:'Commander',rarity:'common',goal:'leader',hint:'The commander speeds up its pack — defeat it first'},
  {id:'hazard_shift',name:'Hazard Shift',pattern:'Hazard Shift',rarity:'common',goal:'dodge',hint:'Hazards drift across the floor — keep moving'},
  {id:'hunter_pack',name:'Hunter Pack',pattern:'Hunter Pack',rarity:'common',goal:'pack',hint:'Fast hunters chase you — turn and fight, don’t run straight'},
  {id:'last_stand',name:'Last Stand',pattern:'Last Stand',rarity:'common',goal:'pack',hint:'A flood of monsters — stay at the edge of the crowd'},
  {id:'spore_bloom',name:'Spore Bloom',pattern:'Spore Bloom',rarity:'rare',goal:'pack',hint:'Fallen monsters burst after 2 seconds — lure the pack into the blast'},
  {id:'splitters',name:'Splitters',pattern:'Splitters',rarity:'rare',goal:'pack',hint:'Big blobs split in two when they pop — finish the small ones too'},
  {id:'elite_duo',name:'Elite Duo',pattern:'Elite Duo',rarity:'rare',goal:'pack',hint:'Two elites guard each other when close — pull them apart'},
  {id:'sniper_nest',name:'Sniper Nest',pattern:'Sniper Nest',rarity:'rare',goal:'pack',hint:'Snipers hide behind a thorn wall — go around it, don’t touch it'},
  {id:'shield_carrier',name:'Shield Carrier',pattern:'Shield Carrier',rarity:'rare',goal:'leader',hint:'The carrier shields its pack — break the carrier first'},
  {id:'shrinking_arena',name:'Shrinking Arena',pattern:'Shrinking Arena',rarity:'rare',goal:'pack',hint:'The safe ground shrinks — clear the pack before it closes'},
  // 15 Common Combat Situations
  {id:'crossfire',name:'Crossfire Alley',pattern:'Crossfire',rarity:'common',goal:'pack',hint:'Shooters line up on two sides — cut across one flank first'},
  {id:'shield_wall',name:'Shield Wall',pattern:'Shield Wall',rarity:'common',goal:'pack',hint:'Heavy tanks march in a wall — flank behind their shields'},
  {id:'spiral_swarm',name:'Vortex Swarm',pattern:'Spiral',rarity:'common',goal:'pack',hint:'Fast monsters spiral inward — break the ring before it closes'},
  {id:'sniper_line',name:'Sniper Line',pattern:'Sniper Line',rarity:'common',goal:'pack',hint:'Snipers form a firing line — close the gap fast'},
  {id:'dasher_wave',name:'Leapfrogs',pattern:'Dasher Wave',rarity:'common',goal:'pack',hint:'Dashers leap from every angle — sidestep and punish them'},
  {id:'twin_flanks',name:'Twin Flanks',pattern:'Twin Flanks',rarity:'common',goal:'pack',hint:'Two squads pinch from diagonal corners — clear one side first'},
  {id:'boiling_floor',name:'Boiling Floor',pattern:'Boiling Floor',rarity:'common',goal:'dodge',hint:'Bubbling rings erupt under your feet — keep moving until they cool'},
  {id:'juggernaut',name:'Juggernaut Charge',pattern:'Juggernaut',rarity:'common',goal:'leader',hint:'A giant armored leader charges in — bring down the Juggernaut'},
  {id:'mortar_rain',name:'Mortar Rain',pattern:'Mortar Rain',rarity:'common',goal:'dodge',hint:'Artillery rings rain across the arena — dodge every blast'},
  {id:'box_in',name:'Box-In',pattern:'Box-In',rarity:'common',goal:'pack',hint:'Four corners close into a square — punch out through one corner'},
  {id:'relay_runners',name:'Relay Runners',pattern:'Relay',rarity:'common',goal:'pack',hint:'Speedy runners sprint across the field — intercept the whole squad'},
  {id:'healer_cult',name:'Healer Cult',pattern:'Healer Cult',rarity:'common',goal:'leader',hint:'The glowing healer mends its pack — take out the healer first'},
  {id:'mirror_squad',name:'Mirror Squad',pattern:'Mirror Squad',rarity:'common',goal:'pack',hint:'Twin squads mirror each other left and right — sweep both sides'},
  {id:'minefield',name:'Minefield March',pattern:'Minefield',rarity:'common',goal:'pack',hint:'Monsters drop ticking sugar mines behind them — watch your step'},
  {id:'blitz_rush',name:'Blitz Rush',pattern:'Blitz Rush',rarity:'common',goal:'pack',hint:'A tight wedge charges straight at you — dodge sideways and counter'},
  // 5 Weird Combat Situations
  {id:'hot_potato',name:'Hot Potato',pattern:'Hot Potato',rarity:'rare',goal:'pack',hint:'A hot bun bomb ticks above you — brush a marked foe to pass it before it booms'},
  {id:'syrup_floor',name:'Syrup Floor',pattern:'Syrup Floor',rarity:'rare',goal:'pack',hint:'Sticky caramel puddles slow both you and monsters — lure them into the goo'},
  {id:'giant_tiny',name:'Giant & Tiny',pattern:'Giant & Tiny',rarity:'rare',goal:'pack',hint:'One giant slow mochi and six tiny speedsters — clear the whole odd squad'},
  {id:'red_light',name:'Red Light, Green Light',pattern:'Red Light',rarity:'rare',goal:'pack',hint:'Green speeds everyone up, Red freezes marked foes for bonus damage'},
  {id:'pinata_parade',name:'Sugar Piñata Parade',pattern:'Pinata Parade',rarity:'rare',goal:'pack',hint:'Festive piñata mochis scatter Sugar on hit — pop the whole parade'},
  // 5 Rare Combat Situations (v8.3.72 Phase 3)
  {id:'golden_caravan',name:'Golden Caravan',pattern:'Golden Caravan',rarity:'epic',goal:'pack',hint:'A gilded treasure convoy sprints across — stop all four for a Rare+ Gear box'},
  {id:'blessing_circle',name:'Blessing Circle',pattern:'Blessing Circle',rarity:'epic',goal:'pack',hint:'Stand inside the golden sanctuary ring for speed and healing while clearing the pack'},
  {id:'secret_ingredient',name:'Secret Ingredient Hunt',pattern:'Secret Ingredient',rarity:'epic',goal:'collect',hint:'Grab all three rare glowing ingredients guarded by monsters before time runs out'},
  {id:'elite_triumvirate',name:'Elite Triumvirate',pattern:'Elite Triumvirate',rarity:'epic',goal:'pack',hint:'Three specialized elites drop in a triangle — defeat all three for a Rare+ Gear box'},
  {id:'rift_tear',name:'Rift Tear',pattern:'Rift Tear',rarity:'epic',goal:'pack',hint:'A dimensional rift spills purple foes — seal it by clearing the pack for Recipe Ink'},
  // 5 Very Rare / Mythic Combat Situations (v8.3.72 Phase 3)
  {id:'secret_feast',name:'Grandma’s Secret Feast',pattern:'Secret Feast',rarity:'mythic',goal:'pack',hint:'A golden feast ring blesses the field — clear the feast guards for a Mythic Epic box'},
  {id:'rainbow_stampede',name:'Rainbow Mochi Stampede',pattern:'Rainbow Stampede',rarity:'legend',goal:'pack',hint:'Eight rainbow mochis scatter Sugar as they run — pop them all for an Epic jackpot'},
  {id:'rift_overdrive',name:'Dimensional Overdrive',pattern:'Rift Overdrive',rarity:'legend',goal:'pack',hint:'Twin rifts grant you overdrive speed — shred the rift elites for Epic gear and Ink'},
  {id:'vault_guard',name:'Crown Vault Guard',pattern:'Vault Guard',rarity:'mythic',goal:'leader',hint:'A golden Vault Captain leads royal shields — topple the Captain for the Crown Jackpot'},
  {id:'starfall',name:'Starfall Blessing',pattern:'Starfall',rarity:'legend',goal:'collect',hint:'Catch five falling star ingredients — each triggers a star blast and unlocks the Mythic jackpot'}
];
const SEASON_ENV_FROM=9,SEASON_ENV_CHANCE=1,SEASON_ENV_EVERY=10;   // v8.3.26 เจ้าของ: Seasonal Harvest = Environment Event · หลัง C2-4 · ด่านละ 1 ฤดู สุ่มเวฟเดียว · ผลเดิมของ C2-4 ทุก 10 วิ · จบเวฟ = จบ   // เป้าโบนัสภายใน 20 วิ · EXP burst = 50% ของ EXP ที่ต้องใช้ขึ้นเลเวลถัดไป
/* v8.3.12 เจ้าของ: Combat Director เลือก pattern ตาม เอกลักษณ์ด่าน × ช่วงเวลา × จำนวนศัตรูในสนาม (ไม่สุ่มลอย ๆ) · น้ำหนักเอกลักษณ์ด่าน (ไม่มี = 1) */
const C1_STAGE_PATTERN_WEIGHT=[
  {Ambush:2.2,Stampede:1.8,'Hunter Pack':1.3},
  {Pincer:2.2,Commander:1.8,'Hazard Shift':1.4},
  {'Hunter Pack':2,Barrage:1.8,Fortress:1.5},
  {Commander:2,Fortress:1.8,'Hazard Shift':1.6},
  {Commander:1.6,Barrage:1.5,'Hazard Shift':1.5,'Last Stand':1.8},
  {Ambush:1.8,Splitters:2,'Hazard Shift':1.4},{'Spore Bloom':2.2,Pincer:1.6,Commander:1.4},{Splitters:2,Stampede:1.8,'Elite Duo':1.5},{Pincer:1.8,Fortress:1.6,'Elite Duo':1.6},{Ambush:1.8,Fortress:1.8,Commander:1.5},
  {'Sniper Nest':2,'Hunter Pack':1.6,'Shield Carrier':1.5},{Ambush:1.6,Splitters:1.8,'Sniper Nest':1.6},{'Sniper Nest':2,'Shield Carrier':1.8,'Shrinking Arena':1.4},{'Shield Carrier':2,Fortress:1.6,'Elite Duo':1.6},{Commander:1.6,'Sniper Nest':1.6,'Shrinking Arena':1.6,'Last Stand':1.8}
];
const C1_HEAVY_PATTERNS=['Commander','Fortress','Pincer','Last Stand','Shield Carrier','Elite Duo','Shrinking Arena'],C1_PATTERN_FROM={Commander:1,Fortress:1,'Hazard Shift':2,'Spore Bloom':5,Splitters:5,'Elite Duo':5,'Sniper Nest':10,'Shield Carrier':10,'Shrinking Arena':10},C1_FIELD_FULL=.7,C1_FIELD_EMPTY=.3;
// v7.9.50 Card types unlock stage by stage in Story (owner: reveal card types gradually, as part of the tutorial) · value = stage index where the type first appears
/* v7.9.86 เจ้าของ: มอน/บอส/มินิบอสห้ามเกิดนอกแมพ · จุดที่อยู่นอกแมพ → ย้ายไปกลางแมพ (สุ่มรอบ ๆ กลางเล็กน้อย) */
var SMAP=null;   // v8.3.255 รูปทรงพื้นที่ที่เปิดอยู่ของด่านมีผัง (src/13-story-map.js) · null = ลานสี่เหลี่ยมเดิม
function inMapPt(x,y,m=80){ if(typeof SMAP!=='undefined'&&SMAP&&Number.isFinite(x)&&Number.isFinite(y)){ const q=dreamNear(SMAP,x,y,m); return q?[q.x,q.y]:[x,y]; } const L=WORLD/2-m; return [Math.max(-L,Math.min(L,x)),Math.max(-L,Math.min(L,y))]; }   // v8.1.105 เจ้าของ: มอนโผล่กลางจอ — เดิมจุดนอกแมพถูกสุ่มไปใกล้กลางแมพ → ตอนนี้ดันเข้าขอบแมพแทน
const MOD_BLAST_BOSS=2;   // v8.3.217
const ARENA_DARK={inS:2,outS:.5,alpha:.7,reach:2400,depth:89900};   // v8.3.217 Shrinking Arena: มืดเมื่ออยู่นอกวง
const STORY_HP_MUL=1.2;   // v7.9.85 เจ้าของ: ตัวละครตีแรงไป → มอน/Elite/มินิ/บอสใน Story ถึกขึ้น 20%
const CARD_UNLOCK={path:0,relic:2,unique:3,mod:4,mutation:5,evolution:5,infusion:6,trade:7,playstyle:5};
/* v8.3.198 เจ้าของ: การ์ด Playstyle เปลี่ยนวิธีเล่น · ด่านละ 1 ครั้งที่ Lv 9 เลือก 1 จาก 3 · ตั้งแต่ Chapter 2 · ไอคอนอีโมจิชั่วคราว (ใบสั่ง 118) */
/* v8.3.245 เจ้าของ: Hornet Queen (C2-3) นำร่องท่าเป็นชุด · ชุดแรกของแต่ละเฟสคงที่ ต่อไปสุ่มชุดอื่น · rush = Hive Rush · big = ท่าวงแดง */
const QUEEN_TIRED=2,QUEEN_TIRED_DMG=1.25,QUEEN_HITSTOP=60,QUEEN_SETS={1:[['fan','dive','rush'],['prison','fan','big'],['dive','prison','fan']],2:[['swarm','fan','rush'],['prison','spiral','big'],['dive','spiral','dive']],3:[['prison','spiral','decree'],['dive','swarm','rush'],['spiral','decree','big']]},BOSS_SETS={7:QUEEN_SETS,5:{1:[['thornFan','rootLattice','big'],['mech','blossomRain','thornFan'],['blossomRain','thornFan','rootLattice']],2:[['seedArmy','thornFan','rootLattice'],['mech','blossomRain','big'],['rootLattice','blossomRain','thornFan']],3:[['blossomRain','rootLattice','fullBloom'],['mech','thornFan','fullBloom'],['seedArmy','rootLattice','big']]},6:{1:[['rootReaper','sporeCrown','mireQuake'],['sporeCrown','rootReaper','big'],['rootReaper','sporeCrown','mech']],2:[['lattice','rootReaper','mireQuake'],['colonyRise','sporeCrown','big'],['sporeCrown','lattice','mech']],3:[['lattice','sporeCrown','heartstorm'],['colonyRise','rootReaper','mech'],['rootReaper','heartstorm','big']]},8:{1:[['cleave','solar','crown'],['solar','cleave','big'],['crown','cleave','mech']],2:[['summon','spiral','solar'],['crown','cleave','mech'],['spiral','solar','big']],3:[['spiral','crown','timebreak'],['summon','cleave','timebreak'],['solar','spiral','mech']]},9:{1:[['cleave','eruption','cage'],['eruption','cleave','mech'],['cage','cleave','big']],2:[['choir','cleave','eruption'],['cage','eruption','mech'],['cleave','cage','big']],3:[['spiral','cage','cleave'],['choir','eruption','mech'],['cage','spiral','big']],4:[['spiral','cage','eclipse'],['choir','cleave','eclipse'],['eruption','spiral','mech']]}};   // v8.3.250 ท่าเป็นชุดของบอส Chapter 2 อีก 4 ตัว (เฉพาะใน Dream Gate) · mech = กลไกสนามประจำบอส
const PLAYSTYLE_LV=9,PLAYSTYLE_FROM=5,PS_NUM={stillSec:1,still:1.5,move:.85,runPx:400,runR:120,runMul:1.6,pullR:220,pullSec:.25,plateKills:4,plateMax:5,plateSec:6,plateNeed:3,plateWin:5,haste:1.4,hasteSec:4,slow:2,bigR:90,bigFoes:3,bombEvery:8,bombFuse:3,bombR:150,bombMul:4,
  /* v8.3.244 เจ้าของอนุมัติตาราง 18 ใบ (28 ธ.ค.) · % ในการ์ด = ×relicDmg */
  spillStep:.01,spillMax:60,sliceSec:1,sliceMul:3,sliceR:52,pickEvery:6,pickHaste:1.5,pickSec:4,boilLow:8,boilHigh:5,boilLowMul:.8,boilHighMul:1.8,jarNeed:30,jarMul:5,jarR:150,jarThrow:240,tabMove:12,tabMul:1.6,tabR:110,
  saltMul:4,saltLife:4,saltCd:2.5,saltArea:9000,saltGap:22,syrSec:3,syrSlow:.6,syrMul:1.25,syrGap:44,syrR:40,syrMax:14,backAway:1.4,backIn:.85,delEvery:15,delSec:8,delMul:2,delDist:380,
  popMul:.8,popR:95,popBasic:.8,popMax:24,crowdR:200,crowdStep:.03,crowdMax:.6,nooEvery:8,nooSec:5,nooDps:1.2,nooW:26,chefEvery:12,chefSec:4,chefR:320,chefBoomR:150,chefMul:3,
  eggNeed:15,eggR:190,eggSec:15,eggMul:1.5,eggHit:.8,gameHp:1.3,gameStep:.05,gameMax:.4,crashCd:.5,crashHp:.03,crashCocoaCd:.67,crashCocoaHp:.015,menuEvery:10,menuSec:4,menuHaste:1.4,menuDmg:1.5,menuFreezeR:220,menuFreeze:1.5,menuHeal:.05};
const PS_TICK2=new Set(['spill','slice','picky','boil','jar','table','salt','syrup','back','deliver','popcorn','crowd','noodle','chef','egg','game','menu']);
const PLAYSTYLES=[
  {id:'steady',emoji:'🧘',name:'Steady Hands',headline:'Stand still 1s: +50% damage',desc:'Plant your feet to hit hard. While you move you deal 15% less damage.'},
  {id:'runner',emoji:'👟',name:'Hot Laps',headline:'Run far enough: boom!',desc:'Every short run (about 2 seconds) sets off a blast around you. Keep moving!'},
  {id:'gather',emoji:'🌀',name:'Dough Whirl',headline:'Dash pulls foes together',desc:'Foes near you are pulled to the spot you dashed from. Bosses are not moved.'},
  {id:'plates',emoji:'🍽️',name:'Clean Plates',headline:'3 plates: +40% attack speed',desc:'Beaten foes drop plates. Step on 3 within 5 seconds to attack faster for 4 seconds.'},
  {id:'big',emoji:'🥞',name:'Big Portions',headline:'Half attack speed, double area',desc:'Your attack is half as fast, but every hit also lands on up to 3 foes beside the target.'},
  {id:'bomb',emoji:'💣',name:'Sticky Bomb',headline:'A bomb sticks to you every 8s',desc:'It blows up 3 seconds later and never hurts you. Carry it into the crowd!'},
  /* v8.3.244 18 ใบใหม่ */
  {id:'spill',emoji:'🥛',name:'No Spill',headline:'No hits taken: +60% damage',desc:'Each kill adds +1% damage, up to +60%. Getting hit spills it all.'},
  {id:'slice',emoji:'🔪',name:'Dash Slice',headline:'Dash through foes: 300%',desc:'Foes you dash through take 300% damage one second later.'},
  {id:'picky',emoji:'🎯',name:'Picky Eater',headline:'Marked foe: +50% speed',desc:'A foe near you is marked every 6 seconds. Beat it before the next mark to attack faster for 4 seconds.'},
  {id:'boil',emoji:'🍲',name:'Rolling Boil',headline:'Every 8s: +80% damage',desc:'You deal 20% less damage while it simmers. Save your best moves for the boil!'},
  {id:'jar',emoji:'🫙',name:'Crumb Jar',headline:'Fill it, dash, boom!',desc:'Pick up 30 EXP sweets to fill the jar. Your next dash throws it for a 500% blast.'},
  {id:'table',emoji:'🍽️',name:'Reserved Table',headline:'At your table: +60% damage',desc:'The table moves to a new spot every 12 seconds. Follow it!'},
  {id:'salt',emoji:'🧂',name:'Salt Circle',headline:'Circle foes: 400% damage',desc:'Close a loop with your trail and everything inside takes 400% damage.'},
  {id:'syrup',emoji:'🍯',name:'Syrup Steps',headline:'Sticky trail slows foes',desc:'Foes on your syrup are 40% slower and take 25% more damage. Bosses are not slowed.'},
  {id:'back',emoji:'🔙',name:'Back Burner',headline:'Back away: +40% damage',desc:'You deal 15% less damage to foes you run toward.'},
  {id:'deliver',emoji:'🛵',name:'Delivery Run',headline:'Deliver: hit every foe',desc:'A dish appears every 15 seconds. Deliver it within 8 seconds to hit every foe on screen for 200%.'},
  {id:'popcorn',emoji:'🍿',name:'Popcorn',headline:'Beaten foes pop!',desc:'Each beaten foe hits foes beside it for 80% damage, and pops can chain. Your own attacks deal 20% less.'},
  {id:'crowd',emoji:'🎪',name:'Crowd Pleaser',headline:'Near a crowd: +60% damage',desc:'+3% damage for each foe close to you, up to +60%.'},
  {id:'noodle',emoji:'🍜',name:'Noodle String',headline:'Drag a noodle into foes',desc:'Every 8 seconds a noodle ties you to a far foe for 5 seconds. Foes it touches take 120% damage each second.'},
  {id:'chef',emoji:'🧍',name:'Cardboard Chef',headline:'Decoy lures, then bursts',desc:'Every 12 seconds a cardboard chef lures foes for 4 seconds and blows up for 300%. Bosses are not fooled.'},
  {id:'egg',emoji:'🥚',name:'Egg Timer',headline:'Hatch a chick helper',desc:'Beat 15 foes near the egg. It hatches into a chick that fights beside you for 15 seconds.'},
  {id:'game',emoji:'🍖',name:'Big Game Menu',headline:'Each Elite: +5% damage',desc:'Lasts all stage, up to +40%. New Elites have 30% more HP.'},
  {id:'crash',emoji:'⚡',name:'Sugar Crash',headline:'Dash twice as often',desc:'Each dash costs 3% of your max HP. It can never defeat you.'},
  {id:'menu',emoji:'🎲',name:'Mystery Menu',headline:'A surprise every 10 seconds',desc:'Faster attacks, stronger attacks, frozen foes or a 5% heal. You never know!'}
];
const CARD_INTRO={path:['📖','Battle Recipe','A page of Grandma’s recipes was tucked in your Heart Seed! Pick 1 of 3 fighting styles for this stage. Your next cards follow that style.'],relic:['🔮','Relic','A strong passive bonus that lasts the whole stage. You can hold 2.'],unique:['⭐','Unique Upgrade','You used your Unique 3 times — now you can power it up.'],mod:['🧩','Modifier','Adds a new trick to your attack, like an explosion or chain hit.'],mutation:['⭐','Mutation','Change how your attack works. Pick 1, the other locks.'],evolution:['✨','Evolution','Your attack is maxed — evolve it into its final form!'],infusion:['🍯','Flavor Infusion','Give your attack a flavor: burn, freeze, poison or heal.'],playstyle:['🎭','Playstyle','Changes how you play this stage. You pick one, once per stage, or skip.'],trade:['⚖️','Trade-off','Big bonus with a cost. Read both sides before you take it.']};
function cardTypeOf(o){ if(!o)return null; const k=o.kind; return k==='Build Path'?'path':k==='Relic'?'relic':(o.uniqueCard||k==='⭐ Unique'||k==='⭐ Unique Mutation')?'unique':k==='Modifier'?'mod':o.mutation?'mutation':o.evolution?'evolution':k==='Flavor Infusion'?'infusion':k==='Trade-off'?'trade':k==='Playstyle'?'playstyle':null; }
function storyXpNext(level,noMul){const L=Math.max(1,level);return Math.round((!noMul&&typeof XP_CARD_MUL!=='undefined'?XP_CARD_MUL:1)*(12+6*(L-1))*(1+XP_LATE_GROW*Math.max(0,L-(typeof XP_LATE_FROM!=='undefined'?XP_LATE_FROM:10))));}   // v8.3.154 เจ้าของ: เลเวลสูงขึ้นยาก +4%/เลเวลหลัง Lv5 (Lv10 79 · Lv20 202 · Lv30 372)   // v8.3.13 เจ้าของ: Lv 10+ ขึ้นช้าลง (+2%/เลเวล → Lv 20 ≈ +20%)
const XP_LATE_GROW=.04,XP_LATE_FROM=5,XP_CARD_MUL=1.9;   /* v8.3.160 เจ้าของ: การ์ดเลเวลอัพน้อยลง ~30% (จบด่าน C1 ~10–15 ใบ แทน 14–21) */

/* v8.3.54 เจ้าของ: ระบบตัวช่วย (Support) · ตัวนำ = ตัวที่เล่น + ตัวช่วย 1 ช่อง · เปิดหลังชนะ C1-2 · ท่าช่วยทุก 25 วิ แรง 40% ของ Unique · โบนัสติดตัว +5% ตามสไตล์ · เก่งขึ้นตามเลเวลฮีโร่ตัวช่วย */
const SUPPORT_ON=true, SUPPORT_UNLOCK_STAGE=1, SUPPORT_CD=25, SUPPORT_POWER=.4, SUPPORT_PASSIVE=.05, SUPPORT_LV_STEP=.04;
const SUPPORT_EXP_SHARE=.25;
/* v8.3.88 เจ้าของ: กดเรียกตัวช่วยเองอย่างเดียว (ไม่มี Auto) · เกจเต็มใน SUPPORT_CD วิ + ฆ่าศัตรู 1 ตัว = เร็วขึ้น SUPPORT_KILL_SEC วิ (เร็วสุด 2 เท่า) · ปุ่มอยู่ซ้ายปุ่ม Dash */
const SUPPORT_MANUAL=true, SUPPORT_KILL_SEC=.15;
/* v8.3.90 เจ้าของ: ตัวช่วยเลิกปล่อย Unique → ลงมาบัพ 8 วิแล้วกลับ (ตัวเลขเจ้าของอนุมัติ 5 ธ.ค.) */
const BOSS_ZOOM_IN=1.10;
/* v8.3.91 เจ้าของ: วงล้อเพิ่มบัพ 30 วิ + ช่องโทษที่มีของชดเชย (แบบ Dokapon) · Sugar ทุกช่อง ×1.5 */
/* v8.3.278 เจ้าของ: วงล้อมีของน้อยไป → โชว์ 12 ช่อง + ของเพิ่ม (น้ำหนัก/จำนวน) ทั้งวงล้อบอสและมินิบอส */
const WHEEL_SLOTS=12, WHEEL_X={gear2:2,epic:1,gum:2,part:3,twist:3,twistN:3,bag:3,frag:3,fragN:5};
const WHEEL_SUGAR_MUL=1.5, WHEEL_BUFF_SEC=30, WHEEL_BUFF_W=5, WHEEL_BAD_W=3, WHEEL_STICKY_SEC=15, WHEEL_STICKY=.20, WHEEL_SWIFT=.20, WHEEL_RUSH_DMG=.25, WHEEL_SHELL=3, WHEEL_SOUR_HP=.15, WHEEL_AMBUSH=3;   /* v8.3.90 เจ้าของ: ตอนสู้บอสซูมออกไกลเกิน → เข้ามา 10% */
// v8.3.92 เจ้าของ (5 ธ.ค.): จบภารกิจรอง = กล่องตก + ลำแสงสีตามระดับ (ขาว/ฟ้า/ม่วง/ทอง แบบ PoE) + slow-mo สั้น ๆ · เก็บของ = ประวัติลอยด้านซ้ายแล้วจางหาย (ตัวเลขเวลา/ความเร็ว AI ตั้ง)
const MSN_BOX={white:{c:0xffffff,em:'⬜',name:'White',sfx:'common',h:240},blue:{c:0x6fc8ff,em:'🟦',name:'Blue',sfx:'rare',h:300},purple:{c:0xc06bff,em:'🟪',name:'Purple',sfx:'epic',h:380},gold:{c:0xffd166,em:'🟨',name:'Gold',sfx:'legend',h:470}};
const MSN_BOX_OPEN_MS=650, MSN_SLOW_MS=600, MSN_SLOW=.35;
const PICKUP_LOG_ON=true, PICKUP_LOG_MS=2600, PICKUP_LOG_MAX=5, PICKUP_LOG_Y=.42;
const SUPPORT_BUFF_SEC=8, SUPPORT_MINT_SLOW_R=170;
/* v8.3.115 เจ้าของ: ตัวรองอยู่ช่วยสู้ตลอดบัพ 8 วิ แรง 40% ของดาเมจต่อวินาทีของตัวหลัก · ยิงทุก 0.5 วิ ใส่ศัตรูใกล้สุดในระยะ 420 */
/* v8.3.116 เจ้าของ: Ruby สอนตั้งตัวรอง 3 ขั้น (ข้อความต้องตรงกับเสียง A35 vo_ruby_guide_support_1–3) */
const SUPPORT_TEACH_LINES=['Now you can bring a friend! Tap another hero to see them.','Tap here to make them your Support. They give you a small bonus every run.','In a stage, tap the Support button next to Dash. Your friend jumps in, buffs you, and fights by your side!'];
const SUPPORT_FIGHT=true, SUPPORT_FIGHT_POW=.4, SUPPORT_FIGHT_EVERY=.5, SUPPORT_FIGHT_R=420, SUPPORT_DPS_TAU=8;
const SUPPORT_BUFF={
  momo:{name:'Berry Rush',em:'🍓',desc:'+25% attack speed, +15% crit',atkSpd:.25,crit:.15},
  mint:{name:'Frost Guard',em:'❄️',desc:'Shield 20% max HP, nearby foes 30% slower',shield:.20,slow:.30},
  cocoa:{name:'Bear Hug',em:'🐻',desc:'Take 35% less damage, knock foes back',taken:.35,knock:150},
  taro:{name:'Static Field',em:'⚡',desc:'+30% attack area, +15% damage',area:.30,dmg:.15},
  yuzu:{name:'Citrus Cheer',em:'🍋',desc:'Heal 15% now, then 2% per second',heal:.15,regen:.02},
  sesame:{name:'Rune Focus',em:'🔮',desc:'Unique cooldown halved, skills cool 30% faster',uqCut:.5,cd:.30}};
/* v8.3.118 เจ้าของ 6 ธ.ค.: ตัวรองเป็นบอท เดินไล่ตีศัตรูในรัศมี 250 px รอบตัวหลักเอง 10 วิ (แรง 40% ของดาเมจต่อวิของตัวหลัก) แล้วร่าย Unique จริง 1 ครั้งก่อนหายไป
   ใช้ภาพจริงของฮีโร่ตัวนั้น (ท่าวิ่ง char_<id>_run · ลูกยิง/แสงโดน/Unique จากชุด VFX ของฮีโร่) · ไม่มีภาพ = ลูกยิงใบ 110 → ลูกกลมสี
   Unique ต่อเป้า = มากกว่าระหว่าง (SUPPORT_KIT.dmg × SUPPORT_POWER × เลเวล) กับ (ดาเมจต่อวิตัวหลัก × SUPPORT_BOT_UQ_POW × SUPPORT_BOT_UQ_SEC) · บอส/มินิบอส ×0.8 */
const SUPPORT_BOT=true, SUPPORT_BOT_SEC=10, SUPPORT_BOT_LEASH=250, SUPPORT_BOT_SPD=230, SUPPORT_BOT_CAST_MS=900, SUPPORT_BOT_UQ_POW=.4, SUPPORT_BOT_UQ_SEC=2, SUPPORT_BOT_STRAFE=.45;   // v8.3.159 วนรอบเป้า 45% ความเร็ว · ท่าโจมตี 0.42 วิ
/* v8.3.278 เจ้าของอนุมัติ: ลูกเล่นประจำตัว 1 ครั้งต่อการเรียก (วิที่ 3) + Duo Unique แรงขึ้น 50% · r/dist/pick/w = px · pow = สัดส่วนดาเมจต่อวิของตัวหลัก · โค้ดอยู่ src/29-game-support-tricks.js */
const SUPPORT_TRICK_AT=3, SUPPORT_TRICK={
  momo:{name:'Strawberry Mark',em:'🍓',sec:6,mul:.2,r:170,foe:1,desc:'the biggest foe takes +20% damage for 6s'},
  mint:{name:'Deep Chill',em:'❄️',sec:1.5,r:210,slow:.5,foe:1,desc:'freezes foes nearby for 1.5s (bosses only slow down)'},
  cocoa:{name:'Come at Me',em:'💢',sec:4,r:280,foe:1,desc:'foes chase Cocoa instead of you for 4s'},
  taro:{name:'Spark Link',em:'⚡',sec:6,w:16,every:.5,pow:.4,max:12,desc:'lightning between you both shocks foes for 6s'},
  yuzu:{name:'Juice Toss',em:'🧃',sec:8,n:3,heal:.05,dist:95,pick:46,desc:'throws 3 juice boxes, each heals 5% HP'},
  sesame:{name:'Rune Circle',em:'🔮',sec:6,r:115,fast:.25,desc:'stand in the circle: skills 25% faster for 6s'}};
const WARN_RED=0xff3b4d;   // ขอบวงเตือนของศัตรูทุกตัว = แดง (Ruby บอกให้หนี red warnings)
const HM_RED_HP=20;   // v8.3.288 เจ้าของ: เลือด Cinder Maw ×20 จากเดิม (คงที่ ไม่ตามด่าน)
/* v8.3.288 เจ้าของ: ท่าผสานจริง 6 แบบตามตัวรอง ออกหลังแถบ DUO หาย (castMs) · โดนทุกตัวบนจอ = sec วินาทีของดาเมจต่อวิฮีโร่หลัก · บอส/มินิบอส ×boss · จบแล้วตัวรองสู้ต่อจนครบเวลา */
const SUPPORT_DUO={castMs:1180,sec:4,boss:.5}, DUO_MOVES={
  momo:{name:'Strawberry Storm',em:'🍓'},mint:{name:'Grand Blizzard',em:'❄️'},cocoa:{name:'Giant Bear Fist',em:'👊'},
  taro:{name:'Thunder Dome',em:'⚡'},yuzu:{name:'Citrus Comets',em:'☄️'},sesame:{name:'Prism Wheel',em:'🔮'}};
/* v8.3.207 เจ้าของ: ตัวรองตี 3 จังหวะใน 1.5 วิ (25/25/50% ดาเมจรวมเท่าเดิม) · gap = เวลาถึงไม้ถัดไป · dur = ความยาวท่า · hit = วินาทีที่ดาเมจออก */
const SUPPORT_CHAIN_SEC=1.5, SUPPORT_CHAIN=[{share:.25,gap:.38,dur:.36,hit:.14},{share:.25,gap:.38,dur:.36,hit:.14},{share:.5,gap:.74,dur:.5,hit:.22}], SUPPORT_LOCK_SEC=1;
/* หน้าที่ประจำตัว: big = บอส/Elite ก่อน · crowd = กลุ่มแน่นสุด · guard = ตัวที่ใกล้ผู้เล่นสุด · weak = เลือดน้อยสุด */
const SUPPORT_ROLE={momo:'big',sesame:'big',mint:'crowd',taro:'crowd',cocoa:'guard',yuzu:'weak'};
const SUPPORT_STRIKE={momo:4,mint:2,cocoa:3,taro:3,yuzu:3,sesame:3};   // เฟรมที่เหวี่ยงโดนในชีต attack
const SUPPORT_FOOT={momo:[5,8,8],mint:[7,10,10],cocoa:[3,6,11],taro:[5,6,6],yuzu:[6,6,6],sesame:[14,6,6]};   // ขอบว่างใต้เท้า (px ของเฟรม 128) ชีตยืน/วิ่ง/ตี วัดจากไฟล์จริง
const SUP_ART148={momo:['duo_momo_berry','sup_momo_mark'],cocoa:['duo_cocoa_fist','sup_cocoa_taunt'],yuzu:['duo_yuzu_comet','sup_yuzu_juice']};   // v8.3.297 ใบ 148 · โหลดเฉพาะตัวรองที่เลือก
const SUPPORT_BOT_FX={
  momo:{name:'Strawberry Rebound',em:'🍓',style:'rain',range:170,shot:'bpx_momo810_seed',ss:44,hit:'bpx_momo810_pellethit',hs:70,uq:'bpx_momo810_pinball',us:120},
  mint:{name:'Mint Gale',em:'🌬️',style:'ring',range:170,shot:'bpx_mint819_shard',ss:40,hit:'bpx_mint819_hit',hs:64,uq:'vfx_glacier_bloom'},
  cocoa:{name:'Colossus Fist',em:'👊',style:'ring',range:55,melee:true,hit:'bpx_cocoa810_punch',hs:90,uq:'bpx_cocoa810_crater'},
  taro:{name:'Plasma Field',em:'🌀',style:'ring',range:180,shot:'bpx_taro_spark',ss:40,hit:'bpx_taro_spark_hit',hs:64,uq:'bpx_taro_plasma_cast',uqHit:'bpx_taro_plasma_hit'},
  yuzu:{name:'Meteor Peel',em:'☄️',style:'rain',range:190,shot:'bpx_yuzu810_arrow',ss:48,hit:'sup100_hit_yuzu',hs:56,uq:'bpx_yuzu810_comet',us:120},
  sesame:{name:'Prism Barrage',em:'🔮',style:'beam',range:190,shot:'ses_orb_p',ss:30,hit:'sup100_hit_sesame',hs:70,uq:'ses_cast_ppp',uqBeam:'sup100_beam_sesame'}};
const GARDEN_MAX_LV=5, GARDEN_LV_COST=[0,300,750,1500,3000], GARDEN_LV_BONUS=.15, GARDEN_LUCKY_P=.20;
const DELVE_MILESTONES=[{d:5,sugar:400,thr:15,glaze:1,icing:0},{d:10,sugar:800,thr:30,glaze:2,icing:1},{d:20,sugar:1500,thr:60,glaze:3,icing:2},{d:35,sugar:2500,thr:100,glaze:5,icing:3},{d:50,sugar:4000,thr:160,glaze:8,icing:5}];
/* ท่าช่วย (ฐานประมาณจากท่า Unique ของแต่ละตัว ก่อนคูณ 40%): n = จำนวนเป้า · dmg = ดาเมจต่อเป้า · r = รัศมี · heal = ฟื้น %HP · bonus = โบนัสติดตัว */
const SUPPORT_KIT={
  momo:{name:'Seed Volley',n:8,dmg:34,r:320,col:0xff76a8,bonus:'+5% crit chance'},
  mint:{name:'Frost Gale',n:12,dmg:28,r:200,col:0x8fd0ff,bonus:'+5% crowd control'},
  cocoa:{name:'Bear Slam',n:10,dmg:60,r:170,col:0xd9a066,bonus:'+5% max HP'},
  taro:{name:'Chain Spark',n:6,dmg:46,r:340,col:0xb9a3ff,bonus:'+5% area'},
  yuzu:{name:'Citrus Cheer',n:5,dmg:30,r:300,col:0xffd166,heal:.06,bonus:'+0.3 HP/s or more'},
  sesame:{name:'Rune Beams',n:3,dmg:90,r:360,col:0xc9a3ff,bonus:'-5% cooldowns'}};
/* v8.3.63 เจ้าของ: ตัวช่วยกระโดดเข้ามา ร่าย ~1 วิ แล้วปล่อยหน้าตา Unique ของตัวเอง (แรงเท่าเดิม 40%) · ผู้เล่นเลือกแบบ Unique ที่หน้า Heroes · style = ring (วงรอบตัว) / beam (ลำแสงใส่เป้า) / rain (ตกใส่เป้า) */
const SUPPORT_UQ={
  momo:[{id:'berryRebound',name:'Strawberry Rebound',em:'🍓',style:'rain'},{id:'sniper',name:'Heart Sniper',em:'🎯',style:'beam'},{id:'shotgun',name:'Berry Burst',em:'💥',style:'ring'}],
  mint:[{id:'mintSanctuary',name:'Mint Gale',em:'🌬️',style:'ring'},{id:'barrage',name:'Icicle Rain',em:'🧊',style:'rain'},{id:'pierce',name:'Frost Lance',em:'💠',style:'beam'}],
  cocoa:[{id:'brawler',name:'Rocket Gauntlet',em:'🚀',style:'beam'},{id:'titan',name:'Colossus Fist',em:'👊',style:'ring'},{id:'dashboxer',name:'Phantom Rush',em:'👻',style:'rain'}],
  taro:[{id:'plasma',name:'Plasma Field',em:'🌀',style:'ring'},{id:'overcharge',name:'Sentry Overdrive',em:'💥',style:'rain'},{id:'stormmark',name:'Storm Mark',em:'🎯',style:'beam'}],
  yuzu:[{id:'citrusGuardian',name:'Meteor Peel',em:'🛡️',style:'rain'},{id:'zestSwarm',name:'Piercing Shot',em:'🏹',style:'beam'},{id:'juiceWorkshop',name:'Flavor Storm',em:'🔮',style:'ring'}],
  sesame:[{id:'oathMirror',name:'Prism Barrage',em:'🔮',style:'beam'},{id:'runeRing',name:'Eclipse Ring',em:'🌑',style:'ring'},{id:'starfall',name:'Rune Rain',em:'✨',style:'rain'}]},
  SUPPORT_JUMP_MS=350,SUPPORT_CAST_MS=1500,SUPPORT_CUTIN_SLOW_MS=950;
