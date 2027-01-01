/* ---------- v8.3.246 DREAM GATE (docs/NIGHTMARE_DESIGN.md §12–14) — โหมดหลักหลังจบ Story ---------- */
const DREAM_LV_MAX=8,DREAM_ZONES=3,DREAM_SLOT_AT=[1,4,8],DREAM_THREAD=[20,40,70,100,130,160,200,250],DREAM_HEIR=[.08,.12,.18,.20,.22,.24,.27,.30];   // v8.3.252 เจ้าของ: เปิด Dream Level 1–8
const DREAM_HP=lv=>Math.pow(1.12,lv-1),DREAM_DMG=lv=>Math.pow(1.15,lv-1);   // v8.3.253 เจ้าของ: เลือด +12% ดาเมจ +15% ต่อระดับ (เดิม +20% / +10% บอสกลายเป็นถังเลือดก่อนจะน่ากลัว)
/* v8.3.254 เจ้าของ: ท่าบอสเป็นดาเมจจริงที่เกราะ/เลือดลดได้ (เดิม v8.3.253 บังคับ 12/25% ของเลือด เกราะ Weave ไม่มีผล)
   base/heavyRaw = ดาเมจดิบขั้นต่ำของท่าปกติ/ท่าหนัก เทียบ b.dmg (เฉพาะฝัน) · light/heavy = ขั้นต่ำ 5%/10% ของเลือดสูงสุด (ฝัน + Story ยกเว้น C1-1)
   heavyAt = ท่าที่ดาเมจเดิม ≥ 80% ของ b.dmg นับเป็นท่าหนัก · แอ่งพื้น (ix ≤ tick) ไม่นับ */
const DREAM_HIT={light:.05,heavy:.10,base:1.05,heavyRaw:2.2,heavyAt:.8,tick:.35};
const BOSS_HEAL_CAP=.015;   // v8.3.254 เจ้าของ: ช่วงสู้บอส Story + ฝัน ฮีลต่อเนื่องทุกแหล่งรวมกัน ≤1.5% ต่อวินาที (น้ำหวาน/หัวใจ/Unique/การ์ดฮีลทันที ไม่นับ)
/* ฐาน Dream Level 1 = มอน/บอส C3-5 Easy → แปลงจากเส้นโค้งของด่านที่ยืมมา (C2-1…C2-5) · ทุกฝันยากเท่ากัน */
const DREAM_CURVE={5:[3.572,1.483,6.49],6:[4.608,1.605,9.44],7:[5.945,1.736,13.73],8:[7.669,1.879,19.96],9:[9.893,2.033,29.02]};
const DREAM_BASE=st=>{ const c=DREAM_CURVE[st]||DREAM_CURVE[7]; return {hp:45.172/c[0],dmg:3.433/c[1],boss:159/c[2]}; };
const DREAM_BOSS_LV=.55;   // เลือดบอสเทียบค่า C3-5 เดิม (159 · ตารางบอส Story ลดลงแล้ว ฝันคงเดิม): ผู้เล่นมาถึงที่ Lv ~22–25 (Story มาถึง ~28)
const DREAM_XP=[530,700,900];   // EXP ต่อโซน (ฝูงหลัก) · รวม Elite affix + ห้องแยก + มอนไล่หลัง = ถึงบอสราว Lv 22 (v8.3.251 เจ้าของ · เดิม 740/980/1250 ถึง Lv 24–26)
const DREAM_LEGEND_LV=.01;   // กล่องชนะ: โอกาส Legend 3% ที่ Dream Level 1 แล้ว +1% ต่อระดับ (Lv 8 = 10%)
const DREAM_ELITE=lv=>({p:lv>=6?1:lv>=3?.5:0,n:lv>=8?2:1});   // Elite ในฝันมีม็อด: Lv 3–5 ครึ่งหนึ่ง · Lv 6–7 ทุกตัว · Lv 8 ตัวละ 2 อย่าง (คู่กับโอกาส Legend ที่เพิ่ม)
const DREAM_DARK_ON=true,DREAM_DARK={wait:40,speed:32,drain:.06};   // ความมืด: เริ่มวินาทีที่ 25 · px/วิ (ทางแยกยาวขึ้น ~1.5 เท่า จึงช้าลงจาก 60) · เลือดหายต่อวิเมื่ออยู่ในนั้น
const DREAM_STARVE=.01,DREAM_NECTAR={heal:.03,rate:.23,elite:3,cap:40,bossEvery:4,bossCalm:8};   // ฝันที่ไม่ใช่ Starving: เลือดไม่ลดเอง น้ำหวานจึงมาจาก Elite ห้องแยก และห้องบอสทุก 8 วิ เท่านั้น
/* ดาเมจบอสของด่านที่ยืมมา รวมขั้นต่ำ 1.5× Tank แบบเดียวกับ spawnFinalBoss → บอสทุกฝันแรงเท่ากัน (เดิมฝันจาก C2-1 แรงกว่า 16%) */
const dreamBossRaw=st=>Math.max(Math.round(STAGES[st].bossDmg*1.3*.75),Math.round(18*1.3*DREAM_CURVE[st][1]*1.5));
/* v8.3.250 กติกาฝัน (เจ้าของอนุมัติ 28 ธ.ค.) · light.kill/elite/nectar, seed.xp, echo.hitCd = ค่าที่ AI เลือกเอง */
const DREAM_SEED={rate:.25,sec:6,hp:.5,xp:.5,cap:24,r:46},DREAM_LIGHT={max:420,min:170,sec:30,spd:1.25,kill:10,elite:120,nectar:60},DREAM_ECHO={sec:3,hp:.08,r:44,cd:1.5};
const DREAM_RULES={starve:{name:'Starving',text:'Your HP drains. Pick up nectar to heal.'},regrow:{name:'Regrowth',text:'Dead foes leave seeds. Step on them before they hatch.'},light:{name:'Fading Light',text:'Your light shrinks. Beat foes to bring it back.'},echo:{name:'Echo',text:'Your echo walks your path. Keep away from it.'},hot:{name:'Served Hot',text:'A dish lands. Eat it first, or a foe will.'},hush:{name:'Hush',text:'Slow lullaby waves. Dash through one to run fast.'},left:{name:'Leftovers',text:'EXP left on the floor feeds the boss.'}};
/* v8.3.280 กติกาฝันใหม่ (เจ้าของเลือกระดับ "กลาง") · first/r/look/speed/from/max/band = AI เลือก */
const DREAM_HOT={every:25,wait:8,heal:.15,dmg:.25,sec:10,first:8,r:62,look:900},DREAM_HUSH={every:12,slow:.65,fast:1.4,sec:3,first:6,speed:420,from:620,max:1400,band:26},DREAM_LEFT={sec:8,max:30};
const DREAM_WAKE=430,DREAM_SPAWN=1050,DREAM_FOLLOW={every:6,n:5,cap:20};
/* v8.3.251 ความหนาแน่น (เจ้าของ 28 ธ.ค.: ราว 400 ตัว/รอบ · บนจอไม่เกิน 60 · มอนฝูงเลือด 60%) · near = เพดานเมื่อฝูงอยู่ใกล้ · perTick = เกิดต่อเฟรม กันกระตุก · drop = ชดเชยของต่อการฆ่า ให้ได้ต่อรอบเท่าเดิม */
const DREAM_CROWD={n:[16,18,20],bridge:6,bridges:3,hp:.6,live:60,near:80,perTick:5,recycle:1500,drop:.3,gap:46,push:240};   // gap = ระยะห่างระหว่างมอนที่ตื่นแล้ว (px) · push = แรงดันออกสูงสุด px/วิ (เดิมมอนซ้อนกันเป็นจุดเดียว)
const DREAM_MAP={hw:180,room:370,dead:300,gateUp:400,arena:760,cover:5600,tex:1280};
/* สีท้องฟ้าความฝัน: ต้นโซน 1 ม่วง → โซน 2 ฟ้า → โซน 3 ชมพู → บอส ส้มทอง → (ปลายห้องบอส) แดงกุหลาบ */
const DREAM_SKY=[[150,72,255],[44,144,255],[255,76,172],[255,132,56],[232,56,104]];
/* v8.3.250 หน้าตาแมพต่อฝัน จากอาร์ตเดิมของด่าน: wall = ผนังลาน (บน→ล่าง) · rim/edge/hi = ขอบ · hang = ของห้อยใต้ลาน · decor = ของแต่งขอบ [ใหญ่ 3, เล็ก 3] · sky = สีฟ้าต่อโซน */
const DREAM_LOOK={
  7:{wall:[[96,54,30],[36,20,50]],rim:'#c9862f',edge:'#4a2712',hi:'255,226,150',hang:'drip',base:'#6a4a1c',decor:['flower_bud','comb_chunk','jelly_blob','honey_drip','wax_puddle','petal'],pre:'dec_c23_',sky:DREAM_SKY},
  5:{wall:[[84,66,42],[24,34,36]],rim:'#6f9a3c',edge:'#2c3a1a',hi:'214,240,150',hang:'root',base:'#3c4a24',decor:['mushroom','jar','flower','leaf','moss','puddle'],pre:'dec_c21_',sky:[[40,150,120],[70,190,90],[180,200,70],[240,170,70],[120,90,220]]},
  6:{wall:[[58,62,78],[26,18,56]],rim:'#4fa39a',edge:'#17343c',hi:'170,255,230',hang:'root',base:'#24383a',decor:['mushroom_cluster','glow_cap','reed','lilypad','bog_puddle','mycel_web'],pre:'dec_c22_',sky:[[30,90,170],[20,160,160],[110,70,220],[60,220,170],[190,60,200]]},
  8:{wall:[[112,92,104],[44,34,72]],rim:'#d9a7b8',edge:'#543548',hi:'255,240,246',hang:'vine',base:'#6c5a5e',decor:['broken_pot','lamp','vine','spring_petals','autumn_leaves','summer_grass'],pre:'dec_c24_',sky:[[255,130,190],[70,200,150],[255,140,50],[110,170,255],[190,110,255]]},
  /* v8.3.280 ใบ 131: sheet = ชีตของแต่ง 6 ช่อง (ใหญ่ 0–2 · เล็ก 3–5) */
  banquet:{wall:[[104,34,36],[34,12,30]],rim:'#d8a24a',edge:'#4a1418',hi:'255,226,170',hang:'drip',base:'#5a1a20',sheet:'dr_banquet_decor',sky:[[190,40,60],[240,120,50],[150,40,120],[230,170,70],[110,20,50]]},
  lullaby:{wall:[[52,66,104],[18,22,54]],rim:'#8fa6e0',edge:'#1c2650',hi:'220,232,255',hang:'vine',base:'#22304a',sheet:'dr_lullaby_decor',sky:[[60,80,190],[40,140,190],[120,90,220],[90,170,230],[50,40,130]]},
  hollow:{wall:[[112,84,40],[40,24,52]],rim:'#f0c860',edge:'#4c3414',hi:'255,244,190',hang:'root',base:'#5c4824',sheet:'dr_hollow_decor',sky:[[230,170,60],[120,60,180],[250,210,110],[90,50,150],[240,140,50]]},
  9:{wall:[[86,48,92],[26,12,44]],rim:'#9a5cc4',edge:'#341a4c',hi:'240,200,255',hang:'root',base:'#40284e',decor:['purple_crystal','rune_stone','crown_thorn','glow_bulb','skull_nut','root_knot'],pre:'dec_c25_',sky:[[130,50,210],[220,50,130],[60,60,210],[230,120,40],[170,20,60]]}
};
const dreamEdgeKey=D=>D.kit?'dr_'+D.id+'_edge':'sm_c2'+(D.stage-4)+'_edge';   // v8.3.297 ใบ 153 ขอบลาน (ฝันเดิม 5 ใช้ขอบแมพ Story)
const DREAM_LIST=[
  {id:'bud',stage:5,boss:'Rootmother’s Bud',place:'The Rootbound Grove',art:'boss_ink816_boss6_rootmother',floor:'floor_c21',rules:['regrow']},
  {id:'behemoth',stage:6,boss:'Mycelium Behemoth',place:'The Fungal Marsh',art:'boss_ink816_boss7_mycelium_behemoth',floor:'floor_c22',rules:['light']},
  {id:'hornet',stage:7,boss:'Hornet Queen',place:'The Royal Hive',art:'boss_ink816_boss8_hornet_queen',floor:'floor_c23',rules:['starve']},
  {id:'orchid',stage:8,boss:'Chronobloom Orchid',place:'The Broken Greenhouse',art:'boss_ink816_boss9_chronobloom_orchid',floor:'floor_c24',rules:['echo']},
  {id:'rootmother',stage:9,boss:'The True Rootmother',place:'The Root Throne',art:'boss_ink816_boss10_true_rootmother',floor:'floor_c25',rules:['regrow','light','echo','starve'],rule:'All at Once',ruleText:'Every zone borrows a rule from another dream.'},
  {id:'banquet',boss:'The Last Guest',place:'The Endless Banquet',stage:8,art:'dr_boss_guest',floor:'dr_banquet_floor',rules:['hot'],kit:'guest',need:3},
  {id:'lullaby',boss:'The Lullaby Moth',place:'The Lullaby Garden',stage:5,art:'dr_boss_moth',floor:'dr_lullaby_floor',rules:['hush'],kit:'moth',need:5},
  {id:'hollow',boss:'The First Wish',place:'The Hollow Crown',stage:9,art:'dr_boss_wish',floor:'dr_hollow_floor',rules:['left'],kit:'wish',need:8}
];
const DREAM_KIT_ART={guest:['dr_dish','dr_guest_fork','dr_guest_knife','dr_guest_bite'],moth:['dr_moth_ring','dr_moth_dust','dr_moth_swoop'],wish:['dr_wish_crown','dr_wish_beam','dr_wish_shade']};   // VFX ที่โหลดเมื่อเข้าฝันนั้น
for(const d of DREAM_LIST)if(d.rules&&!d.rule){ d.rule=DREAM_RULES[d.rules[0]].name; d.ruleText=DREAM_RULES[d.rules[0]].text; }
/* v8.3.280 วัตถุดิบบอส (ใบ 134 · เจ้าของเลือก): 3 ชิ้น = Item Level +5 ของช่องบอสนั้น · เพดาน = ของที่บอสดรอปใน Dream Level สูงสุดที่เคยชนะ · ชนะได้ 1/2/3 ชิ้นตามระดับ · บอสใหม่ให้เลือกเอง */
const DREAM_MATS=[{id:'hornet',name:'Royal Stinger',tag:'Weapon',slots:['weapon'],art:'bm_hornet'},{id:'bud',name:'Bud Plate',tag:'Armor',slots:['armor'],art:'bm_bud'},{id:'behemoth',name:'Spore Knuckle',tag:'Gloves',slots:['gloves'],art:'bm_behemoth'},{id:'orchid',name:'Time Pollen',tag:'Boots',slots:['boots'],art:'bm_orchid'},{id:'rootmother',name:'Root Heart',tag:'Ring · Amulet',slots:['amulet','ring'],art:'bm_rootmother'}],DREAM_MAT_COST=3,DREAM_MAT_UP=5;
function dreamMat(id){ return DREAM_MATS.find(m=>m.id===id)||null; }
function dreamMatFor(it){ return DREAM_MATS.find(m=>m.slots.includes(it?.slot))||null; }
function dreamMatN(lv){ return lv>=7?3:lv>=4?2:1; }
function dreamMatCap(q){ const n=Object.keys(q.first||{}).reduce((a,k)=>q.first[k]?Math.max(a,k|0):a,0); return n?Math.min(100,62+4*n+3):0; }
function dreamMatNext(it,q){ const lv=it?.itemLevel||1,n=Math.min(dreamMatCap(q),lv+DREAM_MAT_UP); return n>lv?n:0; }
function dreamMatUse(uid){ const it=Save.gearItem(uid),M=dreamMatFor(it),q=dreamData(); if(!M||it.grade==='start'||(q.mats[M.id]|0)<DREAM_MAT_COST)return 0; const n=dreamMatNext(it,q); if(!n)return 0; q.mats[M.id]-=DREAM_MAT_COST; it.itemLevel=n; Save.save(true); return n; }
function dreamLocked(d,q){ return !!d.need&&q.max<d.need; }
function dreamRuleAt(d,z){ return d.rules?d.rules[Math.min(z,d.rules.length-1)]:'starve'; }   // กติกาของโซน z (3 = ห้องบอส)
/* room = ห้องแยกที่การ์ดใบนี้พาไปเจอ */
const DREAM_CARDS=[
  {id:'elitepack',name:'Elite Parade',art:'elite_duo',desc:'Every pack brings an Elite',gain:'Epic/Legend +40%',room:'elite'},
  {id:'twinboss',name:'Bodyguard',art:'juggernaut',desc:'The boss brings a giant Elite',gain:'Heirloom chance +50%',room:'elite'},
  {id:'splitter',name:'Splitting Jelly',art:'splitters',desc:'Foes split into 2 when they die',gain:'Sugar +35%',room:'chest'},
  {id:'restless',name:'Restless Floor',art:'boiling_floor',desc:'Stand still for 1 second and you burn',gain:'Hero EXP +50%',room:'nectar'},
  {id:'haste',name:'Sugar Rush',art:'stampede',desc:'Foes move 30% faster',gain:'Run EXP +30%',room:'chest'},
  {id:'pantry',name:'Empty Pantry',art:'last_stand',desc:'Healing is cut in half',gain:'Thread +50%',room:'chest'},
  {id:'volatile',name:'Volatile',art:'minefield',desc:'Some foes explode when they die',gain:'+1 Gear',room:'chest'},
  {id:'tyrant',name:'Glutton Boss',art:'fortress',desc:'Boss HP +50%',gain:'Item Lv +5',room:'elite'}
];
const DREAM_ROOMS=['nectar','chest','elite'];
/* v8.3.251 Dream Filling (เจ้าของเลือก 28 ธ.ค.): juice ฝันด้วยสกุลเงินที่มี · ไม่เกิน 3 แถว ไม่ซ้ำกัน · ใช้ได้ 1 รอบ · แพ้/ออก = เสียครึ่งของที่ได้ทั้งหมด · v = ค่าของขั้น 1/2/3 · roll = โอกาสได้ขั้น 1/2/3 (AI เลือก) */
const DREAM_FILL=[
  {id:'crowd',name:'Crowded',v:[.5,.35,.2],bad:'{} more foes',gain:'Sugar & Hero EXP +{}'},
  {id:'parade',name:'Parade',v:[3,2,1],g:[.5,.35,.2],bad:'+{} Elite in every zone',gain:'Epic/Legend +{}'},
  {id:'heavy',name:'Heavy Hands',v:[.4,.25,.15],bad:'Foes hit {} harder',gain:'Heirloom chance +{}'},
  {id:'thick',name:'Thick Skin',v:[.5,.35,.2],bad:'Foes have {} more HP',gain:'{} chance of +1 Crystal Glaze'},
  {id:'swift',name:'Swift Feet',v:[.2,.15,.1],g:[.5,.35,.2],bad:'Foes move {} faster',gain:'Thread +{}'}
];
const DREAM_FILL_MAX=3,DREAM_FILL_ROLL=[.1,.3,.6],DREAM_FILL_COST={add:['transmute',20],roll:['glaze',1],up:['crown',1]},DREAM_WIN_CUR={glaze:1,cream:15,crown:.1};
function dreamFillDef(id){ return DREAM_FILL.find(f=>f.id===id)||null; }
function dreamFillV(fill,id,gain){ const r=(fill||[]).find(q=>q.id===id),d=r&&dreamFillDef(id); return d?((gain&&d.g)||d.v)[r.t-1]:0; }
function dreamFillText(r){ const d=dreamFillDef(r.id),p=v=>v>=1?String(v):Math.round(v*100)+'%'; return {name:d.name,bad:d.bad.replace('{}',p(d.v[r.t-1])),gain:d.gain.replace('{}',p((d.g||d.v)[r.t-1]))}; }
function dreamFillRow(q,skip,rnd=Math.random){ const pool=DREAM_FILL.filter(d=>d.id!==skip&&!q.fill.some(r=>r.id===d.id)),x=rnd(); return {id:pool[Math.floor(rnd()*pool.length)].id,t:x<DREAM_FILL_ROLL[0]?1:x<DREAM_FILL_ROLL[0]+DREAM_FILL_ROLL[1]?2:3}; }
/* act: add / roll / up · คืนข้อความผิดพลาด หรือ '' เมื่อสำเร็จ (จ่ายแล้ว) */
function dreamFillPay(q,act,i=0,rnd=Math.random){ const r=q.fill[i]; if(act==='add'?q.fill.length>=DREAM_FILL_MAX:!r)return 'full'; if(act==='up'&&r.t<=1)return 'best'; const [k,n]=DREAM_FILL_COST[act]; if(!Save.spendCurrency(k,n))return 'poor';
  if(act==='add')q.fill.push(dreamFillRow(q,null,rnd)); else if(act==='roll')q.fill[i]=dreamFillRow(q,r.id,rnd); else r.t--; return ''; }
function dreamCard(id){ return DREAM_CARDS.find(c=>c.id===id)||null; }
function dreamSlots(lv){ return DREAM_SLOT_AT.filter(n=>lv>=n).length; }
/* เซฟ: max = ชั้นสูงสุดที่เปิด · lv/cards/at = ชุดล่าสุด · wins = ชนะต่อความฝัน · first = ชั้นที่รับ Thread ครั้งแรกแล้ว */
function dreamData(d=Save.data){ const q=d.dream&&typeof d.dream==='object'?d.dream:(d.dream={}); q.max=Math.max(1,Math.min(DREAM_LV_MAX,q.max|0||1)); if(q.first&&q.first[q.max]&&q.max<DREAM_LV_MAX)q.max++;   /* ชนะระดับสุดเดิมไว้แล้ว → เปิดระดับถัดไปให้ */ q.lv=Math.max(1,Math.min(q.max,q.lv|0||q.max));
  q.cards=(Array.isArray(q.cards)?q.cards:[]).filter((c,i,a)=>dreamCard(c)&&a.indexOf(c)===i).slice(0,dreamSlots(q.lv)); { const s=new Set(); q.fill=(Array.isArray(q.fill)?q.fill:[]).filter(r=>r&&dreamFillDef(r.id)&&r.t>=1&&r.t<=3&&!s.has(r.id)&&s.add(r.id)).slice(0,DREAM_FILL_MAX); } q.wins=q.wins||{}; q.first=q.first||{}; q.mats=q.mats&&typeof q.mats==='object'?q.mats:{}; q.pick=Math.max(0,q.pick|0); q.at=Math.max(0,Math.min(DREAM_LIST.length-1,q.at|0)); return q; }
/* รูปทรงด่าน = เส้น+รัศมี (แคปซูล) รวมกัน · จุดอยู่ในพื้นเมื่อห่างเส้นใดเส้นหนึ่งไม่เกินรัศมี */
/* v8.3.247 ผังทางแยก (เจ้าของเลือกแบบ A): ตาราง 3×4 ลาน · ทาง 2 สายไปประตูที่แยกแล้วบรรจบ + ทางตัน 2–3 ทาง · ทางหลักขึ้นหรือไปข้างเสมอ ไม่ต้องย้อนลง
   L={N:[{x,y,c,r,dead}],E:[[a,b]],st,gt,dead:[i],D:ระยะจริงระหว่างลานทุกคู่,X:ลานถัดไปตามทางสั้นสุด} */
const DREAM_LAY={xs:[-1350,0,1350],ys:[1440,520,-400,-1330],jx:120,jy:45,min:4,max:7,split:4,dead:[2,3],tries:4000};
function dreamGraph(N,E){ const n=N.length,D=N.map((_,i)=>N.map((_,j)=>i===j?0:Infinity)),X=N.map((_,i)=>N.map(()=>i)); for(const [a,b] of E){ D[a][b]=D[b][a]=Math.hypot(N[a].x-N[b].x,N[a].y-N[b].y); X[a][b]=b; X[b][a]=a; }
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(D[i][k]+D[k][j]<D[i][j]-1e-6){ D[i][j]=D[i][k]+D[k][j]; X[i][j]=X[i][k]; } return {D,X}; }
function dreamLayout(rnd=Math.random){ const A=DREAM_LAY,id=(c,r)=>c+r*3,ri=n=>Math.floor(rnd()*n);
  const make=(edges,st,gt,dead)=>{ const used=[...new Set(edges.flat())].sort((a,b)=>a-b),at=q=>used.indexOf(q),N=used.map(q=>({c:q%3,r:q/3|0,x:Math.round(A.xs[q%3]+(rnd()*2-1)*A.jx),y:Math.round(A.ys[q/3|0]+(rnd()*2-1)*A.jy),dead:dead.includes(q)})),E=edges.map(([a,b])=>[at(a),at(b)]); return {N,E,st:at(st),gt:at(gt),dead:dead.map(at),...dreamGraph(N,E)}; };
  const walk=(sc,gc)=>{ let c=sc,r=0; const p=[id(c,r)]; while(!(c===gc&&r===3)){ let d=0; if(r===3||(rnd()<.45&&c!==gc))d=gc>c?1:-1; else if(rnd()<.3)d=rnd()<.5?-1:1; if(d&&c+d>=0&&c+d<3)c+=d; else if(r<3)r++; else return null; if(p.includes(id(c,r)))return null; p.push(id(c,r)); } return p; };
  const key=(a,b)=>Math.min(a,b)*12+Math.max(a,b),pairs=p=>p.slice(1).map((q,i)=>key(p[i],q));
  for(let k=0;k<A.tries;k++){ const sc=ri(3),gc=ri(3),a=walk(sc,gc),b=a&&walk(sc,gc); if(!b||[a,b].some(p=>p.length-1<A.min||p.length-1>A.max))continue;
    const ea=pairs(a),eb=pairs(b),diff=ea.filter(x=>!eb.includes(x)).length+eb.filter(x=>!ea.includes(x)).length; if(diff<A.split)continue;
    const st=id(sc,0),gt=id(gc,3),all=[...new Set([...ea,...eb])].map(x=>[x/12|0,x%12]),used=new Set([...a,...b]),dead=[]; const free=[...Array(12).keys()].filter(q=>!used.has(q)).sort(()=>rnd()-.5);
    for(const q of free){ if(dead.length>=A.dead[1])break; const c=q%3,r=q/3|0,nb=[[c-1,r],[c+1,r],[c,r-1]].filter(([x,y])=>x>=0&&x<3&&y>=0&&used.has(id(x,y))&&id(x,y)!==gt).map(([x,y])=>id(x,y)); if(!nb.length)continue; all.push([nb[ri(nb.length)],q]); dead.push(q); }
    if(dead.length<A.dead[0])continue; const L=make(all,st,gt,dead),hops=(()=>{ let n=0,q=L.st; while(q!==L.gt&&n<12){ q=L.X[q][L.gt]; n++; } return n; })(); if(hops<A.min)continue; return L; }
  return make([[1,0],[0,3],[1,2],[2,5],[3,6],[5,8],[6,7],[8,7],[7,10],[3,4],[8,11]],1,10,[4,11]); }   // กันพลาด: ผังสำรองตายตัว
function dreamShape(z,L){ const M=DREAM_MAP; if(z>=DREAM_ZONES)return {boss:true,parts:[{pts:[[0,0]],r:M.arena}]};
  L=L||dreamLayout(); const g=L.N[L.gt],a=L.N[L.st],P=n=>[n.x,n.y]; return {L,start:{x:a.x,y:a.y},gate:{x:g.x,y:g.y-M.gateUp},parts:[...L.N.map(n=>({pts:[P(n)],r:n.dead?M.dead:M.room})),...L.E.map(([x,y])=>({pts:[P(L.N[x]),P(L.N[y])],r:M.hw})),{pts:[P(g),[g.x,g.y-M.gateUp-150]],r:200}]}; }
/* อยู่บนเส้นทางไหน: เส้นที่ใกล้สุด + ระยะไปปลายสองข้าง */
function dreamSpot(L,x,y){ let b=null; for(const [i,j] of L.E){ const A=L.N[i],B=L.N[j],vx=B.x-A.x,vy=B.y-A.y,l=Math.hypot(vx,vy),t=Math.max(0,Math.min(1,((x-A.x)*vx+(y-A.y)*vy)/(l*l))),d=Math.hypot(x-A.x-vx*t,y-A.y-vy*t); if(!b||d<b.d)b={d,i,j,ei:t*l,ej:(1-t)*l}; } return b; }
/* จุดที่ต้องเดินไปต่อ เพื่อจาก (x,y) ไปหา (tx,ty) ตามทาง · null = เห็นกันตรง ๆ */
function dreamRoute(S,x,y,tx,ty){ const d=Math.hypot(tx-x,ty-y),n=Math.ceil(d/110); let clear=true; for(let i=1;i<n;i++)if(dreamNear(S,x+(tx-x)*i/n,y+(ty-y)*i/n,20)){ clear=false; break; } if(clear)return null;
  const L=S.L; if(!L?.E?.length)return null;   // ห้องเดี่ยวไม่มีทางเดิน: เดินตรงเข้าหา (เดิม throw ซ้ำจนเกมรีโหลดเอง)
  const a=dreamSpot(L,x,y),b=dreamSpot(L,tx,ty); let best=null; for(const [p,dp] of [[a.i,a.ei],[a.j,a.ej]])for(const [q,dq] of [[b.i,b.ei],[b.j,b.ej]]){ const w=dp+L.D[p][q]+dq; if(!best||w<best.w)best={w,p,q}; }
  let t=best.p; if(Math.hypot(L.N[t].x-x,L.N[t].y-y)<170){ if(t===best.q)return null; t=L.X[t][best.q]; } return {x:L.N[t].x,y:L.N[t].y}; }
function dreamNear(S,x,y,m=0){ let best=null; for(const q of S.parts){ const P=q.pts,r=q.r-m; for(let i=0;i<Math.max(1,P.length-1);i++){ const a=P[i],b=P[i+1]||a,vx=b[0]-a[0],vy=b[1]-a[1],L=vx*vx+vy*vy,t=L?Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/L)):0,px=a[0]+vx*t,py=a[1]+vy*t,d=Math.hypot(x-px,y-py),o=d-r; if(o<=0)return null; if(!best||o<best.o)best={o,x:px+(x-px)/d*r,y:py+(y-py)/d*r}; } } return best; }   // null = อยู่ในพื้นแล้ว
/* ฝูงมอนต่อโซน: ลานละ 1 ฝูง (เว้นลานเริ่มกับทางตัน) + ฝูงเฝ้าประตู (ตัวสุดท้าย) */
const DREAM_MIX=[['basic','basic','fast','basic','fast'],['basic','shooter','fast','basic','tank','fast','basic','basic','fast'],['tank','shooter','fast','basic','bomber','fast','basic','dasher','basic','fast']];   // v8.3.251 ฝูงใหญ่ขึ้น แต่ตัวยิง/ตัวถึกต่อฝูงไม่เกิน 2
function dreamPacks(z,cards=[],L,rnd=Math.random,fill=[]){ const el=cards.includes('elitepack')?1:0,cr=1+dreamFillV(fill,'crowd'),n=Math.round(DREAM_CROWD.n[Math.min(2,z)]*cr),out=[]; L.N.forEach((q,i)=>{ if(i===L.st||i===L.gt||q.dead)return; out.push({x:q.x+Math.round((rnd()-.5)*180),y:q.y+Math.round((rnd()-.5)*180),at:i,guard:false,n,elite:el,mix:DREAM_MIX[z]}); }); for(let k=dreamFillV(fill,'parade'),i=0;k>0&&out.length;k--,i++)out[i%out.length].elite++;
  { const E=L.E.filter(e=>!e.includes(L.st)).sort(()=>rnd()-.5).slice(0,DREAM_CROWD.bridges); for(const [a,b] of E){ const A=L.N[a],B=L.N[b]; out.push({x:Math.round((A.x+B.x)/2),y:Math.round((A.y+B.y)/2),at:L.D[L.st][a]>L.D[L.st][b]?a:b,guard:false,bridge:true,n:Math.round(DREAM_CROWD.bridge*cr),elite:el,mix:DREAM_MIX[0]}); } }   // ฝูงเล็กบนสะพาน
  const g=L.N[L.gt]; out.push({x:g.x,y:g.y+20,at:L.gt,guard:true,n,elite:1,mix:DREAM_MIX[z]}); return out; }
/* น้ำหนัก EXP: เฉลี่ยระหว่าง "ทางสั้นสุด" กับ "เก็บทุกลาน" → ลัดทาง = เลเวลต่ำกว่านิด เก็บครบ = สูงกว่านิด */
function dreamXpWeight(L,packs){ const w=k=>k.n+k.elite*5,on=new Set(); let q=L.st; for(let i=0;i<12&&q!==L.gt;i++){ q=L.X[q][L.gt]; on.add(q); } let a=0,b=0; for(const k of packs){ b+=w(k); if(on.has(k.at))a+=w(k); } return (a*2+b)/3; }
/* ของในทางตัน: ห้องแรกตามการ์ดของโซน · ที่เหลือไม่ซ้ำชนิด (หีบจึงไม่เกิน 1 ต่อโซน) */
function dreamRooms(z,cards=[],n=1,rnd=Math.random){ const c=dreamCard(cards[z]),a=c?c.room:DREAM_ROOMS[z],rest=DREAM_ROOMS.filter(k=>k!==a); if(rnd()<.5)rest.reverse(); return [a,...rest].slice(0,n); }
