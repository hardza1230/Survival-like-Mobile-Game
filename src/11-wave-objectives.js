const WAVE_OBJECTIVES = {
  survive:{emoji:'⏳',name:'Survive the Swarm',desc:'Survive until time runs out'},
  fill:{emoji:'🍬',name:'Fill the Meter',desc:'Defeat enemies to fill the meter'},
  hunt:{emoji:'🎯',name:'Hunt the Threat',desc:'Defeat the marked Elite — it blinks away when you get close and leaves a trap'},
  purge:{emoji:'🕯️',name:'Escort the Wisp',desc:'Defeat 10 monsters in the light of each lantern and guard it until it fills — stop red raiders from reaching the Wisp'},
  capture:{emoji:'🕳️',name:'Hunger Crack',desc:'The crack spreads on its own. Beat what crawls out of each hole, then seal the last one!'},
  defendNectar:{emoji:'🌺',name:'Defend Nectar',desc:'Protect one nectar flower. Stay close to heal it. If it falls, lose 20% of the goal and follow the marker to its replacement'},
  seasonCycle:{emoji:'🌦️',name:'Seasonal Harvest',desc:'Pick up petals from defeated monsters · choose the next season each time one is full · fill all four'},
  breakRoots:{emoji:'🐛',name:'Lure the Crown Root',desc:'A crown root burrows after you — stand by an anchor stone, then dodge so its strike smashes the stone'},
  cleanAir:{emoji:'🫧',name:'Flavourless',desc:'Colour and flavour are gone — stronger monsters · step on mirror shards and slay the Fog Wraiths inside for bonus loot'},
  /* v8.1.78 เจ้าของ: ภารกิจประจำด่าน Chapter 3 (แรงบันดาลใจ Breach / Strongbox / Expedition / Ritual / Delirium) */
  seedRift:{emoji:'🌀',name:'Seal the Seed Rift',desc:'The rift pulls you in — catch the seed carriers (quick, armored or splitting) before they feed it'},
  shakeTrees:{emoji:'🌳',name:'Shake the Hollow Trees',desc:'Shake each tree up to 3 times — more loot, more danger — then beat the Great Tree'},
  mirrorPath:{emoji:'🔮',name:'Mirror World',desc:'Step into the mirror — your reflection fights beside you and foes shatter like glass. Beware your own Shadow!'},
  vaultAltar:{emoji:'🗝️',name:'Vault Altar',desc:'A 2-round trial: pick a curse each round, then take the loot or risk it for more'},
  ultimatum:{emoji:'⚖️',name:'Sugar Crown Dare',desc:'4 rounds of stacking curses — take the pot, or risk it for more (losing costs half)'},
  lastLight:{emoji:'🏮',name:'Hold the Last Light',desc:'Keep at least one lantern burning — stand close to rekindle them, stop the light-stealing moths and grab ✨ wisps'},
  /* v8.1.81 เจ้าของ: League แบบ PoE ปรับเข้า lore · Legion → รูปปั้นโมจิแช่แข็ง เดินเข้าใกล้ = เติมสี → ตื่นมาสู้ */
  frozenPantry:{emoji:'🧊',name:'Frozen Pantry',desc:'Open the sugar jar, then walk near the frozen mochi to paint them back to life — beat them before they refreeze'},
  /* v8.1.82 League phase 2: Breach → Hunger’s Mouth · Blight → Creeping Roots */
  hungersMouth:{emoji:'🖐️',name:'Hunger’s Mouth',desc:'Touch the Hunger’s hand to open a mouth — kills inside keep it open, crumbs and chests wait inside until it closes · more kills, more Sugar'},
  creepingRoots:{emoji:'🌱',name:'Creeping Roots',desc:'Quick, thick and splitting roots crawl toward the nectar flower — stand on each root mother to cut its path'},
  /* v8.1.83 League phase 3: Harbinger → Hunger Herald · Ritual (แนว ก.) → Grandma’s Pot */
  hungerHerald:{emoji:'📯',name:'Hunger Herald',desc:'An untouchable herald beams power into monsters while its gates stay open — beat the empowered ones and its healers, boosters and possessors until it retreats'},
  grandmasPot:{emoji:'🍲',name:'Grandma’s Pot',desc:'The pot follows you — defeat monsters to fill it, then serve or cook on for more Flavor'},
  hungerDomain:{emoji:'🪨',name:'Hunger’s Belly',desc:'A Hunger Stone drops you into the Hunger’s belly — survive the flood, then face the Grabber'},
  hungerSiege:{emoji:'🏰',name:'Siege of the Hunger',desc:'Hold the circle while five gates pour monsters in — every kill inside fills the pot; stop the 💣 sappers and grab 📦 supplies'},
  grandmasGolem:{emoji:'🗿',name:'Patchwork Monster',desc:'Grandma’s Kitchen — collect parts, add optional flavors for more Sugar and defeat the monster you built'}
};
// Wave 2 is the miniboss. Fixed early missions give new players a reliable learning path on repeat runs.
const CH1_EARLY_WAVE_PLAN={
  0:{0:{type:'fill',tip:'Defeat enemies to fill the meter.'},1:{type:'survive',tip:'Keep moving and stay alive until the timer ends.'},3:{type:'hungerHerald',tip:'The Herald can’t be hurt — beat the glowing monsters it powers up.'},4:{type:'hunt',tip:'Follow 🎯 and defeat the marked enemies.'}},
  1:{1:{type:'survive',tip:'Keep moving and watch for pressure attacks.'},3:{type:'hunt',tip:'Follow 🎯 to the marked enemies and defeat them.'},4:{type:'purge',tip:'Fight in the lantern light and keep raiders away from the Wisp.'}},
  2:{1:{type:'capture',tip:'The crack spreads on its own. Clear each hole and seal the last one.'},3:{type:'purge',tip:'Defeat monsters in the light to relight each lantern.'},4:{type:'hunt',tip:'Follow 🎯 and defeat the marked guards.'}}
};
function earlyWaveMission(stage,wave){return CH1_EARLY_WAVE_PLAN[stage]?.[wave]||null;}
const HH_EMPOWER_GOAL=12;
const ULT_CURSES=[{id:'swarm',em:'🐜',name:'Double Swarm',v:.3},{id:'elite',em:'💀',name:'Elite Pack',v:.4},{id:'noheal',em:'🚫',name:'No Hearts',v:.45},{id:'bombs',em:'💣',name:'Ground Bombs',v:.35},{id:'shots',em:'🌀',name:'Bullet Rings',v:.4},{id:'drain',em:'🩸',name:'Sugar Drain',v:.3},{id:'ghosts',em:'👻',name:'Hungry Ghosts',v:.35},{id:'quake',em:'🌋',name:'Quake Lines',v:.4}],ULT_GOALS=['survive','slay','defend','collect'];
const FP_ARMY=[30,45],FP_DOME=760,FP_ROLES=['captain','tank','shooter','shooter'],FP_ROLE_LOOK={captain:{px:96,fs:46,tint:0xe8dcaa},tank:{px:88,fs:42,tint:0x8fb6d8},shooter:{px:64,fs:32,tint:0xb0d4ec},fast:{px:60,fs:30,tint:0xa8cfe8},dasher:{px:66,fs:32,tint:0xa0c4e4},basic:{px:72,fs:36,tint:0x9fc4e0}},FP_CRATES=[['sugar','sugar','gear','honeydrop'],['sugar','sugar','gear','honeydrop','recipeink','gear']],FP_CRATE_LOOK={sugar:{em:'🍬',name:'Sugar',edge:0x9fe0ff},gear:{em:'🎁',name:'Gear',edge:0xffd166},honeydrop:{em:'🍯',name:'Honey',edge:0xffc46b},recipeink:{em:'📜',name:'Recipe Ink',edge:0xc9b8ff},starsugar:{em:'🌟',name:'Star Sugar',edge:0xfff2a8}},FP_CAPTAIN_HP=1.8,FP_LEADERLESS=.75;   // v8.2.16 Frozen Pantry แบบกองทัพ
const WISP_LAN={n:4,hold:8,kills:10,r:170,fly:320,steal:2,touch:56,raid:7};   /* v8.3.268 Escort the Wisp · v8.3.278 เจ้าของ: สั้นไป → 4 ดวง ดวงละอย่างน้อย hold วิ */
const HUNT_THROW_R=300,HUNT_LOB_T=.85,HUNT_LOB_R=44,HUNT_WIND=.55,HUNT_FLEE=2.8,HUNT_THROW_CD=1.6,HUNT_STK_MAX=10,DEAL_SHOW_MS=1350,DEAL_FLIP_MS=200,DEAL_BIG=2.3,MC86_ORDER=['survive','fill','hunt','purge','capture','cleanAir','defendNectar','breakRoots','seasonCycle','seedRift','shakeTrees','mirrorPath','vaultAltar','lastLight','ultimatum','frozenPantry','hungersMouth','creepingRoots','hungerHerald','grandmasPot','grandmasGolem','hungerSiege','hungerDomain','miniboss','boss'],HH87_ART={heal:'hh87_healer',buff:'hh87_booster',possess:'hh87_possessor'},FP85_ROW={sugar:0,gear:1,honeydrop:2,recipeink:3,starsugar:4},STACK_ON=true,STACK_FROM=5,STACK_AT=18,STACK_MIN_LEFT=45,STACK_CHANCE=.7,STACK_POOL=['shakeTrees','mirrorPath','lastLight','hungerHerald','creepingRoots','grandmasGolem','grandmasPot'],STACK_CAT={capture:'zone',purge:'zone',cleanAir:'zone',defendNectar:'zone',lastLight:'zone',creepingRoots:'zone',grandmasPot:'zone',breakRoots:'zone',shakeTrees:'roam',mirrorPath:'roam',grandmasGolem:'roam',seedRift:'hunt',hungerHerald:'hunt',hunt:'hunt',fill:'hunt',frozenPantry:'global',hungersMouth:'global',vaultAltar:'global',ultimatum:'global',hungerSiege:'global',hungerDomain:'global',seasonCycle:'global'},ANT_SHOT_C11=[.8,1],WAVE_TIMED=true,WAVE_WRAP=8,MISSION_HALF_AT=.5,MISSION_WAVE_DUR={_:90,shakeTrees:130,hunt:80,purge:80,capture:115,frozenPantry:100,grandmasGolem:100,grandmasPot:100,hungerHerald:60,seedRift:75,breakRoots:100,vaultAltar:120,ultimatum:150,hungerDomain:120,seasonCycle:120},MISSION_TIMED_GOAL=['lastLight','creepingRoots','hungerSiege'],LL_MOTH_CD=[6,4.5],LL_MOTH_STEAL=30,LL_WISP_CD=14,HS_SAPPER_CD=8,HS_SAPPER_COST=5,HS_SUPPLY=[15,30],HD_PHASE=[.66,.33],GG_GOLD=.3,GG_REASK=15,GG_ESCORT=2,CR_KINDS={fast:{em:'🌱',c:0x9cff6b,type:'fast',spawn:.65,cut:2.2,name:'Quick root'},thick:{em:'🪵',c:0xc8955a,type:'tank',spawn:1.5,cut:3.2,name:'Thick root'},split:{em:'🌿',c:0xd9a6ff,type:'basic',spawn:1,cut:2.2,split:true,name:'Splitting root'}},CR_BRANCH_LIGHT=24,SR_KINDS=[['basic',.4],['fast',.25],['armored',.2],['split',.15]],SR_LOOK={basic:{c:0x9cff6b,type:'basic'},fast:{c:0xd8ff6b,type:'fast'},armored:{c:0x4f9a2a,type:'tank',worth:2},split:{c:0x6bffd0,type:'basic',split:true}},ST_TREES=[4,5],ST_KINDS=['fruit','hive','golden','mimic','bomb','candy'],ST_TINT={bomb:0xff9a7a,candy:0xffb3e0},ST_LUCK={total:[1,2,4],add:[1,1,2],risk:[.2,.45,.7],hold:1.4,stay:100,hp:3,hpEarly:1.5},ST_HIVE=5,HM_LORD_LIGHT=50,HM_LORD_FULL=80,HM_ELITE_LIGHT=25,HM_ELITE_FULL=40,HM_LIFE_LIGHT=16,HM_LIFE_FULL=14,HM_LIFE_MAX=25,HM_HAND_GROW=.8,HM_MIX=['basic','basic','fast','fast','shooter','tank'],HH_GATES=['swarm','brute','archer'],HH_GATE_LOOK={swarm:{em:'🐜',c:0xff9f6b,name:'Swarm'},brute:{em:'🛡️',c:0x8fb6d8,name:'Brute'},archer:{em:'🏹',c:0x9cff6b,name:'Archer'}},HH_DUR=60,HH_ORBIT=260,HH_BEAM_R=560,HH_BEAM_CD=[2.6,2],HH_POW={hp:1.6,spd:1.2,dmg:1.25},HH_MINIONS=['heal','buff','possess'],HH_MIN_LOOK={heal:{em:'💚',name:'Healer',c:0x6dffb4,type:'basic'},buff:{em:'🎺',name:'Booster',c:0xffd166,type:'basic'},possess:{em:'👻',name:'Possessor',c:0xe8e8ff,type:'fast'}},HH_MIN_MAX=4,HH_HEAL_R=170,HH_HEAL=.04,HH_BUFF_CD=6,HH_GEAR_AT=8;   // v8.2.17 ภารกิจขัดเกลารอบ 2
const SIG_MISSIONS=['seedRift','shakeTrees','mirrorPath','vaultAltar','lastLight','ultimatum','frozenPantry','hungersMouth','creepingRoots','hungerHerald','grandmasPot','grandmasGolem','hungerSiege','hungerDomain'];
/* v8.1.164 เจ้าของ: ภารกิจกระจุก (เจอแต่ Hunt/Capture/Escort) → ภารกิจประจำด่านที่เคยเจอ (หรือด่านนั้นผ่านแล้ว) เข้า pool กลาง แล้วสุ่มไปแทนช่อง Capture/Escort/Survive ในด่านอื่น 60% · ไม่เอา Seasonal Harvest (ผูกกับฤดูของ C2-4) · บ้านของภารกิจ = ด่านที่โหลดอาร์ตของมัน */
const MISSION_HOME={hungerHerald:0,hungersMouth:1,grandmasPot:2,frozenPantry:3,grandmasGolem:4,cleanAir:6,shakeTrees:11,mirrorPath:12,vaultAltar:13},MISSION_CUT=['lastLight','creepingRoots','breakRoots','defendNectar','seasonCycle'],MISSION_ROAM_CHANCE=.6;
const C1_LATER_LEAGUE=['hungersMouth','grandmasPot','grandmasGolem'];
/* v8.2.6 เจ้าของ: สำรับภารกิจ — ด่านละ 1 ใบประจำด่าน + ที่เหลือจั่วจากสำรับกลาง (ไม่ซ้ำจนกว่าจะครบรอบ) · C1-1 รอบแรกล็อกแผนสอน · แจกไพ่ก่อนเริ่มด่าน */
const FILL_TARGET_MAX=35;
/* v8.3.153 เจ้าของ: Horde Rush = การ์ดสุ่มในสำรับตั้งแต่ C1-3 · ฝูงตัวเบา ~100 ตัว (ตีทีเดียวตาย ชนเบา ไม่ยิง) ทะลักเข้ามา 10 วิหลังเริ่มเวฟ · EXP ¼ · ยกเพดานบนจอชั่วคราว (+HORDE_N) · FPS ตกลดจำนวน 25%/ระดับ */
/* v8.3.154 เจ้าของ: การ์ด Combat Situation พิเศษ 4 ใบ (แทนการ์ดสถานการณ์ปกติของเวฟนั้น) · ใบละ SITU_RATE=10%/เวฟ (รวม 40%) · ตั้งแต่ C1-3 · ไม่ออกเวฟมินิบอส/บอส · อัปเรทใน Mission Atlas 3 ขั้น (⭐ 1/2/3) ขั้นละ +5% */
const SITU_SPECIAL=[{id:'horde',name:'Horde Rush',emoji:'🌊',hint:'A huge horde floods in — sweep them up'},{id:'frenzy',name:'Frenzy',emoji:'⚡',hint:'Every monster this wave is faster but frailer'},{id:'shooterAmbush',name:'Shooter Ambush',emoji:'🎯',hint:'Shooters surround you — break out of the ring'},{id:'eliteSquad',name:'Elite Squad',emoji:'👑',hint:'An elite squad arrives together'}];
/* v8.3.169 ใบ 117 ภาพหน้าการ์ดสถานการณ์: id → [แผ่น, ช่อง] · ไม่มีภาพ = อีโมจิเดิม */
const SIT_CARD_ART=(()=>{ const o={}; for(const [k,ids] of [['sc117_common',['ambush','fortress','barrage','stampede','pincer','commander','hazard_shift','hunter_pack','last_stand','crossfire','shield_wall','spiral_swarm','sniper_line','dasher_wave','twin_flanks','boiling_floor','juggernaut','mortar_rain','box_in','relay_runners','healer_cult','mirror_squad','minefield','blitz_rush']],['sc117_rare',['spore_bloom','splitters','elite_duo','sniper_nest','shield_carrier','shrinking_arena','root_lure','hot_potato','syrup_floor','giant_tiny','red_light','pinata_parade']],['sc117_epic',['golden_caravan','blessing_circle','secret_ingredient','elite_triumvirate','rift_tear','secret_feast','rainbow_stampede','rift_overdrive','vault_guard','starfall','horde','frenzy','shooterAmbush','eliteSquad']]])ids.forEach((id,i)=>{ o[id]=[k,i]; }); return o; })();
function sitCardArt(id){ return (id&&SIT_CARD_ART[id])||null; }
const SITU_RATE=.10,SITU_RANK_COST=[1,2,3],SITU_AT=10,FRENZY_SPD=1.5,FRENZY_HP=.8,AMBUSH_N=12,AMBUSH_R=260,SQUAD_N=4,SQUAD_R=280;
/* v8.3.155 เจ้าของ: การ์ดแบบกาชา = ทุกใบมีเรทของตัวเองในกองเดียว · Combat: การ์ดพิเศษใบละ 10% + การ์ดปกติตามเทียร์ (รวม 100%) · ตัวคูณเดิม: ธีมด่าน ×2 · C1 Epic+ ×0.5 · ไม่ซ้ำ 6 ใบล่าสุด
   ภารกิจรอง (v8.3.256 เจ้าของ): กองกลางกองเดียว ทุกใบน้ำหนักเท่ากัน · ด่านที่เจอครั้งแรกออกแน่นอน แล้วจึงเข้ากอง · อัปเรทรายใบใน Atlas 3 ขั้น (⭐ 1/2/3) = ×1.5/×2/×3 · โชว์ % เฉพาะหน้า Atlas */
const FP_HUD_TAG=true,SIDE_ONE_PER_WAVE=true,SIDE_DEAL_N=3,SIDE_DEAL_N_FIRST=2,SIT_STORY_REPEAT=true;   /* v8.3.156 เจ้าของ: ภารกิจรอง 3 ใบ/ด่าน · การ์ดทั้ง 2 กองออกซ้ำได้ · v8.3.157 ด่าน 1 (C1-1) แจก 2 ใบ */
function sideDealN(i){ return (i|0)===0?SIDE_DEAL_N_FIRST:SIDE_DEAL_N; }
const CARD_RATE={common:1.5,rare:1.25,epic:1.2,legend:.8,mythic:.3},SITU_SPECIAL_RATE=10,SIDE_RATE=1,CARD_RANK_MUL=[1,1.5,2,3];
const HORDE_FROM=2,HORDE_N=200,HORDE_XP=.25,HORDE_AT=10,HORDE_WARN=2,HORDE_BATCH=50,HORDE_STEP=1,HORDE_DMG=.5,HORDE_SCALE=.85;
const MISSION_DECK=true,MISSION_DECK_BASE=['fill','survive','hunt','purge','capture'],MISSION_DECK_SKIP=['seasonCycle','seedRift'];
/* v8.2.5 หน้า Missions: เรียงตามด่าน · ภารกิจทั่วไป · Delve */
function missionStageTag(i){ return 'C'+(Math.floor(i/5)+1)+'-'+(i%5+1); }
function missionCodexPages(){ const lead=i=>(STAGES[i]&&STAGES[i].lead)||null,ch=c=>{const rows=[];for(let i=c*5;i<c*5+5&&i<STAGES.length;i++){const t=lead(i);if(t&&WAVE_OBJECTIVES[t])rows.push({t,where:missionStageTag(i)});}return rows;};
  return [{title:'Every stage',rows:['fill','survive','hunt','purge','capture'].map(t=>({t,hint:'Shows up in any stage — keep playing'}))},
    {title:'Chapter 1',rows:ch(0)},{title:'Chapter 2',rows:ch(1)},{title:'Chapter 3',rows:ch(2)},
    {title:'Root Hollow',rows:[{t:'ultimatum',where:'Root Hollow',hint:'Find a Dare room in the Root Hollow'},{t:'hungerSiege',where:'Root Hollow',hint:'Find a Siege room in the Root Hollow'},{t:'hungerDomain',where:'Root Hollow',hint:'Use a Hunger Stone in the Root Hollow'}]}]; }
function missionSeenMap(){ const d=(typeof Save!=='undefined'&&Save.data)||{},o=Object.assign({},d.seenMissions||{},d.missionLog||{}),ss=d.stageStars||{};
  if(ss[0]>0){o.fill=1;o.survive=1;o.hunt=1;} if(ss[1]>0)o.purge=1; if(ss[2]>0)o.capture=1;   // ข้อมูลเก่าก่อน v8.2.5: แผนสอน C1-1..C1-3 รับประกันว่าเจอแล้ว
  return o; }   // v8.1.114 ไม่โผล่ใน Chapter 1 รอบแรก
/* v8.1.116 เจ้าของ (รีวิวภารกิจ ข้อ 3): รางวัลประจำภารกิจ · แสดงในการ์ดเปิดภารกิจ/แท่นเริ่มก่อนเล่น · ได้เพิ่มตอนสำเร็จ (ช่วง 6+ / 11+ ได้เพิ่ม +1) */
const MISSION_REWARDS={fill:['transmute',1],survive:['transmute',1],hunt:['gear',1],purge:['transmute',1],capture:['transmute',2],cleanAir:['transmute',1],defendNectar:['transmute',2],seasonCycle:['starsugar',1],breakRoots:['recipeink',1],seedRift:['transmute',3],shakeTrees:['transmute',2],mirrorPath:['recipeink',1],vaultAltar:['gear',1],lastLight:['transmute',2],ultimatum:['starsugar',1],frozenPantry:['transmute',3],hungersMouth:['starsugar',1],creepingRoots:['transmute',2],hungerHerald:['recipeink',1],grandmasPot:['recipeink',2],grandmasGolem:['gear',1],hungerSiege:['starsugar',1],hungerDomain:['starsugar',2]};
/* v8.2.27 ความยากของภารกิจไว้เรียงเวฟ ง่าย→ยาก (1 ทั่วไป · 2 ภารกิจประจำด่าน · 3 ภารกิจใหญ่) */
/* v8.2.28 SCAMPER รอบ 2 */
const A21_FAMS={"momo_shot":3,"momo_hit":2,"momo_ricochet":3,"momo_sniper":3,"momo_shotgun":3,"mint_needle":3,"mint_shard":3,"cocoa_firefist":3,"cocoa_finisher":3,"cocoa_rocket":3,"cocoa_titan":3,"taro_arc":3,"taro_spark":3,"sesame_flare":3,"lime_arrow":3,"pomelo_punch":3,"bloodorange_spell":3,"hit_mochi":4,"hit_armor":4,"hit_ice":4,"hit_plant":4,"hit_crystal":4,"critical":4};   /* v8.2.85 เสียงโจมตี/ตีโดนแบบสุ่ม (A21) */
const A21_REF={sfx_strawberry_sniper_shot:'momo_sniper',sfx_shotgun:'momo_shotgun',sfx_mint_lance_launch:'mint_needle',sfx_mint_barrage_volley:'mint_shard',sfx_cocoa_fire_fist:'cocoa_firefist',sfx_cocoa_fire_finisher:'cocoa_finisher',sfx_cocoa_rocket_launch:'cocoa_rocket',sfx_cocoa_titan_slam:'cocoa_titan',sfx_taro_chain:'taro_arc',sfx_yz_arrow:'lime_arrow',sfx_yz_bite:'pomelo_punch',sfx_yz_orb:'bloodorange_spell'};
const A21_PRE={momo_shot:'sfx_a31_',momo_hit:'sfx_a31_'};   /* v8.3.102 A31 ใช้ระบบสุ่มเดียวกับ A21 แต่คีย์ขึ้นต้น sfx_a31_ */
const A21_HERO={momo:['momo_shot','momo_hit','momo_ricochet','momo_sniper','momo_shotgun'],mint:['mint_needle','mint_shard'],cocoa:['cocoa_firefist','cocoa_finisher','cocoa_rocket','cocoa_titan'],taro:['taro_arc','taro_spark'],sesame:['sesame_flare'],yuzu:['lime_arrow','pomelo_punch','bloodorange_spell']};
/* v8.3.200 เจ้าของ 24 ธ.ค.: Lure the Crown Root = เหตุการณ์สุ่มแบบ Seed Rift (ไม่ใช่ภารกิจ) · รากไล่ 20 วิ · Ch2 ขึ้นไป 15%/เวฟ · C2-5 35% */
/* v8.3.203 เจ้าของ 24 ธ.ค.: Sticky Mochi = เหตุการณ์สุ่ม มอนธรรมดาที่อยู่ใกล้กันรวมเป็นก้อน · 15%/เวฟ ตั้งแต่ C1-3 · 1 ครั้ง/ด่าน · 25 วิ */
const SM_ON=true,SM_FROM=2,SM_CHANCE=.15,SM_AT=[8,20],SM_DUR=25,SM_R=95,SM_MAX=12,SM_BLOBS=3,SM_HP=1.3,SM_XP=1.5,SM_TICK=.35,SM_DMG=.08,SM_SLOW=.04,SM_GROW=.42,SM_TINT=0xffb3d9;
const CR_EVENT_ON=true,CR_EVENT_FROM=5,CR_EVENT_HOME=9,CR_EVENT_CHANCE=[.15,.35],CR_EVENT_AT=[8,20],CR_EVENT_DUR=20,CR_EVENT_WARN=1.5;
const HS_EVENT_ON=true,HS_EVENT_FROM=5,HS_EVENT_HOME=8,HS_EVENT_CHANCE=[.15,.35],HS_EVENT_AT=[8,20],HS_EVENT_DUR=20,HS_EVENT_NEED=12;   /* v8.3.269 เจ้าของ: Seasonal Harvest = เหตุการณ์สุ่ม 1 ฤดูต่อครั้ง (เดิมเป็นภารกิจ) */
const SR_EVENT_WARN=1.5,SR_EVENT_ON=true,SR_EVENT_FROM=5,SR_EVENT_HOME=10,SR_EVENT_CHANCE=[.15,.35],SR_EVENT_AT=[8,20],SR_EVENT_DUR=20,SR_EVENT_PULL=35,SR_EVENT_GAP=1.6,SR_EVENT_SPILL=2;   /* v8.2.83 Seed Rift = เหตุการณ์สุ่ม */
const BOSS_TWIST_ON=true,BOSS_TWIST_AT=[.6,.3],BOSS_TWIST_DUR=15,BOSS_TWIST_RATE={roots:1.4,seeds:1.5,fruit:1.3},BOSS_SEED_HATCH=3,BOSS_DARK_SPD=1.3,BOSS_SHADOWS=3,BOSS_TWIST_SUGAR=[4,.8],BOSS_TWIST_BOX=true;   /* v8.2.83 ลูกเล่นบอส (แทนภารกิจบอส) */
const BOSS_TWIST={5:['roots','fruit'],6:['seeds','dark'],7:['fruit','roots'],8:['dark','seeds'],9:['roots','shadows'],10:['seeds','fruit'],11:['dark','roots'],12:['shadows','seeds'],13:['fruit','dark'],14:['roots','shadows']};
const BOSS_TWIST_DEF={roots:{emoji:'🌱',name:'Root Surge',desc:'Roots crawl out of the boss and spit monsters'},seeds:{emoji:'🌰',name:'Seed Rain',desc:'Step on the seeds before they hatch'},fruit:{emoji:'🍎',name:'Falling Fruit',desc:'Fruit bombs rain down — keep moving'},dark:{emoji:'🌑',name:'Frenzy Dark',desc:'The light dims and monsters go wild'},shadows:{emoji:'🪞',name:'Boss Shadows',desc:'The boss calls its shadows to fight'}};
const GOLD_WAVE_CHANCE=.05,GOLD_WAVE_MUL=2,GOLD_TINT=0xffd76a,FIRST_TIME_MUL=1.2,BOSS_MISSION_ON=false,BOSS_MISSION_AT=.6,BOSS_MISSION_DUR=45,BOSS_MISSION={5:'creepingRoots',6:'seedRift',7:'shakeTrees',8:'lastLight',9:'creepingRoots',10:'seedRift',11:'lastLight',12:'mirrorPath',13:'shakeTrees',14:'creepingRoots'};
/* v8.2.30 เจ้าของ (SCAMPER รอบ 3B): Mission Atlas · แต้ม ⭐ กองเดียว · ทุกภารกิจมีต้นไม้ 3 ขั้น × เลือก 1 ใน 2 · เพดาน (cap) บังคับให้เลือก · Focus ภารกิจโปรด ×2 · เปิดหลังจบ Chapter 2 */
const MA_COST=[1,2,3],MA_CAP0=15,MA_CAP_CH3=15,MA_CAP_DELVE=2,MA_CAP_MAX=90,MA_FOCUS_AT=[20,50,90],
  MA_TREE=[[{id:'a',em:'⏳',name:'Steady Hands',desc:'+15% mission time',fx:{time:1.15}},{id:'b',em:'💠',name:'Deep Pockets',desc:'+1 mission currency',fx:{cur:1}}],
    [{id:'a',em:'🔥',name:'Hard Mode',desc:'25% harder · rewards ×1.35',fx:{hard:1.25,rw:1.35}},{id:'b',em:'🎁',name:'Gear Hunt',desc:'35% chance of a Gear box',fx:{box:.35}}],
    [{id:'a',em:'🎰',name:'Jackpot',desc:'12% chance: rewards ×3',fx:{jackpot:.12}},{id:'b',em:'👑',name:'Champion',desc:'40% harder · rewards ×1.6 · +1 Star Sugar',fx:{hard:1.4,rw:1.6,star:1}}]];
function maTypes(){ return (typeof MC86_ORDER!=='undefined'?MC86_ORDER:[]).filter(t=>t!=='miniboss'&&t!=='boss'&&!(typeof MISSION_CUT!=='undefined'&&MISSION_CUT.includes(t))&&typeof WAVE_OBJECTIVES!=='undefined'&&WAVE_OBJECTIVES[t]); }
function maData(){ const d=(typeof Save!=='undefined'&&Save.data)||{}; const m=d.matlas&&typeof d.matlas==='object'?d.matlas:(d.matlas={pts:0,nodes:{},focus:[]}); if(!m.nodes)m.nodes={}; if(!Array.isArray(m.focus))m.focus=[]; if(typeof MISSION_CUT!=='undefined'&&m.focus.some(t=>MISSION_CUT.includes(t)))m.focus=m.focus.filter(t=>!MISSION_CUT.includes(t));   /* v8.3.200 ภารกิจที่ตัด = คืนช่อง Focus */ m.pts=m.pts|0; if(m.situ){ const c=m.card||(m.card={}); for(const k in m.situ)if(m.situ[k])c['sp:'+k]=m.situ[k]|0; delete m.situ; } return m; }   /* v8.3.155 ย้ายขั้น situ เดิม → card */
function maUnlocked(){ return typeof storyCleared==='function'&&storyCleared()>=10; }
function maCap(){ if(!maUnlocked())return 0; let c=MA_CAP0+(storyCleared()>=15?MA_CAP_CH3:0)+(typeof maStarCap==='function'?maStarCap():0); try{ const best=(Save.data.delve&&Save.data.delve.best)|0; c+=MA_CAP_DELVE*Math.floor(best/5); }catch(e){} return Math.min(MA_CAP_MAX,c); }
function maSpent(){ const m=maData(); let n=0; for(const t in m.nodes){ if(typeof MISSION_CUT!=='undefined'&&MISSION_CUT.includes(t))continue;   /* v8.3.130 ภารกิจที่ยุบ = คืนแต้ม */ const a=m.nodes[t]||[]; for(let i=0;i<3;i++)if(a[i])n+=MA_COST[i]; } const cd=m.card||{}; for(const k in cd)if(!(k.startsWith('sit:')&&typeof SIT_POOL!=='undefined'&&!SIT_POOL.some(q=>'sit:'+q.id===k)))/* v8.3.200 การ์ดที่ตัด = คืนแต้ม */n+=maCardCost(Math.max(0,Math.min(3,cd[k]|0))); return n; }
function maFree(){ const m=maData(); return Math.max(0,Math.min(m.pts,maCap())-maSpent()); }
function maFocusSlots(){ const p=maData().pts; return MA_FOCUS_AT.filter(v=>p>=v).length; }
function maFx(type){ const out={time:1,cur:0,hard:1,rw:1,box:0,jackpot:0,star:0}; if(!maUnlocked())return out; const a=(maData().nodes[type])||[];
  for(let i=0;i<3;i++){ const c=a[i]; if(!c)continue; const n=MA_TREE[i][c-1]; if(!n)continue; for(const k in n.fx){ if(k==='time'||k==='hard'||k==='rw')out[k]*=n.fx[k]; else out[k]+=n.fx[k]; } } return out; }
/* เลือกโหนด: ต้องเลือกขั้นก่อนหน้าแล้ว · แต้มพอ · เลือกซ้ำ = ถอด (ถอดขั้นที่สูงกว่าด้วย) · คืน true เมื่อเปลี่ยน */
function maPick(type,tier,choice){ const m=maData(),a=(m.nodes[type]=(m.nodes[type]||[0,0,0]).slice(0,3)); while(a.length<3)a.push(0);
  if(a[tier]===choice){ for(let i=tier;i<3;i++)a[i]=0; return true; } if(tier>0&&!a[tier-1])return false; const need=a[tier]?0:MA_COST[tier]; if(need>maFree())return false; a[tier]=choice; return true; }
function maReset(){ const m=maData(); m.nodes={}; m.card={}; }
/* v8.3.155 อัปเรทรายใบ (Situation พิเศษ 'sp:' · Situation ปกติ 'sit:' · ภารกิจรอง 'side:') ขั้น 0–3 · ใช้แต้มเดียวกับ Atlas */
function maCardRank(k){ if(typeof maUnlocked==='function'&&!maUnlocked())return 0; const c=maData().card||{}; return Math.max(0,Math.min(3,c[k]|0)); }
function maCardCost(r){ let n=0; for(let i=0;i<r;i++)n+=SITU_RANK_COST[i]; return n; }
function maCardSet(k,r){ const m=maData(),c=m.card||(m.card={}),cur=c[k]|0; r=Math.max(0,Math.min(3,r)); if(r>cur&&maFree()<maCardCost(r)-maCardCost(cur))return false; c[k]=r; return true; }
function cardRankMul(k){ return CARD_RANK_MUL[maCardRank(k)]||1; }
function situRate(id){ return SITU_SPECIAL_RATE*cardRankMul('sp:'+id)/100; }
function sideKey(m){ return (m&&(m.mission||m.key))||''; }
function cardPct(v){ return (v>=10?Math.round(v):Math.round(v*10)/10)+'%'; }
function maCardKeys(){ const o=[]; if(typeof SITU_SPECIAL!=='undefined')for(const s of SITU_SPECIAL)o.push('sp:'+s.id);
  if(typeof SIT_POOL!=='undefined')for(const r of ['mythic','legend','epic','rare','common'])for(const s of SIT_POOL)if((s.rarity||'common')===r)o.push('sit:'+s.id);
  const seen=new Set(); for(const m of [...(typeof C1_SIDE_EVENTS!=='undefined'?C1_SIDE_EVENTS:[]),...(typeof C2_SIDE_MISSIONS!=='undefined'?C2_SIDE_MISSIONS:[])]){ const k='side:'+sideKey(m); if(!seen.has(k)){ seen.add(k); o.push(k); } } return o; }
function maCardInfo(k){ const i=k.indexOf(':'),p=k.slice(0,i),id=k.slice(i+1);
  if(p==='sp'){ const s=(typeof SITU_SPECIAL!=='undefined'?SITU_SPECIAL:[]).find(q=>q.id===id); return s&&{emoji:s.emoji,art:typeof sitCardArt==='function'?sitCardArt(s.id):null,name:s.name,hint:s.hint,kind:'Special situation',col:0xc9a3ff,rate:r=>cardPct(SITU_SPECIAL_RATE*CARD_RANK_MUL[r])+' per wave'}; }
  if(p==='sit'){ const s=(typeof SIT_POOL!=='undefined'?SIT_POOL:[]).find(q=>q.id===id); if(!s)return null; const r=s.rarity||'common',M=(typeof SIT_RARITY_META!=='undefined'&&SIT_RARITY_META[r])||{}; return {emoji:(typeof C1_SIT_EMOJI!=='undefined'&&C1_SIT_EMOJI[s.pattern])||'⚔️',art:typeof sitCardArt==='function'?sitCardArt(s.id):null,name:s.name,hint:s.hint,kind:(M.label||'Common')+' situation',col:M.bar||0xffd166,rate:q=>cardPct((CARD_RATE[r]||1)*CARD_RANK_MUL[q])+' per wave'}; }
  if(p==='side'){ const m=[...(typeof C1_SIDE_EVENTS!=='undefined'?C1_SIDE_EVENTS:[]),...(typeof C2_SIDE_MISSIONS!=='undefined'?C2_SIDE_MISSIONS:[])].find(q=>sideKey(q)===id); if(!m)return null; const o=(typeof WAVE_OBJECTIVES!=='undefined'&&WAVE_OBJECTIVES[m.mission])||{}; return {emoji:m.icon||o.emoji||'✨',name:m.name||o.name||id,hint:o.desc||'Side event in Story stages',kind:'Side event',col:0x8ee04b,rate:q=>'draw weight ×'+CARD_RANK_MUL[q]}; }
  return null; }
function maToggleFocus(type){ const m=maData(),i=m.focus.indexOf(type); if(i>=0){ m.focus.splice(i,1); return true; } if(m.focus.length>=maFocusSlots())return false; m.focus.push(type); return true; }
const FLOAT_MAX=5,MISSION_JUICE_STOP=90,MISSION_PULL_MS=600;
const MISSION_TIER={survive:1,fill:1,hunt:1,purge:1,capture:1,cleanAir:1,defendNectar:1,breakRoots:2,seasonCycle:2,seedRift:2,shakeTrees:2,mirrorPath:2,lastLight:2,vaultAltar:3,ultimatum:3,frozenPantry:3,hungersMouth:3,creepingRoots:3,hungerHerald:3,grandmasPot:3,grandmasGolem:3,hungerSiege:3,hungerDomain:3};
const LEAGUE_MISSIONS=['frozenPantry','hungersMouth','hungerHerald','grandmasPot','grandmasGolem','hungerSiege','hungerDomain'];
/* v8.1.85 League phase 6 (Metamorph → Grandma’s Golem): ชิ้นรสจาก Elite · แต่ละชิ้นให้สกิลโกเลม */
const KITCHEN_FLAVORS=[
  {k:'spicy',em:'🌶',label:'Damage +25%',bonus:20},
  {k:'fizzy',em:'⚡',label:'Speed +20%',bonus:15},
  {k:'salty',em:'🧂',label:'HP +30%',bonus:15},
  {k:'sour',em:'🍋',label:'Acid trail',bonus:20},
  {k:'sweet',em:'🍯',label:'Heals once',bonus:15},
  {k:'bitter',em:'🫚',label:'3 shields',bonus:20}
];
const GOLEM_PARTS=[{k:'head',em:'👹',name:'Head',skill:'5-shot spray'},{k:'arms',em:'🦾',name:'Arms',skill:'ground slam'},{k:'legs',em:'🦿',name:'Legs',skill:'charge'},{k:'body',em:'🛢️',name:'Body',skill:'HP +20%'},{k:'back',em:'🪽',name:'Back',skill:'shot ring'},{k:'heart',em:'💗',name:'Heart',skill:'calls helpers'}];   // v8.3.273 6 ช่องของ Patchwork Monster
const CH1_OBJECTIVE_COLORS=[0x9dff45,0x72e8d1,0xff8a5a,0x9fe0ff,0xd59cff];

const STAGE_SWARM_BEATS = [
  {title:'The Acid Crystal Summons the Nest',sub:'Every ant caste turns to defend the hatchery at once'},
  {title:'Sewage Pressure Bursts',sub:'Swarms from nearby pipes are forced into the same room'},
  {title:'The Furnace Alarm Blares',sub:'The machine releases furnace guards from every belt'},
  {title:'The Cell Seal Breaks',sub:'Wardens and forgotten spirits pour out together'},
  {title:'The Call of Hunger',sub:'Servants from every kitchen floor answer the bitter crown'},
  {title:'The Canopy Blooms Off-Season',sub:'Roots, toxic plants and memory fragments wake across the ferment garden'},
  {title:'The Marsh Breathes as One',sub:'Every fungal body shares the same threads and closes around the pocket of clean air'},
  {title:'The Royal Hive Takes Flight',sub:'Every wing beat follows the Queen while the flowers fight to stay alive'}
];

/* ---- CHAPTERS: แต่ละบทชี้ช่วง global stage index ของตน ---- */
// 🌀 Mochi Rift (endgame v4.74) — ด่านสุ่ม + mod สุ่ม ตาม Tier · ชนะ = Rift Key (ใช้เปิด Pinnacle Boss)
const RIFT_MODS=[
  {id:'frenzy',emoji:'😡',name:'Frenzied',desc:'Enemies hit 25% harder',hp:1,dmg:1.25,reward:1.20},
  {id:'bulwark',emoji:'🛡️',name:'Bulwark',desc:'Enemies have 35% more HP',hp:1.35,dmg:1,reward:1.20},
  {id:'nightfall',emoji:'🌑',name:'Nightfall',desc:'+20% enemy HP and damage',hp:1.2,dmg:1.2,reward:1.30},
  {id:'treasure',emoji:'💰',name:'Treasure Trove',desc:'+15% enemy HP · big reward bonus',hp:1.15,dmg:1,reward:1.35},
  {id:'glass',emoji:'🔪',name:'Razor Edge',desc:'Enemies hit 40% harder but have less HP',hp:0.85,dmg:1.4,reward:1.25},
  {id:'titan',emoji:'🗿',name:'Titanic',desc:'Enemies have 55% more HP',hp:1.55,dmg:1,reward:1.30}
];
const SUGAR_RUSH_SEC=5;
const REPLAY_GOAL=240, REPLAY_QUOTA=340, REPLAY_EV_MIN=60, REPLAY_EV_MAX=90;   // v7.8.48 เจ้าของ: replay ไม่มีตัดเวลา ต้องฆ่าครบเท่านั้น
const PINNACLE_KEY_COST=3, RECIPE_PAR=170, RECIPE_HUNGER_CAP=180, RECIPE_TIME_CAP=300, RECIPE_FRAGS_PER_KEY=4, RECIPE_BOSS_HP=0.7;   // R10: บอส recipe เบาลง 30% ให้รันจบใน ~2-3 นาที แต่ยังสเกลตาม tier
// 📜 Recipe Maps (endgame Phase R · R1 = data model + stash) — แผนที่แบบ PoE: ธีม(ด่าน)+Tier+mods
const RECIPE_BAG_MAX=30, RECIPE_TIER_MAX=16;
const RECIPE_RARITY={normal:{label:'Normal',color:'#e6dcf0',hex:0x8d8499,mods:0},magic:{label:'Magic',color:'#7fb6ff',hex:0x4a7dff,mods:1},rare:{label:'Rare',color:'#ffd166',hex:0xe0a526,mods:2}};
// R4: mod ที่เปลี่ยนกลไก (เฉพาะ Recipe) — รางวัลสูงกว่า mod ตัวเลขล้วน (กฎเหล็ก)
const RECIPE_MECH_MODS=[
  {id:'haste',emoji:'💨',name:'Sugar Rush',desc:'Enemies move 30% faster',hp:1,dmg:1,reward:1.30,mech:true},
  {id:'volatile',emoji:'💥',name:'Volatile',desc:'Enemies burst into a hazard when they die',hp:1,dmg:1,reward:1.35,mech:true},
  {id:'noheal',emoji:'🚫',name:'Starving',desc:'No healing: heal drops and regen do nothing',hp:1,dmg:1,reward:1.45,mech:true},
  {id:'horde',emoji:'🐜',name:'Horde',desc:'Far more enemies spawn · meter fills faster',hp:0.9,dmg:1,reward:1.25,mech:true},
  // v6.63: mod ที่เปลี่ยนวิธีเล่นจริง (play:true) — ทุกถ้ำที่มี mod จะได้อย่างน้อย 1 ตัว
  {id:'splitter',emoji:'🧫',name:'Splitting Jelly',desc:'Enemies split into 2 fast minis when they die',hp:0.85,dmg:1,reward:1.35,mech:true,play:true},
  {id:'restless',emoji:'🏃',name:'Restless Floor',desc:'Standing still for over 1s burns 4% max HP/s',hp:1,dmg:1,reward:1.35,mech:true,play:true},
  {id:'shrink',emoji:'⭕',name:'Closing Pot',desc:'The safe zone shrinks over time · outside it burns',hp:1,dmg:1,reward:1.40,mech:true,play:true},
  {id:'elitepack',emoji:'💀',name:'Elite Pack',desc:'Elites arrive far more often',hp:1,dmg:1,reward:1.40,mech:true,play:true},
  {id:'twinboss',emoji:'👥',name:'Bodyguard',desc:'The boss arrives with a giant elite bodyguard',hp:1,dmg:1,reward:1.40,mech:true,play:true}
];
// v6.32: เงื่อนไข Pact เดิมย้ายมาเป็น mod ของถ้ำ (ไม่มีหน้า Pact แล้ว)
const RECIPE_PACT_MODS=[
  {id:'tyrant',emoji:'👑',name:'Gluttonous Boss',desc:'Boss +50% HP',hp:1,dmg:1,reward:1.30,mech:true,pact:{boss:2}},
  {id:'frail',emoji:'💔',name:'Brittle Shell',desc:'You start with −20% max HP',hp:1,dmg:1,reward:1.30,mech:true,pact:{frail:2}},
  {id:'ravenous',emoji:'⏳',name:'Ravenous Clock',desc:'Hunger Meter needs +40% kills · mission rooms: 20s less time',hp:1,dmg:1,reward:1.25,mech:true,pact:{hunger:2}},
  {id:'pantry',emoji:'🥣',name:'Empty Pantry',desc:'Healing −50%',hp:1,dmg:1,reward:1.20,mech:true,pact:{heal:1}}
];
const RECIPE_MODS=RIFT_MODS.concat(RECIPE_MECH_MODS,RECIPE_PACT_MODS);
function recipeModDef(id){ return RECIPE_MODS.find(q=>q.id===id); }
// ต้นทุนคราฟต์ recipe (currency เดิมของ Affix Forge)
// R6: Atlas — จำ Tier สูงสุดที่เคลียร์ต่อธีม · แต้ม = เคลียร์ครั้งแรก 1 + ทุก 4 Tier อีก 1 (T4/T8/T12/T16)
function atlasData(){ if(!Save.data.atlas||typeof Save.data.atlas!=='object')Save.data.atlas={}; return Save.data.atlas; }
// v6.19 (Atlas Map M1-M4): แผนที่การเดินทาง 3 ชั้น · Mochitopia (ล่าง) → ครัว → สวน → บัลลังก์ → Pinnacle (บน)
const ATLAS_LAYERS=[{name:'Kitchen Ring',emoji:'🍳',stages:[0,1,2,3,4],tierMax:5,color:0x66d3b3},{name:'Garden Ring',emoji:'🌿',stages:[5,6,7,8,9],tierMax:10,color:0xb98cff},{name:'Throne Ring',emoji:'👑',stages:[10,11,12,13,14],tierMax:16,color:0xffd166}];
function atlasLayerOf(si){ return ATLAS_LAYERS.findIndex(L=>L.stages.includes(si)); }
function atlasNeighbors(si){ const L=atlasLayerOf(si); if(L<0)return []; const st=ATLAS_LAYERS[L].stages,k=st.indexOf(si),out=[];
  if(k>0)out.push(st[k-1]); if(k<st.length-1)out.push(st[k+1]);
  if(L>0)out.push(ATLAS_LAYERS[L-1].stages[k]); if(L<ATLAS_LAYERS.length-1)out.push(ATLAS_LAYERS[L+1].stages[k]); return out.filter(i=>STAGES[i]&&STAGES[i].ready!==false); }
function atlasHubLinks(){ return [ATLAS_LAYERS[0].stages[2]]; }
function atlasNodeCleared(si){ return (atlasData()[si]|0)>0; }
function atlasNodeOpen(si){ if(!STAGES[si]||STAGES[si].ready===false)return false; if(atlasNodeCleared(si)||atlasHubLinks().includes(si))return true; return atlasNeighbors(si).some(atlasNodeCleared); }
const AMAP_ADJ=['Sticky','Crumbling','Frosted','Silent','Bubbling','Hollow','Gilded','Sour','Burnt','Misty','Sunken','Whispering','Candied','Bitter','Glowing','Tangled','Forgotten','Drowsy','Shattered','Velvet'];
// v6.30 Mochi Delve (แบบ Delve ของ PoE) · Mochitopia บนสุด ลงล่างไม่รู้จบ · ลึก = ยาก (ไม่มีเพดาน) · ซ้าย/ขวา = เขตรส 5 แบบ (noise)
// แถวสร้างจาก seed ต่อความลึก (กลับมาดูก็เหมือนเดิม) · ทุก 10 ชั้น = ชั้นบอส node เดียว (คอขวด) · ปลายทางตัน = 💎/⛩️ · 🏰 Candy City หายาก
const DELVE_W=1, DELVE_SEG=10, _DROWS=new Map(), _DLINKS=new Map();
const AMAP_TYPES={home:{emoji:'🏠',name:'Mochitopia'},normal:{emoji:'',name:'Cave'},vault:{emoji:'💎',name:'Treasure Pocket',desc:'Dead end · Sugar + extra gear'},shrine:{emoji:'⛩️',name:'Shrine',desc:'First clear: +1 Hollow point'},elite:{emoji:'💀',name:'Elite Den',desc:'Boss +50% HP · guaranteed epic gear'},city:{emoji:'🏰',name:'Candy City',desc:'Rare landmark · big Sugar + Hunger Key'},boss:{emoji:'👑',name:'Boss Floor',desc:'Boss HP ×2 · checkpoint · +3 Hollow points'},trial:{emoji:'⚖️',name:'Sugar Crown Dare',desc:'Dare · 4 rounds of stacking curses · take the pot or risk it'},siege:{emoji:'🏰',name:'Siege of the Hunger',desc:'Gate Rush · hold the circle against 5 gates · the pot bursts at the end'},glaze:{emoji:'🔷',name:'Glaze Vein',desc:'Foes +30% HP · guaranteed 💎 Crystal Glaze + 👑 Crown Icing'},gauntlet:{emoji:'⚔️',name:'Boss Gauntlet',desc:'No swarms · 3 champions, then the boss · guaranteed Rare + Epic gear'},delirium:{emoji:'🌫️',name:'Deep Fog',desc:'Survive recurring fog and hunt Fog Wraiths for bonus loot'},goldvault:{emoji:'🎰',name:'Golden Vault',desc:'Very rare · golden foes, Piñata and Caravan · big Sugar + 3 gear'}};   /* v8.3.81 เจ้าของ: 4 node พิเศษ */
const DELVE_PLACES={spicy:['Ember Tunnels','Chili Vents','Pepper Mine','Cinder Hollow','Salsa Falls'],frosty:['Ice Caves','Frost Vault','Sherbet Hollow','Snowdrop Mine','Glacier Pass'],sweet:['Candy Grotto','Frosting Halls','Syrup Pools','Sprinkle Mine','Marzipan Cave'],sour:['Citrus Seep','Lemon Galleries','Tart Springs','Lime Hollows','Zest Mine'],fermented:['Spore Caverns','Mold Depths','Brew Cellar','Mushroom Hollow','Yeast Pits']};
const DELVE_HUE={spicy:10,frosty:200,sweet:330,sour:75,fermented:280};
function _dh(a,b){ let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+62300)|0; h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296; }
function delveHW(d){ if(d<=0)return 0; const k=d%DELVE_SEG; return k===0?0:DELVE_W; }   /* v8.3.243 เจ้าของ: 2–3 ห้องต่อชั้น (เดิมกว้างสุด 25 ช่อง) */
function delveFlavorAt(x,d){ const t=x*0.75+d*0.23+3.3,i=Math.floor(t),f=t-i,s=f*f*(3-2*f),v=_dh(i,9)*(1-s)+_dh(i+1,9)*s; return AMAP_FLAVORS[Math.max(0,Math.min(4,Math.floor(v*5)))]; }
function delveRow(d){ if(_DROWS.has(d))return _DROWS.get(d); let nodes;
  if(d<=0)nodes=[{x:0,d:0,id:'0,0',jx:0,jy:0,r:1,r2:1}];
  else { const hw=delveHW(d),R=mulberry32(Math.floor(_dh(d,77)*1e9)),xs=[];
    if(hw===0)xs.push(0); else { for(let x=-hw;x<=hw;x++)if(R()<0.75)xs.push(x); while(xs.length<2){ const x=-hw+Math.floor(R()*(2*hw+1)); if(!xs.includes(x))xs.push(x); } }
    xs.sort((a,b)=>a-b); nodes=xs.map(x=>({x,d,id:x+','+d,jx:hw?(R()-0.5)*0.6:0,jy:hw?(R()-0.5)*0.5:0,r:R(),r2:R()})); }
  _DROWS.set(d,nodes); return nodes; }
// เส้นจากแถว d → d+1 (E) + เส้นแนวนอนในแถว d (H) + ทางตัน (dead)
function delveLinks(d){ if(_DLINKS.has(d))return _DLINKS.get(d); const A=delveRow(d),B=delveRow(d+1),R=mulberry32(Math.floor(_dh(d,131)*1e9)),E=[],H=[],dead=new Set();
  if(A.length===1||B.length===1)A.forEach(a=>B.forEach(b=>E.push([a.id,b.id])));
  else { const near=(n,L)=>L.slice().sort((p,q)=>Math.abs(p.x-n.x)-Math.abs(q.x-n.x));
    A.forEach(a=>{ if(A.length>2&&dead.size<A.length-2&&R()<0.3){dead.add(a.id);return;} const s=near(a,B); E.push([a.id,s[0].id]); if(s[1]&&Math.abs(s[1].x-a.x)<=1&&R()<0.6&&!E.some(e=>{ const ax=+e[0].split(',')[0],bx=+e[1].split(',')[0]; return (ax-a.x)*(bx-s[1].x)<0; }))E.push([a.id,s[1].id]); });
    const live=A.filter(a=>!dead.has(a.id)); B.forEach(b=>{ if(!E.some(e=>e[1]===b.id))E.push([near(b,live)[0].id,b.id]); }); }
  for(let i=0;i+1<A.length;i++)if(A[i].x+2>=A[i+1].x&&R()<0.15)H.push([A[i].id,A[i+1].id]);
  const o={E,H,dead}; _DLINKS.set(d,o); return o; }
function delveCityRow(s){ return _dh(s,313)<0.5?s*DELVE_SEG+5:-1; }
function amapNode(id){ if(typeof id!=='string')return null; const p=id.split(','),x=+p[0],d=+p[1]; if(!(d>=0))return null; const n=delveRow(d).find(q=>q.x===x); if(!n)return null; if(n._f)return n;
  const fl=delveFlavorAt(n.x,d),hw=delveHW(d); let type='normal';
  if(d===0)type='home'; else if(hw===0)type='boss'; else if(delveLinks(d).dead.has(id))type=n.r<0.6?'vault':'shrine';
  else { const cr=delveCityRow(Math.floor(d/DELVE_SEG)); if(cr===d){ const live=delveRow(d).filter(q=>!delveLinks(d).dead.has(q.id)); if(live[Math.floor(_dh(d,571)*live.length)]===n)type='city'; } if(type==='normal')type=n.r<0.08?'elite':n.r<0.12?'shrine':(d>=4&&n.r<0.165)?'trial':(d>=3&&n.r<0.205)?'siege':(d>=3&&n.r<0.25)?'delirium':(d>=5&&n.r<0.295)?'glaze':(d>=5&&n.r<0.34)?'gauntlet':'normal'; if(type==='normal'&&d>=6&&n.r2<0.05)type='goldvault'; else if(type==='normal'&&d>=3&&n.r2>0.95)type='delirium'; }   /* v8.3.81 node พิเศษใช้ช่วง r ของ node ธรรมดา (ชนิดพิเศษเดิมไม่เปลี่ยน) */   /* v8.1.86 ห้อง Siege (Legion 5 Way) */   /* v8.1.80 ห้อง Ultimatum */
  const pl=DELVE_PLACES[fl.id],ty=AMAP_TYPES[type];
  Object.assign(n,{_f:1,flavor:fl,type,tier:Math.max(1,Math.min(RECIPE_TIER_MAX,1+Math.floor(d/3))),eng:(d<10?0:d<20?5:10)+AMAP_FLAVORS.indexOf(fl),hue:DELVE_HUE[fl.id],
    imp:null,
    name:type==='home'?'Mochitopia':type==='boss'?'The '+fl.name+' Maw':type==='city'?'Candy City of '+pl[Math.floor(n.r2*5)]:AMAP_ADJ[Math.floor(n.r*AMAP_ADJ.length)%AMAP_ADJ.length]+' '+pl[Math.floor(n.r2*5)%5],
    emoji:ty.emoji||fl.emoji}); n.mods=delveMods(n); n.mission=delveMission(n); return n; }
// v6.31: mod ติดมากับถ้ำ (seed) · ยิ่งลึกยิ่งหลายตัว · mod กลไกตั้งแต่ชั้น 10
/* v8.3.237 เจ้าของ: Delve เฟส 1 "ภารกิจคือตัวห้อง" · เปิดฉาก 15 วิ → ภารกิจเต็ม (มินิบอสครึ่งทาง) → บอสทันที · 1 ใน 6 ห้อง = Feast (หลอด Hunger เดิม) */
const DELVE_MISSIONS=['hunt','purge','capture','cleanAir','mirrorPath','hungersMouth','frozenPantry','grandmasGolem'];
const DELVE_ROOM={types:['normal','elite','glaze','city'],feast:1/6,open:15,min:75,limit:120,ravenous:10,span:90,par:105,phase:[.35,.7],mini:.5,miniMin:20,miniHp:.25,sitAt:[.2,.6],appetite:10,sec:{mirrorPath:75,cleanAir:75},rounds:{hungersMouth:3,frozenPantry:3},gap:{hungersMouth:2,frozenPantry:8}};
/* v8.3.240 เจ้าของ: เฟส 2A — ดำ 1 ครั้ง = 3 ห้อง · ห้อง 1–2 จบที่มินิบอสแล้วเลือกประตู · ห้อง 3 = บอสใหญ่ · ชั้นที่มีบอสประจำ (Guardian / Boss Floor) = ห้องสุดท้ายเสมอ */
const DELVE_DIVE={rooms:3,hp:[1,1.4,1.8],dmg:[1,1.2,1.4],heal:.25,bag:.15,loot:[0,.15,.3],boss:2,doors:3,doorsMin:2};
function delveOwnBoss(n){ return !!n&&(n.type==='boss'||delveGuardianFloor(n.d)); }
/* ประตู = ทางเชื่อมบนแผนที่ไปชั้นถัดไป · มีทางเดียว = เติมถ้ำที่ใกล้ที่สุดให้ครบ 2 บาน · ทางตัน = ไม่มีประตู */
function delveDoors(id){ const n=amapNode(id); if(!n)return []; const out=[...new Set(delveLinks(n.d).E.filter(e=>e[0]===id).map(e=>e[1]))].slice(0,DELVE_DIVE.doors); if(!out.length)return out;
  const dead=delveLinks(n.d+1).dead||new Set(),near=delveRow(n.d+1).filter(q=>!out.includes(q.id)).sort((a,b)=>dead.has(a.id)-dead.has(b.id)||Math.abs(a.x-n.x)-Math.abs(b.x-n.x));
  if(out.every(q=>dead.has(q))&&near[0]&&!dead.has(near[0].id)){ if(out.length>=DELVE_DIVE.doors)out.pop(); out.push(near.shift().id); }   /* ทุกบานเป็นทางตัน = เปลี่ยนให้มีอย่างน้อย 1 บานที่ไปต่อได้ */
  while(out.length<DELVE_DIVE.doorsMin&&near.length)out.push(near.shift().id); return out; }
function recipePact(mods){ const p={}; (mods||[]).forEach(id=>{ const d=recipeModDef(id); if(d&&d.pact)Object.keys(d.pact).forEach(k=>{ p[k]=(p[k]||0)+d.pact[k]; }); }); return p; }
const DELVE_TRICK={rate:.3,types:['basic','fast','tank','siege'],hint:{spicy:'Orange foes charge — dodge the red line',frosty:'Shielded foes — hit them from the side',sweet:'Honey foes split in two',sour:'Lime foes leap and leave acid',fermented:'Purple foes burst 1s after they fall'},tint:{spicy:0xff9a5a,frosty:0x9fe0ff,sweet:0xffd36b,sour:0xc8f26b,fermented:0xb07cff},shieldArc:1.05,shieldTurn:1.2,shieldMul:.3,splitHp:.4,splitXp:.5,hopR:300,hopCd:[3,5],hopSec:.55,poolR:46,poolSec:2.5,poolMax:14,burstMs:1000};
/* ชั้น 13+ (ของ Gear Lv ดีขึ้น): มอนลูกเล่นบางตัว (วงขาวซ้อน) มีท่าเพิ่ม 1 ท่า ทุกท่ามีสัญญาณและช่วงเปิดให้ตีคืน · ตัวเลขทั้งหมด AI เลือก
   spicy พุ่ง 2 ครั้งแล้วมึน · frosty ทุบด้วยโล่แล้วเปิดช่อง · sweet ครึ่งตัวที่เหลือโตกลับ · sour แอ่งนานขึ้นแต่กัดมอนด้วย · fermented ระเบิดแล้วยิงเป็นรูป X */
const DELVE_DEEP={from:13,rate:.4,max:8,sugar:3,again:.6,dizzy:1.4,openMul:1.5,bashAt:140,bashR:105,bashWarn:900,bashCd:[3.5,5],openSec:1.4,regrow:5,regrowHp:.7,pool:4,poolPct:.12,spores:4,sporeSpd:150,sporeDmg:.5,
  hint:{spicy:'Deep foes charge twice, then get dizzy',frosty:'Deep shields slam. Step out, then strike',sweet:'Deep halves grow back in 5s. Finish both',sour:'Deep acid burns foes too. Lure them in',fermented:'Deep bursts shoot an X. Stay off its lines'}};
function delveDeep(n){ return !!n&&(n.d|0)>=DELVE_DEEP.from; }
function delveRoomKind(n){ return !!n&&DELVE_ROOM.types.includes(n.type); }
function delveMission(n){ if(n.type==='trial')return 'ultimatum'; if(n.type==='siege')return 'hungerSiege'; if(n.type==='delirium')return 'cleanAir'; if(n.type==='home'||n.type==='boss'||n.type==='vault'||n.type==='shrine'||n.type==='gauntlet'||n.type==='goldvault')return null; if(_dh(n.x*5+11,n.d+733)<DELVE_ROOM.feast)return null; return DELVE_MISSIONS[Math.floor(_dh(n.x*7+3,n.d+421)*DELVE_MISSIONS.length)%DELVE_MISSIONS.length]; }
function delveModCount(n){ if(n.d<=0)return 0; let k=Math.floor(n.d/6)+(n.r2<0.35?1:0); if(n.type==='elite')k++; if(n.type==='boss')k=Math.max(2,k); if(n.type==='vault'||n.type==='shrine'||n.type==='city'||n.type==='goldvault')k--; return Math.max(0,Math.min(4,k)); }
function delveMods(n){ const k=delveModCount(n),R=mulberry32(Math.floor(_dh(n.x,n.d+911)*1e9)),pool=RECIPE_MODS.filter(m=>m.play||!m.mech||n.d>=10).map(m=>m.id),out=[];
  if(k>0){ const pp=pool.filter(id=>RECIPE_MODS.find(q=>q.id===id).play); const id=pp[Math.floor(R()*pp.length)]; out.push(id); pool.splice(pool.indexOf(id),1); }
  while(out.length<k&&pool.length)out.push(pool.splice(Math.floor(R()*pool.length),1)[0]); return out; }
function amapAdj(id){ const n=amapNode(id); if(!n)return []; const d=n.d,out=[];
  if(d>0)delveLinks(d-1).E.forEach(e=>{ if(e[1]===id)out.push(e[0]); });
  const L=delveLinks(d); L.E.forEach(e=>{ if(e[0]===id)out.push(e[1]); }); L.H.forEach(e=>{ if(e[0]===id)out.push(e[1]); else if(e[1]===id)out.push(e[0]); });
  return out; }
function delveSave(){ const s=Save.data; if(s.atlasMapVer!==3){ const old=Object.keys(s.atlasMap||{}).filter(k=>(s.atlasMap[k]|0)>0).length; s.delve={clears:{},best:0}; if(old)s.delveComp=old; delete s.atlasMap; delete s.atlasClears; s.atlasMapVer=3; }
  if(!s.delve||typeof s.delve!=='object')s.delve={clears:{},best:0}; if(!s.delve.clears)s.delve.clears={}; if(s.delve.v!==2)delveMapV2(s.delve); return s.delve; }
/* v8.3.243 แผนที่ใหม่: ห้องเดิมไม่ตรงกับผังใหม่ → เปิดทางหนึ่งเส้นจากเมืองถึงชั้นลึกสุดเดิม · ชั้นสูงสุด/รางวัล/แต้มไม่แตะ */
function delveMapV2(dv){ let m=dv.best|0; for(const k of Object.keys(dv.clears))if((dv.clears[k]|0)>0)m=Math.max(m,+k.split(',')[1]||0); dv.v=2; dv.clears={}; if(m<=0)return;
  let reach=[['0,0']]; for(let d=0;d<m;d++){ const E=delveLinks(d).E,nx=new Map(); for(const p of reach)for(const e of E)if(e[0]===p[p.length-1]&&!nx.has(e[1]))nx.set(e[1],p.concat(e[1])); const live=[...nx.values()].filter(p=>d+1>=m||!delveLinks(d+1).dead.has(p[p.length-1])); if(!live.length)break; reach=live; }
  reach[0].slice(1).forEach(id=>{ dv.clears[id]=1; }); }
function amapData(){ return delveSave().clears; }
function amapCleared(id){ return id==='0,0'||(amapData()[id]|0)>0; }
function amapOpen(id){ return !!amapNode(id)&&(amapCleared(id)||amapAdj(id).some(amapCleared)); }
function delveDeepest(){ let m=0; Object.keys(amapData()).forEach(k=>{ const d=+k.split(',')[1]; if(d>m)m=d; }); return m; }
function amapOpenList(){ const out=[],D=delveDeepest()+1; for(let d=1;d<=D;d++)delveRow(d).forEach(n=>{ if(amapOpen(n.id))out.push(n.id); }); return out; }
function amapNext(){ const l=amapOpenList().filter(i=>!amapCleared(i)); l.sort((a,b)=>amapNode(b).d-amapNode(a).d||Math.abs(amapNode(a).x)-Math.abs(amapNode(b).x)); return l[0]; }
function amapNodePts(n){ return n.type==='boss'?3:n.type==='shrine'?1:0; }
function delveBossesDown(){ return Math.floor((delveSave().best||0)/DELVE_SEG); }
function atlasPinnacleOpen(){ return (delveSave().best||0)>=30; }
// ตัวคูณความลึก (ไม่มีเพดาน · ยิ่งยากรางวัลยิ่งดี)
// v6.40 จูนจากเซฟจริงเจ้าของ: หลังชั้น 20 ของตัน (iLv>60 โตแค่ 1.5%/lv) → ชะลอการโตเลือด/ดาเมจ ไม่ให้ชั้น 40+ เป็นกำแพง
const DELVE_AREA_DEEP=8;   // Gear Lv ของ Delve ไต่ต่อหลังชั้น 12: +1 ต่อชั้น ถึงชั้น 20 (90 → 98)
const DELVE_BOSS_FLOOR=0.3;   // v6.98.1 owner: Delve boss floor = 0.3 × the old C3-5 figure (about 29% of the real C3-5 Easy boss HP today)
const HUNGER_PER_KILL=0.19, FEAST_SHARE=0.12, FEAST_EVERY=16, FEAST_FIRST=6, FEAST_LIFE=22, MISSION_HUNGER=0.16;   // v6.42 Feast Targets
/* v7.8.86 เจ้าของ: "ความยาก" ของ endgame = ความลึก Delve — ยิ่งลึก สกุลเงิน Forge ดีขึ้น (ระดับ+จำนวน) · Story เล่นระดับเดียว */
/* v8.3.132 เจ้าของ: Hunger Rift — เศษ/หิน 4 สี · เซฟเก่า: เศษเดิมแบ่งเท่า ๆ กัน 4 สี (เศษเศษที่หารไม่ลงตัวไปสีเหลือง) · 🪨 เดิมไม่แตะ */
function hrData(){ const d=(typeof Save!=='undefined'&&Save.data)||null; if(!d)return {frag:{y:0,r:0,b:0,g:0},stone:{y:0,r:0,b:0,g:0}};
  if(!d.hfrag||typeof d.hfrag!=='object'){ const s=Math.max(0,d.splinters|0),q=Math.floor(s/4); d.hfrag={y:q+(s-q*4),r:q,b:q,g:q}; d.splinters=0; }
  if(!d.hstone||typeof d.hstone!=='object')d.hstone={y:0,r:0,b:0,g:0};
  { const per=typeof HFRAG_PER_STONE==='number'?HFRAG_PER_STONE:100; for(const k of ['y','r','b','g'])while((d.hfrag[k]|0)>=per){ d.hfrag[k]-=per; d.hstone[k]=(d.hstone[k]|0)+1; } }   /* เศษเกินเกณฑ์ (จากเซฟเก่า) กลายเป็นหินทันที */
  for(const k of ['y','r','b','g']){ d.hfrag[k]=Math.max(0,d.hfrag[k]|0); d.hstone[k]=Math.max(0,d.hstone[k]|0); } return {frag:d.hfrag,stone:d.hstone}; }
/* v8.3.213 เครื่องรางภารกิจ: เซฟ {frag,n,pick} */
function charmData(){ const d=(typeof Save!=='undefined'&&Save.data)||{},c=d.charms&&typeof d.charms==='object'&&!Array.isArray(d.charms)?d.charms:(d.charms={}),clean=n=>Number.isSafeInteger(n)&&n>0?n:0;
  for(const q of ['frag','n'])if(!c[q]||typeof c[q]!=='object')c[q]={}; for(const C of CHARMS){ const f=clean(c.frag[C.k]); c.n[C.k]=clean(c.n[C.k])+Math.floor(f/CHARM_PER); c.frag[C.k]=f%CHARM_PER; }
  if(!(c.n[c.pick]>0))c.pick=null; return c; }
function charmOpen(){ return typeof storyCleared==='function'&&storyCleared()>=CHARM_OPEN; }
function charmGainN(diff){ return CHARM_GAIN[Math.max(1,Math.min(3,diff|0))-1]; }
function hrColorOf(si,delve){ return delve?'g':si>=10?'b':si>=5?'r':'y'; }
// Special gates share the existing run lifecycle, never the Domain stone balance.
const RIFT_HUNTERS=[
  ['r','Scarlet','⚔','Rush',0xff5656,'Lure it into a wall'],['o','Cinder','💣','Bombs',0xff902d,'Lure it onto its own bombs'],
  ['y','Sol','🏹','Volley',0xffdc48,'Get close to break its aim'],['g','Ivy','🧪','Venom',0x7ee865,'Destroy the healing plant'],
  ['b','Glace','❄','Frost',0x61caff,'Break its ice armor'],['p','Hex','✦','Nova',0xc486ff,'Defeat the chained foes'],['k','Veil','☾','Blink',0xff8bc6,'Hit the one with a shadow']
].map(([k,name,em,skill,tint,tip])=>({k,name,em,skill,tint,tip}));
/* v8.3.268+ เจ้าของอนุมัติ: ท่าเฉพาะตัวของนักล่า 7 แบบ · แก้ท่าถูกวิธี = นิ่ง brk วิ ดาเมจเข้า ×mul */
const HN_TRICK={brk:2,mul:2,dash:340,dashN:3,aimT:1.4,aimR:115,plantT:6,plantHeal:.03,armor:.12,armT:5,linkN:3,linkT:7,fakeT:6};
const SEED_GEMS=[
  ['Ruby',18,0xff787f,'Warden skill +10% · loot +15%'],
  ['Sapphire',16,0x80bcff,'Slower foes · XP +10%'],
  ['Emerald',13,0x71ebb7,'One extra chest · max 6'],
  ['Diamond',6,0xa7faff,'Shield +3 hits · extra Epic gear'],
  ['Topaz',16,0xffbf56,'Sugar +25%'],
  ['Amethyst',12,0xce99ff,'Extra guardian · 5 green fragments'],
  ['Opal',5,0xffaddf,'Copy a random non-Opal gem'],
  ['Pearl',8,0xfff3df,'Store 15% HP for healing'],
  ['Onyx',4,0xada1c9,'No healing · loot +50%'],
  ['Moonstone',2,0xe6ed89,'Spiral attack · extra Legend gear']
].map(([name,weight,color,hint])=>({name,weight,color,hint}));
const GRUDGE_MODS=[
  ['Damage +4%','dmgMul',.04],['Boss damage +6%','bossDmg',.06],
  ['XP +5%','xpMul',.05],['Pickup +12','pickup',12],
  ['Armor +1','armor',1],['Crit chance +2%','critChance',.02],['Speed +6','baseSpeed',6]
];
const CRACK_JEWELS=[...GRUDGE_MODS,['Crit damage +20%','critMul',.2],['Range +10%','atkRangeMul',.1],['Heal 1 on kill','lifeOnKill',1]];
function grudgeMod(k){return GRUDGE_MODS[RIFT_HUNTERS.findIndex(h=>h.k===k)];}
function sideMod(p,mod,sign=1){
  if(mod)p[mod[1]]=(p[mod[1]]??(mod[1].endsWith('Mul')?1:0))+sign*mod[2];   /* v8.3.176 ตัวคูณที่ยังไม่ตั้งค่า = ×1 (เดิม 0 → Power ตกเมื่อใส่ XP) */
}
function weaveMark(uid,k,old){
  const item=Save.gearItem(uid),w=sideWallet();
  if(!item||Save.equippedGearItem(item.slot)!==item||item.grudge!==old||old===k||!grudgeMod(k)||!w.marks[k])return false;
  item.grudge=k;w.marks[k]--;Save.save();return true;
}
/* v8.3.293 เจ้าของ 31 ธ.ค.: มอนทุกตัวมีการ์ด 94 + มินิบอส 15 + บอส 15 = 124 ใบ · ตาราง docs/CARDS_WARDROBE_PLAN.md ข้อ D
   การ์ดมอนใช้ผลร่วม 20 แบบ (fx) · ผลเดียวกันรวมได้ 2 ใบ · มินิบอส s<ด่าน> และบอส b<ด่าน> ผลของตัวเอง ใส่ได้ 1 ใบ · t = a ⚔ (weapon gloves ring) / d 🛡 (armor boots amulet)
   รหัส: ตัวแรกของด่านที่ผลเป็น m<ด่าน> ใช้รหัสเดิมของ v8.3.292 ที่เหลือ m<ด่าน>_<ลำดับ> · ลำดับในตาราง = ลำดับช่องภาพ (scripts/pack-orders139-145.py) ห้ามสลับ
   รูตามอุปกรณ์ที่ใส่: Rare/Epic 1 · Legend 2 · เปิดหลังจบ Chapter 2 · ผลในสนาม = src/29-game-monster-cards.js */
const MCARD_MOB_P=1/6000,MCARD_BOSS_P=.01,MCARD_MINI_P=.01,MCARD_PITY=100,MCARD_SIDE_P=.05,MCARD_TRADE=3,MCARD_BACK=[500,1500],
  JEWEL_SLOTS=['weapon','gloves','armor','boots','amulet','ring'],MCARD_ATK=['weapon','gloves','ring'],MCARD_HOLES={rare:1,epic:1,legend:2,mythic:2,ancient:2,divine:2};
const MCARD_TX={
  m0:['a','Every 20 defeats: damage +10% for 3s'],m2:['a','Crits have 15% to set foes on fire'],m4:['a','+8% damage to foes near you'],m5:['a','Keep hitting one foe: up to +8% damage'],
  m8:['a','After your Unique: attack 10% faster for 4s'],m9:['a','Dash through foes to hurt them'],m11:['a','+8% damage to far foes'],m12:['a','Crit damage +20%'],m14:['a','Fallen foes have 5% to explode'],
  n0:['a','Crit chance +3%'],n1:['a','+6% damage to Elites, minibosses and bosses'],
  m1:['d','Slows on you wear off 40% sooner'],m3:['d','When hit: foes near you slow for 1.5s (every 8s)'],m6:['d','Heal 1 HP when a foe falls'],m7:['d','Every 50 XP drops: 8% faster for 3s'],
  m10:['d','After a Dash: take 10% less damage for 1.5s'],m13:['d','10s without a hit: shield worth 4% HP'],n2:['d','+5% max HP'],n3:['d','Pickup range +12%'],n4:['d','Hearts heal 10% more']};
const MCARD_MOBS=[
  'Sour Worker Ant:m0|Scout Ant:n3|Armored Soldier Ant:n2|Acid Spitter Ant:m11|Acid Bomber Ant:m14|Acid Poison Ant:n0|Dasher Ant:m9|Siege Ant:n1',
  'Rotten Foam Spawn:m1|Backflow Fiend:m10|Sewage Spitter Bubble:m11|Ferment Pressure Sac:m14|Armored Grate Crab:m13|Loose Pipe Bubble:n4',
  'Boiling Mochi Ember:m0|Dashing Chili:m2|Air-Gun Chili Grinder:n0|Chili Pressure Pot:m14|Charcoal Furnace Golem:m4',
  'Frozen Sugar Spirit:m3|Dashing Ice Shard:m12|Cold Syrup Turret:m1|Frost Pressure Bubble:m3|Frozen Gate Warden:m13',
  'Void Shard:m12|Crown-Ripper Fiend:m5|Banquet Eye:m11|Bomb-Mouth Truffle:m6|Crown Oven Guard:m4',
  'Ferment Sprout:n4|Vine Hunter:m5|Spore Lantern:n3|Rotten Fruit Pod:m6|Root-Back Beetle:n2|Thorn Oracle:m8',
  'Mycelium Drifter:m1|Cap Hopper:m10|Puffcap Sniper:n0|Mold Sac:m14|Mycelium Bulwark:m13|Threadweaver Oracle:m8|Sporeling:m6',
  'Hive Husk Drone:m7|Needle Wasp:m5|Stinger Marksman:m11|Boiling Honey Sac:m1|Comb Knight:n2|Dirge Moth:n1|Hungry Grub:n3',
  'Thornbud Stalker:m0|Summer Sunscarab:m7|Autumn Leafblade:m9|Frozen Bellwraith:m3|Thunder Husk:n0|Equinox Gardener:n4|Four-Faced Wisp:m8|Bloom Sprout:m6',
  'Crown Rootling:m0|Thorn Charger:m9|Bramble Assassin:m12|Sap Oracle:n4|Memory Seed Bomb:m7|Bark Bulwark:m13|Root Choir Leech:n1',
  'Straw Reaperling:m10|Cinder Locust:m7|Husk Crow:n3|Bursting Grain Sack:m14|Plough Boar:m4|Haystack Hulk:n2',
  'Core Gnawer:m6|Peel Serpent:m10|Cherry Slinger:m11|Rotting Fig:m2|Stump Gnasher:m4|Harvest Husk:n2',
  'Shardling:m12|Razor Dragonfly:m5|Lens Bloom:n0|Smoke Cloche:m1|Framework Crab:m13|Chandelier Walker:m8',
  'Lock Imp:m0|Key Hound:n3|Drawer Archer:n0|Sealed Jar:m3|Strongbox Guard:m13|Bronze Owl Sentinel:n1',
  'Hollow Acolyte:m8|Thorn Panther:m9|Watching Bloom:m7|Cursed Seed:m14|Root Paladin:m4|Hand of the Throne:n1'];
const MCARD_BIG=[
  ['a','Ruby-Fang Guard','+12% damage to Elites and minibosses','a','Ant Empress','Elite down: damage +15% for 6s'],
  ['d','Valve Maw','Hearts heal 20% more','d','Clogmaw','Below 40% HP: take 10% less damage'],
  ['a','Boiling Pan','+12% damage to burning foes','a','Mr. Griddle','A burning foe falls: fire jumps to 2 more'],
  ['a','Giant Ice Block','+12% damage to slowed or frozen foes','d','Ice Cream Golem','New room: shield worth 8% HP'],
  ['a','Banquet Executioner','+15% damage to foes below 25% HP','d','Hunger’s Mouth','Elite down: heal 3% HP'],
  ['a','Sporewarden Mantis','Your first hit on each foe: +25% damage','d','Rootmother’s Bud','Stand still 2s: heal 0.5% HP a second'],
  ['d','Fungal Juggernaut','+8% max HP','d','Mycelium Behemoth','+12% max HP, 4% slower'],
  ['a','Royal Stinger','Crit chance +5%','a','Hornet Queen','Every 10th crit hits ×2'],
  ['a','Season Keeper','Unique is ready 10% sooner','a','Chronobloom','10% chance your Unique is ready again'],
  ['d','Ancient Root Knight','Stand still: take 10% less damage','d','True Rootmother','+1 stored Dash'],
  ['a','Scarecrow Reaper','Every 50 defeats: Unique is ready 1s sooner','d','Harvest Colossus','Each new room: Sugar +3% (up to 15%)'],
  ['d','Husk Gardener','New room: heal 5% HP','a','Hollow Bloom','Below 50% HP: damage +12%'],
  ['d','Prism Sentinel','Elite down: shield worth 6% HP','a','Glass Gardener','Damage +10%, but take 8% more'],
  ['d','Vault Keeper','Sugar +6%','a','Seedwarden','Support comes 12% sooner'],
  ['a','Crown Thorn Knight','When hit: damage +12% for 4s','d','First Planter','Once per run: get back up with 25% HP']];
const MCARDS=MCARD_MOBS.flatMap((L,si)=>{let first=true;const m=L.split('|').map((q,i)=>{const k=q.lastIndexOf(':'),fx=q.slice(k+1),own=first&&fx==='m'+si;if(own)first=false;return {id:own?fx:'m'+si+'_'+i,si,fx,t:MCARD_TX[fx][0],n:q.slice(0,k),tx:MCARD_TX[fx][1]};}),b=MCARD_BIG[si];
  return [...m,{id:'s'+si,si,fx:'s'+si,mini:true,t:b[0],n:b[1],tx:b[2]},{id:'b'+si,si,fx:'b'+si,boss:true,t:b[3],n:b[4],tx:b[5]}];});
const MCARD_BY=new Map(MCARDS.map((c,i)=>[c.id,i]));
function mcard(id){return MCARDS[MCARD_BY.get(id)]||null;}
function mcardFrame(id){return MCARD_BY.get(id)??-1;}
function mcardMob(c){return !!c&&!c.mini&&!c.boss;}
function jewelOpen(){return typeof storyCleared==='function'&&storyCleared()>=10;}
function mcardOpen(){return jewelOpen();}
function mcardKind(slot){return MCARD_ATK.includes(slot)?'a':'d';}
function mcardCap(slot){const it=Save.equippedGearItem?.(slot);return it&&GEAR_ALL.some(a=>a.id===it.baseId)?MCARD_HOLES[gearGrade(it)]||0:0;}   /* ใช้ระดับจริงหลัง Merge */
function mcardPlaced(w,id){let n=0;for(const s of JEWEL_SLOTS)for(const c of w.cslots[s])if(c===id)n++;return n;}
function mcardFxPlaced(w,fx){let n=0;for(const s of JEWEL_SLOTS)for(const c of w.cslots[s])if(c&&mcard(c)?.fx===fx)n++;return n;}
function mcardFits(w,slot,id){const C=mcard(id);return !!C&&C.t===mcardKind(slot)&&mcardFxPlaced(w,C.fx)<(mcardMob(C)?2:1);}
function mcardAdd(id,n=1){const w=sideWallet();w.cards[id]=(w.cards[id]||0)+n;Save.save();}
function mcardSet(slot,i,id){
  const w=sideWallet(),r=w.cslots[slot],old=r?.[i];
  if(!r||i<0||i>1)return false;
  if(id){if(i>=mcardCap(slot)||old===id||!(w.cards[id]>0))return false;r[i]=null;if(!mcardFits(w,slot,id)){r[i]=old;return false;}w.cards[id]--;}
  else if(!old)return false;
  if(old)w.cards[old]=(w.cards[old]||0)+1;
  r[i]=id||null;Save.save();return true;
}
/* from = การ์ดมอนซ้ำ 3 ใบ · null = สิทธิ์เลือกฟรี (จาก Gumdrop Lv3) */
function mcardTake(from,to){
  const w=sideWallet(),C=mcard(to);if(!mcardMob(C))return false;
  if(from){if(!mcardMob(mcard(from))||!(w.cards[from]>=MCARD_TRADE))return false;w.cards[from]-=MCARD_TRADE;}
  else{if(!(w.cpick>0))return false;w.cpick--;}
  mcardAdd(to);return true;
}
/* ชนะบอส 1 ครั้ง: 1% · ครบ 100 ครั้งโดยไม่ได้ = ได้แน่ */
function mcardBossRoll(si){const w=sideWallet(),n=(w.cpity[si]|0)+1;if(Math.random()<MCARD_BOSS_P||n>=MCARD_PITY){w.cpity[si]=0;return 'b'+si;}w.cpity[si]=n;Save.save();return null;}
/* จุดแดง: มีสิทธิ์เลือกฟรี หรือมีการ์ดที่ใส่ช่องว่างได้ */
function jewelReady(){
  if(!mcardOpen())return false;const w=sideWallet();if(w.cpick>0)return true;
  const L=Object.keys(w.cards).filter(k=>w.cards[k]>0);if(!L.length)return false;
  return JEWEL_SLOTS.some(s=>w.cslots[s].slice(0,mcardCap(s)).some(c=>!c)&&L.some(id=>mcardFits(w,s,id)));
}
function applyGearJewels(p,mark){
  const w=sideWallet(),K={};
  for(const s of JEWEL_SLOTS)w.cslots[s].slice(0,mcardCap(s)).forEach(id=>{const C=id&&mcard(id);if(C)K[C.fx]=Math.min(mcardMob(C)?2:1,(K[C.fx]||0)+1);});
  if(K.m12)p.critMul=(p.critMul||1.55)+.2*K.m12;
  if(K.b6){p.maxhp=Math.round(p.maxhp*1.12);p.baseSpeed*=.96;}
  if(K.b12){p.dmgMul=(p.dmgMul||1)*1.1;p.dmgTakenMul=(p.dmgTakenMul||1)*1.08;}
  if(K.n0||K.s7)p.critChance=(p.critChance||0)+.03*(K.n0||0)+(K.s7?.05:0);
  if(K.n2||K.s6)p.maxhp=Math.round(p.maxhp*(1+.05*(K.n2||0)+(K.s6?.08:0)));
  if(K.n3)p.pickup=(p.pickup||105)*(1+.12*K.n3);
  if(K.s8)p.uniqueCdMul=(p.uniqueCdMul||1)*.9;
  if(K.s13)p.sugarFindMul=(p.sugarFindMul||1)*1.06;
  p._cardHeart=.10*(K.n4||0)+(K.s1?.2:0);
  if(K.b13)p.supportCdMul=(p.supportCdMul||1)*.88;
  const any=Object.keys(K).length>0;p._cards=any?K:null;
  p._cs=any?{antT:0,empT:0,xpT:0,uqT:0,uqM:1,chillAt:0,calm:0,kills:0,kills50:0,hurtT:0,crits:0,xp:0,rooms:0,room:null,still:0,sh:0,spare:1,spareT:0}:null;
  if(any)mark?.('Monster Cards');
}
function rollSeedGem(){
  let roll=Math.random()*100;
  return SEED_GEMS.find(g=>(roll-=g.weight)<0).name;
}
function seedSocket(i,name){
  const w=sideWallet(),b=w.seedBoard;
  if(!Number.isInteger(i)||i<0||i>=16)return false;
  if(b[i]){w.gems[b[i]]++;b[i]=null;}
  else if(SEED_GEMS.some(g=>g.name===name)&&w.gems[name]>0){w.gems[name]--;b[i]=name;}
  else return false;
  Save.save();return true;
}
function seedLayout(b,activate=false){
  const filled=b.filter(Boolean),pool=filled.filter(n=>n!=='Opal'),count={};
  for(let n of filled){
    if(activate&&n==='Opal'&&pool.length)n=pool[Math.floor(Math.random()*pool.length)];
    count[n]=(count[n]||0)+1;
  }
  let lines=0,same=0;
  for(let i=0;i<4;i++)for(const row of [b.slice(i*4,i*4+4),[0,4,8,12].map(j=>b[j+i])]){
    if(row.every(Boolean)){lines++;if(new Set(row).size===1)same++;}
  }
  return {count,filled:filled.length,lines,same,chests:Math.min(6,3+(count.Emerald||0)),
    bonus:.1*lines+.2*same+.15*(count.Ruby||0)+.5*(count.Onyx||0)};
}
function jewelSlots(w){
  return w.crackClear===true?1+(w.bruteKill===true?1+(w.keeperKill===true?1:0):0):0;
}
const SIDE_GATES=[
  {k:'seed',em:'◆',name:'Seed',map:'Heart Seed',boss:'Seed Warden',theme:5,tint:0xffb7cd,rule:'roots',art:'g',sprite:'side_b_seed',floor:'side_c_seed',cost:1},
  {k:'pantry',em:'❄',name:'Frost',map:'Cold Storage',boss:'Freezer King',theme:3,tint:0x7cfff5,rule:'shards',art:'b',sprite:'side_b_pantry',floor:'side_c_pantry',cost:1},
  ...[1,2,3,4].map(t=>({k:'hunt'+t,em:'🌈',name:'Grudge',map:'Prism Court '+t,boss:'The Ringleader '+t,theme:6,tint:0xff9edd,rule:'lava',art:'r',sprite:'side_b_hunt',floor:'side_c_hunt',cost:t,hunt:true}))
];
function sideWallet(){
  const d=Save.data,clean=n=>Number.isSafeInteger(n)&&n>0?n:0;
  if(!d.sideGates||typeof d.sideGates!=='object'||Array.isArray(d.sideGates))d.sideGates={};
  const w=d.sideGates;
  if(!w.marks||typeof w.marks!=='object'||Array.isArray(w.marks))w.marks={};
  for(const h of RIFT_HUNTERS)w.marks[h.k]=clean(w.marks[h.k]);
  if(!w.gems||typeof w.gems!=='object'||Array.isArray(w.gems))w.gems={};
  for(const g of SEED_GEMS)w.gems[g.name]=clean(w.gems[g.name]);
  const board=Array.isArray(w.seedBoard)?w.seedBoard:[];
  w.seedBoard=Array.from({length:16},(_,i)=>SEED_GEMS.some(g=>g.name===board[i])?board[i]:null);
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
  if(w.jewels){   /* v8.3.292 Gumdrop → การ์ด (ครั้งเดียว): Lv1/2 = Sugar 500/1,500 · Lv3 = เลือกการ์ดมอน 1 ใบ · รวมเม็ดที่ใส่อยู่ */
    const n=[0,0,0],keys=CRACK_JEWELS.map(m=>m[1]);for(const k of keys)n.forEach((_,i)=>{n[i]+=clean(obj(w.jewels)[k]?.[i]);});
    for(const s of JEWEL_SLOTS){const q=obj(w.sockets)[s];if(q&&keys.includes(q.k)&&n[q.l-1]!=null)n[q.l-1]++;}
    delete w.jewels;delete w.sockets;const sugar=n[0]*MCARD_BACK[0]+n[1]*MCARD_BACK[1];
    if(sugar)d.sugar=(d.sugar||0)+sugar;w.cpick=clean(w.cpick)+n[2];if(sugar||n[2])w.cback={sugar,pick:n[2]};Save.save?.();
  }
  w.cards=obj(w.cards);for(const k in w.cards)if(!mcard(k)||!clean(w.cards[k]))delete w.cards[k];
  w.cpick=clean(w.cpick);w.cpity=obj(w.cpity);const cs=obj(w.cslots);w.cslots={};
  for(const s of JEWEL_SLOTS)w.cslots[s]=[0,1].map(i=>{const id=cs[s]?.[i];return id&&mcard(id)?.t===mcardKind(s)?id:null;});
  const f=clean(w.shards);w.keys=clean(w.keys)+Math.floor(f/50);w.shards=f%50;
  return w;
}
function sideGateCost(C,spend=false){
  const w=sideWallet();
  if(C.k==='seed'){
    if(w.seedBoard.filter(Boolean).length<8)return false;
    if(spend)w.seedBoard.fill(null);
  }else if(C.hunt){
    if(!RIFT_HUNTERS.every(h=>w.marks[h.k]>=C.cost))return false;
    if(spend)for(const h of RIFT_HUNTERS)w.marks[h.k]-=C.cost;
  }else{
    if(w.keys<1)return false;
    if(spend)w.keys--;
  }
  return true;
}
/* จำนวน currency ของ Rift · ปุ่มและตอนจ่ายใช้ค่าเดียวกัน (ตัวคูณความลึกคิดใน grantCurrencyReward) */
const HUNT_CUR=[3,6,10,14];   // Hunt the Threat Tier 1–4 ก่อนคูณความลึก (เจ้าของ 1 ม.ค.)
function gateCur(C,bonus=0){const n=C.hunt?HUNT_CUR[C.cost-1]||HUNT_CUR[0]:(typeof GATE_REWARD!=='undefined'?GATE_REWARD.cur:3)*.5;return Math.max(1,Math.round(n*(1+bonus)));}
function hrDef(k){ return (typeof SIDE_GATES!=='undefined'&&SIDE_GATES.find(g=>g.k===k))||(typeof HR_COLORS!=='undefined'?HR_COLORS:[]).find(c=>c.k===k)||null; }
function hrStonesAll(){ const h=hrData(); return h.stone.y+h.stone.r+h.stone.b+h.stone.g; }
function hrSeen(){ const h=hrData(); return hrStonesAll()>0||h.frag.y+h.frag.r+h.frag.b+h.frag.g>0||((typeof Save!=='undefined'&&Save.data&&Save.data.gateClears)|0)>0; }
function gateDepth(){ return Math.max(typeof GATE_MIN_DEPTH==='number'?GATE_MIN_DEPTH:5,typeof delveBestDepth==='function'?delveBestDepth():0); }
/* Domain รับหินได้ทุกแบบ: ใช้ 🪨 เดิมก่อน แล้วค่อยใช้หินสีที่มีมากที่สุด · คืน true เมื่อใช้ได้ */
function domainStones(){ return ((typeof Save!=='undefined'&&Save.data&&Save.data.hungerStones)|0)+hrStonesAll(); }
function domainSpendStone(){ const d=Save.data; if((d.hungerStones|0)>0){ d.hungerStones--; return true; } const h=hrData(); let k=null; for(const c of ['y','r','b','g'])if(h.stone[c]>0&&(!k||h.stone[c]>h.stone[k]))k=c; if(!k)return false; h.stone[k]--; return true; }
function delveLoot(d){d=Math.max(1,d||1);return {tier:d>=10?'legend':'epic',mul:Math.min(3,1+0.05*d)};}
function delveMul(d){ const a=Math.min(d,20),b=Math.max(0,d-20); return {hp:Math.pow(1.08,a)*Math.pow(1.05,b),dmg:Math.pow(1.06,a)*Math.pow(1.04,b),reward:1+0.05*d}; }
/* v8.3.81 เจ้าของ 3 ธ.ค.: Delve สนุกเท่า Story — Shrine · Situation · Guardian ทุก 5 ชั้น */
const DELVE_GUARD_EVERY=5, DELVE_GUARD_HP=1.8, DELVE_GLAZE_HP=1.3;
const DELVE_SIT_AT=[0.2,0.45,0.7], DELVE_VAULT_SIT_AT=[0.15,0.35,0.55,0.75], DELVE_MYTHIC_DEPTH=10, DELVE_GAUNTLET_N=3;
/* v8.3.242 Delve เฟส 2B (เจ้าของ 27 ธ.ค.): ข้อแลกเปลี่ยนบนประตูห้อง 2–3 · มีทุกบาน ไม่ซ้ำกัน · มีผลเฉพาะห้องนั้น (แทน Streak + Risk เดิม) */
const DELVE_DEALS=[
  {id:'frenzy',emoji:'💨',name:'Frenzy',bad:'Foes +25% speed',good:'Sugar, Glaze +30%',spd:1.25,sugar:.3,glaze:.3},
  {id:'twin',emoji:'👥',name:'Twin Elites',bad:'Elites in pairs',good:'Epic/Legend +40%',gear:.4},
  {id:'glass',emoji:'💔',name:'Glass Cannon',bad:'−25% HP, +20% dmg',good:'Thread, EXP +35%',hpMul:.75,dmg:.2,thread:.35,xp:.35}];
/* แจกข้อแลกเปลี่ยนให้ประตู: สุ่มไม่ซ้ำ · Boss Gauntlet ไม่มี Elite ปกติ จึงไม่ได้ Twin Elites */
function delveDeals(types){ const pool=DELVE_DEALS.slice(),out=[]; for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  types.map((t,i)=>[t==='gauntlet'?0:1,i]).sort((a,b)=>a[0]-b[0]).forEach(([g,i])=>{ let k=pool.findIndex(q=>g||q.id!=='twin'); if(k<0)k=0; out[i]=pool.splice(k,1)[0]||DELVE_DEALS[0]; }); return out; }
const DELVE_SHRINE=[
  {id:'overdrive',emoji:'🤝',name:'Support Overdrive',desc:'Support hero cooldown −40%'},
  {id:'chain',emoji:'💥',name:'Chain Detonation',desc:'Slain enemies burst and hurt foes nearby'},
  {id:'reach',emoji:'🎯',name:'Hyper Reach',desc:'+45% attack range · +20% move speed'}];
function delveGuardianFloor(d){ return d>0&&d%DELVE_GUARD_EVERY===0; }
function delveGuardBadges(){ const g=((typeof Save!=='undefined'&&Save.data)||{}).delveGuard||{}; return Object.keys(g).filter(k=>g[k]).length; }
/* โบนัสของห้องที่ n: Glaze และเกียร์ดีตามห้อง (0/15/30%) + ข้อแลกเปลี่ยนของประตูที่เลือก */
function delveRunBonus(n,q){ q=q||{}; const st=DELVE_DIVE.loot[Math.max(1,Math.min(DELVE_DIVE.rooms,n|0))-1]; return {sugar:q.sugar||0,glaze:st+(q.glaze||0),gear:st+(q.gear||0),thread:q.thread||0,xp:q.xp||0,spd:q.spd||1,twin:q.id==='twin'}; }
// v6.22 Atlas Influence (3A): ทุกแมพมีรสประจำตัว · เคลียร์แล้วรสซึมไปแมพที่เชื่อม (+1 ชั้น/การเคลียร์ เพดาน 3/รส) · ชั้นละ ยาก+10% รางวัล+15% (กฎเหล็ก)
const AMAP_FLAVORS=[
  {id:'spicy',emoji:'🌶️',name:'Spicy',color:0xff6b4a,eff:'Enemies may leave fire puddles',rew:'+currency'},
  {id:'frosty',emoji:'❄️',name:'Frosty',color:0x7fd4ff,eff:'Enemies slower but tougher',rew:'+Weave Thread'},
  {id:'sweet',emoji:'🍯',name:'Sweet',color:0xffd166,eff:'Bigger swarms',rew:'+Sugar'},
  {id:'sour',emoji:'🍋',name:'Sour',color:0xc8f26b,eff:'Elites appear more often',rew:'+gear drops'},
  {id:'fermented',emoji:'🍄',name:'Fermented',color:0xc9a3ff,eff:'Enemies hit harder',rew:'+heirloom chance'}];
const AMAP_INF_CAP=3;
// v6.29: แต่ละ node บอกรางวัลหลักไว้ล่วงหน้า (แบบ Last Epoch) → แทน Farming target
const AMAP_REWARDS=[{id:'weapon',emoji:'⚔️',name:'Weapons',desc:'Gear drops are weapons'},{id:'armor',emoji:'🛡️',name:'Armor',desc:'Gear drops are armor, gloves or boots'},{id:'materials',emoji:'💠',name:'Materials',desc:'Gear drops become crafting currency'},{id:'sugar',emoji:'🍬',name:'Sugar',desc:'Boss Sugar ×1.5'}];
const DELVE_REWARD_BIAS={spicy:'weapon',frosty:'armor',sour:'materials',sweet:'sugar'};
function amapRewardOf(id){ const n=amapNode(id); if(!n)return AMAP_REWARDS[0]; const R=mulberry32(81300+Math.floor(_dh(n.x,n.d)*1e9)),b=DELVE_REWARD_BIAS[n.flavor.id]; if(b&&R()<0.6)return AMAP_REWARDS.find(r=>r.id===b); return AMAP_REWARDS[Math.floor(R()*AMAP_REWARDS.length)]; }
// v6.29: Pact milestone ปลดครั้งเดียวต่อตัวละคร ตาม Heat สูงสุดที่ผ่าน
const PACT_MILESTONES=[{heat:2,emoji:'🍬',name:'500 Sugar'},{heat:4,emoji:'💠',name:'5 epic currency'},{heat:6,emoji:'🗝️',name:'Hunger Key'},{heat:8,emoji:'🌟',name:'Legendary gear'},{heat:12,emoji:'✨',name:'Heirloom gear'}];
function pactBestChar(ch){ const m=Save.data.pactBestChar||{}; return m[ch]||0; }
const TITAN_RAGE4_HEAT=3;   // v7.7.6 Rage IV = Cocoa เคลียร์บอส Delve ที่ Depth 15 (heat 3)
function titanRage4Unlocked(){ try{ return typeof Save!=='undefined'&&!!Save.data&&pactBestChar('cocoa')>=TITAN_RAGE4_HEAT; }catch(e){ return false; } }
function amapFlavorOf(id){ const n=amapNode(id); return n?n.flavor:AMAP_FLAVORS[2]; }
function amapClears(id){ return id==='0,0'?0:(amapData()[id]|0); }
function amapInfluence(id){ return {}; // v6.36 ตัดระบบ Influence (ผู้เล่นมองไม่เห็นผล)
   const out={}; amapAdj(id).forEach(j=>{ const c=amapClears(j); if(!c)return; const f=amapFlavorOf(j).id; out[f]=Math.min(AMAP_INF_CAP,(out[f]||0)+c); }); return out; }
function amapInfLayers(inf){ return Object.values(inf||{}).reduce((a,b)=>a+b,0); }
function amapInfText(inf){ return AMAP_FLAVORS.filter(f=>inf[f.id]).map(f=>f.emoji+inf[f.id]).join(' '); }
// R7: ผัง passive ของ Atlas — 1 แต้ม/เลเวล · respec ฟรี
// Hunger Pact (แบบ Hades Heat): ติ๊กเงื่อนไขความยากใน Recipe Maps · แต่ละ rank = heat · รางวัล +7%/heat (กฎเหล็ก)
const PACT_TERMS=[
  {id:'hp',emoji:'🛡️',name:'Thick Dough',desc:'Enemies +15% HP per rank',max:3,heat:1},
  {id:'dmg',emoji:'🗡️',name:'Sharp Teeth',desc:'Enemies +15% damage per rank',max:3,heat:1},
  {id:'speed',emoji:'💨',name:'Sugar Rush',desc:'Enemies +10% move speed per rank',max:2,heat:2},
  {id:'horde',emoji:'🐜',name:'Endless Swarm',desc:'Enemies spawn 15% faster per rank',max:2,heat:1},
  {id:'boss',emoji:'👑',name:'Gluttonous Boss',desc:'Recipe boss +25% HP per rank',max:2,heat:2},
  {id:'frail',emoji:'💔',name:'Brittle Shell',desc:'You start with −10% max HP per rank',max:2,heat:2},
  {id:'heal',emoji:'🚫',name:'Empty Pantry',desc:'Healing −50% per rank (rank 2: none)',max:2,heat:2},
  {id:'hunger',emoji:'⏳',name:'Ravenous Clock',desc:'Hunger Meter needs +20% kills · mission rooms: 10s less time, per rank',max:2,heat:1}
];
const PACT_REWARD_PER_HEAT=0.07;
function egCharKey(){ return (Save.data&&Save.data.character)||'momo'; }
const ATLAS_NODES=[
  {id:'cartographer',emoji:'🧭',name:'Cartographer',max:3,desc:'+10% chance per level for dropped recipes to be one tier higher'},
  {id:'bounty',emoji:'📜',name:'Bountiful Pantry',max:3,desc:'+8% chance per level to drop a second recipe'},
  {id:'rarity',emoji:'💎',name:'Fine Ingredients',max:3,desc:'Dropped recipes are Magic/Rare more often'},
  {id:'appetite',emoji:'🍽',name:'Big Appetite',max:3,desc:'+6% Hunger per kill in Feast rooms · +10s mission time, per level'},
  {id:'fortune',emoji:'💰',name:'Chef’s Fortune',max:3,desc:'+8% recipe run rewards per level'},
  {id:'eventful',emoji:'⛩️',name:'Eventful Kitchen',max:2,desc:'Lv1: event 30% into the room · Lv2: a second event at 70%'},
  {id:'speedster',emoji:'⚡',name:'Quick Service',max:2,desc:'+10s speed-bonus time per level'}
];
/* v6.80 E3: Atlas passives + Pact milestones → one Depth Track. Passives unlock by record depth (no points/respec); milestones (per hero) sit on the same track */
const DEPTH_TRACK=(()=>{ const seq=['appetite','cartographer','bounty','fortune','eventful','rarity','speedster','appetite','cartographer','bounty','fortune','rarity','eventful','speedster','appetite','cartographer','bounty','fortune','rarity'],ms={};
  for(const m of PACT_MILESTONES)ms[m.heat*5]=m; const out=[]; let d=5,i=0; while(i<seq.length||Object.keys(ms).some(k=>+k>=d)){ if(ms[d])out.push({d,kind:'milestone',m:ms[d]}); else if(i<seq.length)out.push({d,kind:'passive',id:seq[i++]}); d+=5; } return out; })();
const ATLAS_HIDDEN=['cartographer','bounty','rarity'];   /* v8.3.237 ใช้กับระบบสูตรเก่า ไม่มีผลแล้ว → ซ่อนจนกว่าจะมี Atlas ใหม่ (เฟส 3) */
function depthTrackShown(){ return DEPTH_TRACK.filter(t=>t.kind!=='passive'||!ATLAS_HIDDEN.includes(t.id)); }
function delveBestDepth(){ return ((Save.data&&Save.data.delve)||{}).best|0; }
function atlasLv(id){ const b=delveBestDepth(); return DEPTH_TRACK.filter(t=>t.kind==='passive'&&t.id===id&&t.d<=b).length; }
function recipePar(){ return RECIPE_PAR+atlasLv('speedster')*10; }
function recipeThemes(){ return STAGES.map((s,i)=>i).filter(i=>STAGES[i].ready!==false); }
// v6.5.0 Map Table: ไม่มีไอเทมแผนที่แล้ว · เลือกธีม + Tier (≤ เคลียร์สูงสุด+1) + mod เอง · mod จ่าย currency ตอนกด Start (ช่อง 1/2/3 = transmute/regal/exalt)
function mapTierCap(){ return Math.max(1,Math.min(RECIPE_TIER_MAX,Math.max((Save.data.recipeMaxClear||0)+1,Save.data.mapTierLegacy||1))); }
function mapTable(){ let m=Save.data.mapTable; if(!m)m=Save.data.mapTable={node:1,mods:[]};
  if(m.node==null||!amapNode(m.node)||!amapOpen(m.node)){ const n=amapNext(); m.node=n!==undefined?n:delveRow(1)[0].id; } const nd=amapNode(m.node); m.theme=nd.eng; m.tier=nd.tier; m.mods=(m.mods||[]).filter(id=>recipeModDef(id)&&id!==nd.imp).slice(0,3); return m; }
function mapTableRecipe(){ const m=mapTable(),nd=amapNode(m.node),mods=(nd.mods||[]).slice(); return {uid:'table',node:nd.id,theme:nd.eng,tier:nd.tier,rarity:mods.length>=3?'rare':mods.length?'magic':'normal',mods}; }
function recipeMul(r){ const nd=r&&r.node!=null?amapNode(r.node):null,m=nd?delveMul(nd.d):riftTierMul(r.tier); let hp=m.hp,dmg=m.dmg,rw=m.reward; (r.mods||[]).forEach(id=>{const d=recipeModDef(id); if(d){hp*=d.hp;dmg*=d.dmg;rw*=d.reward;}}); return {hp,dmg,reward:rw}; }
function riftTierMul(t){ t=Math.max(1,t|0); return {hp:1+0.18*(t-1),dmg:1+0.12*(t-1),reward:1+0.15*(t-1)}; }
const CHAPTERS = [
  { name:'Chapter 1 · Rise from Below', emoji:'🐜', desc:'Sour Ant Nest → Bitter Crown Oven', ready:true, stages:[0,4] },
  { name:'Chapter 2 · The Ferment Garden', emoji:'🌿', desc:'The crown seed carries memory up to a canopy blooming out of season', ready:true, stages:[5,9] },
  // v4.70: เจ้าของเปลี่ยนแผนเป็น 3 Chapter แล้วเข้า Endgame (ตัด Ch4/Ch5 เดิมออก) · Ch3 = บทสุดท้าย รวมต้นตอวงจรความหิว
  { name:'Chapter 3 · Throne of the First Seed', emoji:'🌑', desc:'The final chapter — face the crown planter and end the hunger cycle', ready:true, stages:[10,14] },
];

// v8.0.23 เจ้าของ: Awards ใหม่ — 4 หมวด · แต่ละรายการมีขั้น ★ (ส่วนใหญ่ 5) · รางวัล Sugar → Thread → หีบทอง → ฉายา · ★ สุดท้ายของหมวดปลดกรอบโปรไฟล์สีหมวด
const AW_CATS=[{id:'story',emoji:'📖',name:'Story',col:0xffd166},{id:'heroes',emoji:'🍡',name:'Heroes',col:0xff8fb8},{id:'combat',emoji:'⚔️',name:'Combat',col:0xff7a6a},{id:'collect',emoji:'💎',name:'Collection',col:0x7fe3d0}];
const STAR_MILESTONES=[5,10,15,20,25,30,35,40,45],STAR_MILESTONE_REW=[{sugar:80},{thread:20},{chest:'gold'},{sugar:200},{thread:40},{chest:'gold'},{sugar:300},{thread:60},{chest:'gold'}],MA_CAP_PER_STAR=1;   /* v8.3.158 เจ้าของ: ดาวรวม 9 ขั้น ทุก 5 ดวง สลับ Sugar/Thread/หีบทอง · ขั้น 45 ได้ฉายา Star Keeper · ดาว 1 ดวง = เพดาน Atlas +1 */
function starTotal(){ const d=(typeof Save!=='undefined'&&Save.data)||{}; return awStars(d,0,14); }
function maStarCap(){ return MA_CAP_PER_STAR*starTotal(); }
const AW_REWARD=[{sugar:80},{thread:20},{sugar:200,thread:25},   /* v8.3.20 ไม่มี Shovels */{chest:'gold'},{thread:60,title:true}];
function awSum(o,re){ let n=0; for(const k in o||{})if(!re||re.test(k))n+=Number(o[k])||0; return n; }
function awCleared(d,a,b){ const m=d.stageMastery||{}; let n=0; for(let i=a;i<=b;i++)if(m[i])n++; return n; }
function awStars(d,a,b){ const S=d.stageStars||{}; let n=0; for(let i=a;i<=b;i++){ const m=S[i]|0; n+=(m&1?1:0)+(m&2?1:0)+(m&4?1:0); } return n; }
function awHeroList(){ const c=(typeof Save!=='undefined'&&Save.data&&Save.data.chars)||[],hs=['momo',...c]; return hs.filter((x,i)=>hs.indexOf(x)===i&&!(typeof HEROES_WIP!=='undefined'&&HEROES_WIP.includes(x))); }
function awardList(){ const L=[],H=(typeof CHARACTERS!=='undefined'?CHARACTERS:{}),A=(cat,id,emoji,name,desc,tiers,val,title)=>L.push({cat,id,emoji,name,desc,tiers,val,title});
  ['🐜','🌿','🌑'].forEach((e,c)=>{ A('story','ch'+(c+1),e,'Chapter '+(c+1)+' Hero','Clear stages in Chapter '+(c+1),[1,2,3,4,5],d=>awCleared(d,c*5,c*5+4),['Nest Breaker','Garden Keeper','Seed Savior'][c]);
    A('story','stars'+(c+1),'⭐','Chapter '+(c+1)+' Stars','Earn stage stars in Chapter '+(c+1),[3,6,9,12,15],d=>awStars(d,c*5,c*5+4),['Star of the Nest','Star of the Garden','Star of the Throne'][c]); });
  L.push({cat:'story',id:'starsAll',emoji:'🌟',name:'Star Keeper',desc:'Earn stars on any stage',tiers:STAR_MILESTONES,val:d=>awStars(d,0,14),title:'Star Keeper',rew:STAR_MILESTONE_REW});   /* v8.3.158 เจ้าของ 14 ธ.ค.: ดาวรวม = ทรัพยากร · รางวัลทุก 5 ดวง */
  A('story','rank','🎖','Weaver','Reach a higher Weave Rank',[1,2,3,4,5],d=>d.rank||0,'Master Weaver');
  A('story','pinnacle','🦷','Last Bite Breaker','Defeat The Hunger Beneath',[1,3,5,10,20],d=>d.pinnacleKills||0,'Hunger Tamer');
  for(const h of awHeroList()){ const n=(H[h]&&H[h].name)||h,e=(H[h]&&H[h].emoji)||'🍡';
    A('heroes','hw_'+h,e,n+' Champion','Clear stages with '+n,[1,5,15,30,60],d=>((d.heroWins||{})[h]||{}).wins||0,n+' Champion');
    A('heroes','hb_'+h,e,n+' Builds','Clear a stage with each of '+n+'’s 3 Builds',[1,2,3],d=>Object.keys(((d.heroWins||{})[h]||{}).builds||{}).length,n+' Master'); }
  A('heroes','roster','👪','The Freed Family','Free more heroes',[2,3,4,5],d=>awHeroList().length,'Family Hero');
  A('combat','kills','☠️','Flavor Hunter','Defeat enemies',[100,1000,5000,20000,100000],d=>awSum(d.bestiary),'Thousand-Flavor Hunter');
  A('combat','bosses','👑','Boss Breaker','Defeat stage bosses',[1,5,15,40,100],d=>awSum(d.bestiary,/^boss\d+$/),'Crown Breaker');
  A('combat','minis','💀','Mini Menace','Defeat minibosses',[1,10,30,80,200],d=>awSum(d.bestiary,/^mini\d+$/),'Mini Menace');
  A('combat','kicks','🦶','Counter Kicker','Kick objects into bosses',[1,10,30,80,200],d=>d.kicks||0,'Golden Boot');
  A('combat','uniques','⭐','Signature Move','Use your Unique',[10,100,500,2000,5000],d=>d.uniqueCasts||0,'Showstopper');
  A('collect','gear','🎒','Collector','Own different gear items',[3,12,30,60,100],d=>(d.ownedGear||[]).length,'Collector');
  A('collect','legend','🌟','Legend Hunter','Find Legendary items',[1,3,6,10,15],d=>(d.ownedGear||[]).filter(id=>String(id).startsWith('lg_')).length,'Legend Hunter');
  A('collect','chests','🧰','Treasure Seeker','Open chests in the Bazaar',[1,10,30,80,200],d=>d.chestsOpened||0,'Treasure Seeker');
  A('collect','bestiary','📖','Bestiary','Discover different monsters',[5,15,30,50,80],d=>Object.keys(d.bestiary||{}).filter(k=>(d.bestiary[k]||0)>0).length,'Monster Scholar');
  // v8.0.28 เจ้าของ: รางวัลลับ ซ่อนชื่อจนกว่าจะทำได้ (ขั้นเดียว = ฉายาเลย)
  const S=(cat,id,emoji,name,desc,val,title)=>L.push({cat,id,emoji,name,desc,tiers:[1],val,title,secret:true}),X=d=>d.secrets||{};
  S('story','sec_week','📅','Creature of Habit','Claim all 7 days of the login calendar',d=>((d.loginCal||{}).n||0)>=7?1:0,'Regular');
  S('story','sec_deep','🕳️','Into the Dark','Reach floor 20 of the Temple Depths',d=>((d.dig||{}).best||0)>=20?1:0,'Deep Digger');
  S('combat','sec_close','💓','By a Hair','Win a stage with 5% HP or less',d=>X(d).close?1:0,'Lucky Survivor');
  S('combat','sec_x4','⏩','Fast Forward','Win a stage at x4 speed',d=>X(d).x4?1:0,'Speedrunner');
  S('collect','sec_sugar','🍬','Sugar Hoard','Hold 100,000 Sugar at once',d=>(d.sugar||0)>=100000?1:0,'Sugar Baron');
  S('collect','sec_silver','🍀','Silver Lining','Get a Legend from a Silver Chest',d=>X(d).silverLegend?1:0,'Lucky Star');
  S('collect','sec_titles','🎖','Name Dropper','Collect 3 titles',d=>((d.titles||[]).length)>=3?1:0,'Many Names');
  return L; }
function awHidden(a,d){ return !!a.secret&&awReached(a,d)<1&&awClaimed(a,d)<1; }
function awReached(a,d){ const v=a.val(d); let t=0; while(t<a.tiers.length&&v>=a.tiers[t])t++; return t; }
function awClaimed(a,d){ return Math.min(a.tiers.length,((d.awards||{})[a.id])|0); }
function awReward(a,t){ const R=a.rew||AW_REWARD,r=Object.assign({},R[Math.min(t,R.length-1)]); if(t===a.tiers.length-1){ r.title=true; if(!r.thread)r.thread=60; } else if(r.title)delete r.title; return r; }
function awReady(d){ return awardList().some(a=>awReached(a,d)>awClaimed(a,d)); }
function awFrames(d){ return AW_CATS.filter(c=>awardList().some(a=>a.cat===c.id&&!a.secret&&awClaimed(a,d)>=a.tiers.length)).map(c=>c.id); }

const ACHIEVEMENTS=[
  {id:'first',emoji:'⚔️',name:'First Taste of Victory',desc:'Defeat your first enemy',reward:30,test:d=>Object.values(d.bestiary||{}).reduce((a,b)=>a+b,0)>=1},
  {id:'hunter',emoji:'☠️',name:'Thousand-Flavor Hunter',desc:'Defeat 1,000 enemies total',reward:180,test:d=>Object.values(d.bestiary||{}).reduce((a,b)=>a+b,0)>=1000},
  {id:'stage1',emoji:'🐜',name:'Sour Nest Conqueror',desc:'Clear Stage 1 for the first time',reward:60,test:d=>!!(d.stageMastery||{})[0]},
  {id:'stage2',emoji:'🚰',name:'Drain Diver',desc:'Clear Stage 2 — The Rotting Drain',reward:90,test:d=>!!(d.stageMastery||{})[1]},
  {id:'stage3',emoji:'🌶️',name:'Engine Room Escape',desc:'Clear Stage 3 — Chili Engine Room',reward:110,test:d=>!!(d.stageMastery||{})[2]},
  {id:'stage4',emoji:'🧊',name:'Prison Break',desc:'Clear Stage 4 — Sugar Frost Prison',reward:140,test:d=>!!(d.stageMastery||{})[3]},
  {id:'hunger',emoji:'🌑',name:'Hunger Ender',desc:'Defeat the Hunger’s Mouth',reward:300,test:d=>!!(d.stageMastery||{})[4]},
  {id:'master',emoji:'🏆',name:'Lord of the Under-Kitchen',desc:'Mastery on all 5 stages',reward:250,test:d=>[0,1,2,3,4].every(i=>(d.stageMastery||{})[i])},
  {id:'hell',emoji:'🔥',name:'Last Bite Breaker',desc:'Defeat The Hunger Beneath',reward:220,test:d=>(d.pinnacleKills||0)>=1||(d.diffBest||[]).some(v=>v>=3)},   // v7.8.93 Story ระดับเดียว → เป้าใหม่ (diffBest เก่าเก็บไว้นับให้เซฟเดิม)
  {id:'gear3',emoji:'🎒',name:'Kitted Out',desc:'Collect 3 pieces of equipment',reward:70,test:d=>(d.ownedGear||[]).length>=3},
  {id:'legend',emoji:'👑',name:'Legend Hunter',desc:'Find a Legendary item',reward:150,test:d=>(d.ownedGear||[]).some(id=>String(id).startsWith('lg_'))},
  {id:'collector',emoji:'💎',name:'Charm Collector',desc:'Collect at least 12 items',reward:160,test:d=>(d.ownedGear||[]).length>=12},
  {id:'family',emoji:'🍡',name:'The Freed Family',desc:'Unlock the five story fighters',reward:220,test:d=>['momo','mint','cocoa','taro','yuzu'].every(id=>(d.chars||[]).includes(id))},
  {id:'bond',emoji:'⭐',name:'Eternal Weave',desc:'Weave up to Rank 1',reward:200,test:d=>(d.rank||0)>=1},
];

// Taro pre-build needles: no chain/mark/charge loop, saved ranks keep their IDs.
function taroNeedleProfile(b,p,level,dm){const r=b?.ranks||{},evo=!!b?.evolved,cl=b?.mutation==='chainlord',sc=b?.mutation==='stormcaller';
  const reach=Math.max(0,r.arc||0)+Math.max(0,p.weaponChains||0)+(cl?2:0)+(evo?3:0),raw=(level>=6?3:level>=4?2:1)+Math.max(0,r.surge||0)+(sc?2:0)+(evo?2:0)+Math.max(0,p.gearCount||0);
  const baseR=typeof heroAttackRange==='function'?heroAttackRange('taro',p,level>=6?1.25:1):(level>=6?420:310);
  return {shots:Math.min(3,raw),range:Math.min(900,baseR*(1+reach*.08+Math.max(0,p.gearArea||0))*(cl?1.35:1)*(evo?1.4:1)),damage:(14+level*4.2)*dm*(level>=6?1.15:1)*(sc?1.2:1)*(evo?1.2:1)*(1+Math.min(.25,Math.max(0,raw-3)*.05))};
}
// Taro T1: pure foundation. T2/T3/T4 enable the three path resolvers.
const TARO_SOURCE_POLICY=Object.freeze({spark:false,sparkChild:true,sentry:true,beacon:true,chain:false,unique:false,smite:false,tempestBasic:false,sweep:false,repeat:true,splash:true,shrapnel:true,nova:true,bomb:true});
function taroSecondary(scene){return scene.character==='taro'&&scene._taroDamageContext?.terminal===true;}
function taroEnemyToken(e){return e&&Number.isSafeInteger(e._taroSpawnId)?{enemy:e,id:e._taroSpawnId}:null;}
function taroTargetValid(token,origin,range=Infinity){const e=token?.enemy;
  return !!(e&&e._taroSpawnId===token.id&&e.active&&e.hp>0&&!e.isDummy&&!e._phaseGateLocked&&!(e._phaseInvuln>0)&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Math.hypot(e.x-origin.x,e.y-origin.y)<=range);
}
function taroTargetTier(e){return e.isBoss?2:(e.isMini||e.isElite?1:0);}
function taroPriorityTarget(enemies,origin,range,mark=null){
  const candidates=enemies.map(taroEnemyToken).filter(t=>taroTargetValid(t,origin,range));
  candidates.sort((a,b)=>taroTargetTier(b.enemy)-taroTargetTier(a.enemy)||b.enemy.hp-a.enemy.hp||Math.hypot(a.enemy.x-origin.x,a.enemy.y-origin.y)-Math.hypot(b.enemy.x-origin.x,b.enemy.y-origin.y)||a.id-b.id);
  const best=candidates[0]||null;
  return taroTargetValid(mark,origin,range)&&(!best||taroTargetTier(mark.enemy)>=taroTargetTier(best.enemy))?mark:best;
}
function taroInvestments(b,p,paths){const out={dmg:1,cd:1,count:0,range:0};
  const add=(fx,n)=>{for(const k of ['dmg','cd','count','range'])if(Number.isFinite(fx?.[k])){if(k==='dmg'||k==='cd')out[k]*=Math.pow(fx[k],n);else out[k]+=fx[k]*n;}};
  const path=paths.find(x=>x.id===b.path);
  for(const u of path?.upgrades||[]){const count=Number.isFinite(u.fx?.count),n=Math.max(0,Math.min(u.max*(count?1:1.55),count?(b.lv?.[u.id]??b.ranks?.[u.id]??0):(b.ranks?.[u.id]??b.lv?.[u.id]??0)));if(b.path==='tempest'&&u.id==='p_gale')continue;add(u.fx,n);}
  for(const [fx,n] of p._pt?.fx||[])add(fx,Math.max(0,n));
  out.count+=Math.max(0,p.gearCount||0);out.range+=Math.max(0,p.gearArea||0);return out;
}
function taroCombatProfile(b,p,level,paths,options={}){
  const inv=taroInvestments(b,p,paths),r=b.ranks||{},aw=level>=6,evo=!!b.evolved,chainlord=b.mutation==='chainlord',stormcaller=b.mutation==='stormcaller';
  const arc=Math.max(0,r.arc||0)+Math.max(0,p.weaponChains||0)+(chainlord?2:0)+(evo?3:0);
  const rawRoots=(aw?3:level>=4?2:1)+Math.max(0,r.surge||0)+(stormcaller?2:0)+(evo?2:0)+Math.max(0,inv.count);   /* v8.0.79 เจ้าของ: Arc เริ่มบิลด์ยิงหลายทางเกิน → เอาสายแถม +1 ของ storm ออก (สายเพิ่มตามเลเวล 4/6 และการ์ดเหมือนเดิม) */
  const unitD=(14+level*4.2)*(p.dmgMul||1)*(options.skillPower??1)*(options.weaponDamage??1)*(1+Math.max(0,r.power||0)*.12)*(options.infusionDirect??1)*(stormcaller?1.2:1)*(evo?1.2:1)*inv.dmg;
  const unitC=Math.max(1.4,2.2-(aw?6:level)*.08)*(aw?.85:1)*Math.pow(.92,Math.max(0,r.rate||0))*Math.pow(.97,Math.max(0,r.tempo||0))*(p.cdMul||1)*(options.weaponCooldown??1)*(options.forgeCadence??1)*inv.cd;
  const base={storm:{dmg:.6,cd:1.25},smite:{dmg:1.8,cd:1.35},tempest:{dmg:.65,cd:.85}}[b.path];   // v8.0.37 เจ้าของ: Arc แรง+รัวเกิน → dmg .75→.6, cd 1→1.25
  if(!base)return null;
  const victims=Math.min(10,4+arc),chainExcess=Math.min(.15,Math.max(0,4+arc-10)*.03),rootExcess=Math.min(.25,Math.max(0,rawRoots-3)*.05);
  return {path:b.path,unitD,unitC,primaryDamage:unitD*base.dmg,interval:Math.max(.35,unitC*base.cd),rawRoots,arc,
    roots:b.path==='storm'?Math.min(3,rawRoots):1,victims,chainBonus:1+chainExcess,rootBonus:1+rootExcess,
    jumpRange:Math.min(360,180*(chainlord?1.4:1)*(evo?1.5:1)*(1+inv.range)),rootRange:Math.min(900,(typeof heroAttackRange==='function'?heroAttackRange('taro',p,aw?1.25:1):(aw?420:310))*(1+inv.range)),
    extraStrikeBonus:1+Math.min(.4,Math.max(0,rawRoots-1)*.08),splashTargets:Math.min(3,arc),splashBonus:1+Math.min(.25,Math.max(0,arc-3)*.05),
    novaRadius:Math.min(280,(180+Math.min(60,arc*8))*(chainlord?1.15:1)*(evo?1.15:1)),
    dashCooldownMul:taroGaleCooldown(b)};
}
function taroMovementSample(previous,point,options={}){
  const sample={x:point.x,y:point.y,playing:!!options.playing};let distance=0;
  if(previous?.playing&&sample.playing&&options.intentional&&!options.dashing&&!options.forced&&options.dt>0&&options.dt<=.1&&Number.isFinite(options.maxSpeed)){
    const dx=point.x-previous.x,dy=point.y-previous.y,len=Math.hypot(dx,dy),ix=options.intentX||0,iy=options.intentY||0,il=Math.hypot(ix,iy),envelope=Math.max(0,options.maxSpeed)*options.dt;
    const along=il?((dx*ix+dy*iy)/il):0;
    if(Number.isFinite(len)&&len<=envelope*1.25+2&&along>0&&along>=len*.5)distance=Math.min(len,along,envelope);
  }
  return {sample,distance,chargeGain:distance*100/720};
}
function taroNewState(run,pathEpoch,path,player){return {run,pathEpoch,path,player,enabled:false,time:0,charge:0,novaAt:0,mark:null,sample:null,sweep:null,jobs:[],fx:new Set(),attackSeq:0,shrapnelBucket:-1,shrapnelCount:0};}
function taroQueueEvent(t,kind,delay,callback,options={}){
  if(!t.enabled||!Object.hasOwn(TARO_SOURCE_POLICY,kind)||!Number.isFinite(delay)||delay<0||typeof callback!=='function'||t.jobs.length>=64)return null;
  if(kind==='bomb'&&t.jobs.filter(j=>j.kind==='bomb').length>=3)return null;
  if(kind==='shrapnel'){const bucket=Math.floor(t.time/.25);if(bucket!==t.shrapnelBucket){t.shrapnelBucket=bucket;t.shrapnelCount=0;}if(t.shrapnelCount>=8)return null;t.shrapnelCount++;}
  const job={kind,remaining:delay,callback,run:t.run,pathEpoch:t.pathEpoch,token:options.token||null,range:options.range??Infinity,attackId:options.attackId??++t.attackSeq};t.jobs.push(job);return job;
}
function taroAdvanceQueue(t,dt,isValid){
  const batch=t.jobs;t.jobs=[];const due=[];
  for(const job of batch){if(job.run!==t.run||job.pathEpoch!==t.pathEpoch)continue;job.remaining-=dt;if(job.remaining<=0)due.push(job);else t.jobs.push(job);}
  for(const job of due){if(job.run!==t.run||job.pathEpoch!==t.pathEpoch)continue;const valid=isValid(job);if(valid==='hold'){t.jobs.push(job);continue;}if(valid)job.callback(job);}
}
function taroSegmentDistance(point,from,to){const dx=to.x-from.x,dy=to.y-from.y,d2=dx*dx+dy*dy,k=d2?Math.max(0,Math.min(1,((point.x-from.x)*dx+(point.y-from.y)*dy)/d2)):0;return Math.hypot(point.x-from.x-k*dx,point.y-from.y-k*dy);}
function taroSwarmProfile(b,p,base){const r=b?.ranks||{},rank=id=>Math.max(0,r[id]??b?.lv?.[id]??0),count=base.rawRoots;
  if(b.path==='smite'){const excess=Math.max(0,Math.floor(count+1)-10),pierce=base.arc,range=Math.min(900,base.rootRange*(b.mutation==='chainlord'?1.4:1)*(b.evolved?1.5:1)*(1+.15*Math.min(6,Math.max(0,pierce))));
    /* v7.8.77 เจ้าของ: โจมตีปกติเริ่มต้นลดจำนวน (+3→+1 ลูก: Lv1 2 ลูก, Lv4+ 3 ลูก, เดิม 4/5) และยิงห่างขึ้น ×1.3 */ /* v7.8.21 เจ้าของ: อยู่นานขึ้น เร็วขึ้น ทะลุศัตรู (pierce พื้น 2) · แตกตัว 2 รุ่น: บิน 0.42 วิ แตก 2 ลูก ลูกลูกแตกอีก 2 ลูกเล็ก */
    return {interval:Math.max(.45,base.unitC*1.3),damage:base.unitD*.75*(1+Math.min(.25,excess*.04)),   /* v7.8.69 เจ้าของ: Spark ไม่หายตอนโดนแล้ว pierce ไร้ความหมาย → ทุกขั้นของ arc = +10% ดาเมจ */count:Math.min(10,Math.floor(count+1)),pierce:Math.min(5,2+Math.floor(pierce)),speed:Math.min(640,460*(1+.12*rank('p_spark_speed'))),life:Math.min(5,3.5*(1+.15*rank('p_spark_life'))*range/520),range,split:rank('p_spark_split')>0?.65:.45};}
  const radius=Math.min(140,105*(1+Math.min(.4,Math.max(0,count-1)*.08))),range=base.rootRange;   /* v7.8.63 เจ้าของ: วงช็อตเริ่มใหญ่ขึ้น 85→105 · ลูกบอลเร็วขึ้น 110→145 */   // v7.8.24 Ball Lightning แบบ PoE: ลูกเล็กลอยช้า ช็อตทุกตัวในรัศมีนี้ทุก 0.15 วิ
  // v8.0.88 เจ้าของ: Sentry เริ่ม 2 ต้น · การ์ด +1 (surge) เพิ่มต้น (สูงสุด 3) · Reserve Cell (arc) = ยิงถี่ขึ้น 10%/ขั้น (สูงสุด +60%) แทนอายุยาวขึ้น
  const sentries=Math.min(TARO_SENTRY_MAX,2+rank('surge')+(b.mutation==='stormcaller'?1:0)+(b.evolved?1:0)),fire=1+.10*Math.min(6,Math.max(0,base.arc||0));
  return {interval:Math.max(.55,base.unitC),damage:base.unitD*.21,/* v8.3.195 เจ้าของ: Sentry แรงเกิน (5,384 DPS ใส่บอส C2-4) → ลด 30% (.30→.21) */pulse:Math.max(.65*TARO_SENTRY_SLOW,base.unitC*1.15*TARO_SENTRY_SLOW/fire),   /* v8.3.90 เจ้าของ: Ball Lightning ถี่เกินตั้งแต่ต้น → ช้าลง 40% ทุกเลเวล (พื้น .65→.91) */   /* v8.1.53 เจ้าของ: ป้อมยิงถี่เกิน ยืนนิ่งก็ผ่าน → ช้าลง ~35% (.84→1.15, พื้น .4→.65) */nodeLife:5,sentries,fire,radius,range,orbLife:Math.min(6,(range+radius)/TARO_BL_SPEED),overload:1.5*Math.min(2,rank('p_sentry_overload')),link:.8*Math.min(2,rank('p_sentry_link'))};
}
const TARO_SENTRY_SLOW=1.4;   /* v8.3.90 เจ้าของ: Ball Lightning ช้าลง 40% */
const TARO_ARC_BOSS_HITS=4;   // v8.1.163 เจ้าของ A: Arc ตีบอส/มินิ ต่อสาย = เต็ม 1 + เด้งกลับ 3 (เดิม 1+2 v8.0.82) · Spark ตีบอสซ้ำทุก 0.2 วิ (เดิม .3)
const TARO_ARC_JUMP=180,TARO_ARC_STARTER=.75,TARO_ARC_LOOP=.6,TARO_ARC_LOOP_MAX=2,TARO_SHOCK_MAX=5,TARO_SHOCK_PER=.05,TARO_SHOCK_LIFE=3,TARO_OVER_R=150,TARO_OVER_TIME=3,TARO_NEEDLE_SPEED=950,TARO_NEEDLE_POWER=1.35,TARO_BL_TICK=.15,TARO_BL_SPEED=145,TARO_BL_MAX_ZAPS=6,TARO_ORB_HIT_GAP=.13,TARO_SENTRY_LEASH=350,TARO_ORB_CAP=36,TARO_SENTRY_MAX=3,TARO_OVERCHARGE=1.5,TARO_LINK_RANGE=420,TARO_BEACON_STRIKE_R=200;   // v7.8.19 Sentry fixes
// v7.8.60 เจ้าของ: ดาวรายด่าน 3 ดวง (ภารกิจ) · บันทึก Save.data.stageStars[idx] = bitmask สูงสุดที่เคยได้ · ดาวใหม่ = Sugar โบนัส × รางวัลความยาก (กฎเหล็ก)
const STAGE_STARS=[{name:'Clear the stage'},{name:'Finish with 70%+ HP'},{name:'Never drop below 30% HP'}],STAGE_STAR_SUGAR=30;
const LEVELUP_DELAY_MS=650;   // v7.8.58 หน่วงก่อนเปิดการ์ดเลเวลอัพ
const TARO_ARC_HOP_MS=200,TARO_MAG_TIME=10,TARO_MAG_MUL=1.25;   // v7.8.71 เจ้าของ: กลับเป็น 200 (v7.8.69 ลอง 350)   // v7.8.61 เจ้าของ: 85→200 ms ต่อ 1 กระโดด
const TARO_MARK_RANGE=700,TARO_MARK_TIME=2,TARO_MARK_FAST=1,TARO_BURST_SPREAD=1.1,TARO_BURST_SPEED=1.35,TARO_MARK_BONUS=1.5,TARO_MARK_TURN=8,TARO_MARK_BLAST_R=130,TARO_ORB_SEEK=360,TARO_ORB_TURN=2.6,TARO_ORB_LINGER=.3,TARO_ORB_BIG_GAP=.18,TARO_UQ_GROW=.12,TARO_STATIC_HITS=40,TARO_STATIC_MUL=13,TARO_PLASMA_BOSS=1.75,TARO_STORM_COUNT=36,TARO_STORM_GAP=.05,TARO_STORM_FUSE=1.1,TARO_STORM_R=72;   // v7.8.33 Spark Storm   // v7.8.31 Plasma Field ×1.75 ต่อบอส/มินิ
const SEASON_PETALS=12;   // v7.8.55 เจ้าของเลือก A: C2-4 Seasonal Harvest — ฆ่ามอน = กลีบของฤดูปัจจุบัน · 4 ฤดู × 12 · ไม่มีพลาด
const TARO_SHOCK_MAX_BIG=15,TARO_DISCHARGE_HITS=25,TARO_DISCHARGE_MUL=10;   // v7.8.52 เจ้าของ A+B+C Sentry: Shock บนบอส/มินิ 15 ชั้น · ช็อตโดนตัวเดิมครบ 25 = ฟ้าผ่า ×10 · ลูกบอลระเบิดตอนหมดอายุเป็นพื้นฐาน
const TARO_SPARK_HIT_R=10,TARO_SPARK_HOME_R=180,TARO_SPARK_HOME_TURN=2.4;   // v7.8.51 เจ้าของ A+B: ระยะโดน = ตัวมอนจริง + ประกาย · เลี้ยวหามอนธรรมดาที่ยังไม่โดนเบา ๆ
const TARO_SPARK_TURN=5,TARO_SPARK_BOSS_GAP=.2,TARO_SPARK_GENS=2,TARO_SPARK_SPLIT_AT=.42,TARO_SPARK_SCALE=[1.25,.9,.65];   // v7.8.21 Spark fission
function taroBeaconProfile(dm,level,echo){const n=Math.max(1,Math.min(4,level||1));return {strike:(8+4*n)*dm*(1+(n-1)*.22),life:4+n+(echo?2:0),interval:1.02-n*.07,range:520+(echo?40:0),damage:(9+n*7)*dm*(1+(n-1)*.22)*.35,orbRadius:95,orbLife:4.2,speed:TARO_BL_SPEED};}
// v7.8.24 Lightning damage swings wide (owner): uniform 0.2–1.8, mean 1.0, for Spark/Sentry/Beacon hits.
function taroLightningRoll(){return .2+Math.random()*1.6;}
// v8.3.256 เจ้าของ: Spark เด้งกับผนังของฉาก (ห้อง/ทางในด่านที่มีผังและ Dream Gate) ไม่ใช่ขอบจอ · ลานเปิด = ขอบแมพใน taroProjectileStep
function taroBounceShape(p,S,m=12){const q=dreamNear(S,p.x,p.y,m);if(!q)return false;const l=Math.hypot(q.x-p.x,q.y-p.y)||1,nx=(q.x-p.x)/l,ny=(q.y-p.y)/l,vx=Math.cos(p.angle),vy=Math.sin(p.angle),d=vx*nx+vy*ny;p.x=q.x;p.y=q.y;if(d<0)p.angle=Math.atan2(vy-2*d*ny,vx-2*d*nx);return true;}
// Swept first-contact reflection: thin solid props cannot be tunnelled through.
function taroProjectileStep(p,dt,limit,boxes=[]){let x=p.x+Math.cos(p.angle)*p.speed*dt,y=p.y+Math.sin(p.angle)*p.speed*dt,angle=p.angle;const dx=x-p.x,dy=y-p.y;let first=null;
  for(const box of boxes){let near=0,far=1,axis=null;for(const [v,d,lo,hi,key] of [[p.x,dx,box.left-3,box.right+3,'x'],[p.y,dy,box.top-3,box.bottom+3,'y']]){if(Math.abs(d)<1e-8){if(v<lo||v>hi){far=-1;break;}}else{let a=(lo-v)/d,b=(hi-v)/d;if(a>b)[a,b]=[b,a];if(a>near){near=a;axis=key;}far=Math.min(far,b);}}if(axis&&near>=0&&near<=far&&near<=1&&(!first||near<first.at))first={at:near,axis};}
  if(first){x=p.x+dx*Math.max(0,first.at-.002);y=p.y+dy*Math.max(0,first.at-.002);angle=first.axis==='x'?Math.PI-angle:-angle;}
  if(x>limit||x<-limit){x=Math.max(-limit,Math.min(limit,x));angle=Math.PI-angle;}if(y>limit||y<-limit){y=Math.max(-limit,Math.min(limit,y));angle=-angle;}return {x,y,angle};
}

// End Taro T1 helpers.

// v7.9.55 จุดแดง Talent: ฮีโร่มีแต้ม TP พอซื้อโหนดที่เปิดอยู่และยังไม่เต็ม (กติกาเดียวกับหน้า Talent: Core ตามสาย 3 สาย, Build Path ใช้ talNodeOpen/talNodeCost)
function heroTalentSpendable(id){ try{ const cp=Save.cp(id)||{},tp=cp.tp||0; if(tp<=0)return false; const tal=cp.tal||{};
  const core=charTalents(id)||[]; if(core.length){ const root=core[0],par={},ch=[[],[],[]]; core.slice(1).forEach((n,i)=>ch[i%3].push(n)); ch.forEach(c=>c.forEach((n,i)=>par[n.id]=i===0?root.id:c[i-1].id));
    if(core.some(n=>{ const r=tal[n.id]||0,ok=n===root||n.free||(tal[par[n.id]]||0)>0,c=n.costs?n.costs[r]:talCost(r); return ok&&r<n.max&&c!=null&&tp>=c; }))return true; }
  for(const pt of (BASIC_PATHS[id]||[])){ const N=talentBranch(pt); if(N.some(n=>{ const r=tal[n.id]||0; return talNodeOpen(N,tal,n)&&r<n.max&&tp>=talNodeCost(n,r); }))return true; }
  return false; }catch(e){ return false; } }
// v7.9.53 ปุ่มเด้งตอนกด: จำกรอบของรูปที่วาดด้วย Graphics (Phaser ไม่มี getBounds ให้ Graphics) · ใช้หาชิ้นส่วนของปุ่มที่ถูกแตะ
(function(){ const G=typeof Phaser!=='undefined'&&Phaser.GameObjects&&Phaser.GameObjects.Graphics; if(!G||G.prototype._bbPatched)return; const P=G.prototype; P._bbPatched=true;
  const grow=(g,x,y,w,h)=>{ const b=g._bb||(g._bb={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9}); if(x<b.x0)b.x0=x; if(y<b.y0)b.y0=y; if(x+w>b.x1)b.x1=x+w; if(y+h>b.y1)b.y1=y+h; };
  for(const m of ['fillRoundedRect','strokeRoundedRect','fillRect','strokeRect']){ const f=P[m]; if(f)P[m]=function(x,y,w,h,...r){ grow(this,x,y,w,h); return f.call(this,x,y,w,h,...r); }; }
  for(const m of ['fillCircle','strokeCircle']){ const f=P[m]; if(f)P[m]=function(x,y,rad,...r){ grow(this,x-rad,y-rad,rad*2,rad*2); return f.call(this,x,y,rad,...r); }; }
  const c=P.clear; if(c)P.clear=function(...a){ this._bb=null; return c.apply(this,a); };
})();
