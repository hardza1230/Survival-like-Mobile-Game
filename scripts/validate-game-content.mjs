import fs from 'node:fs';
import { inflateSync } from 'node:zlib';

const source = fs.readFileSync(new URL('../game.js', import.meta.url), 'utf8');
if(!/const GAME_VERSION = '\d+\.\d+\.\d+';/.test(source))throw new Error('Missing semantic game version');

// v4.47 release gate: keep raster pickups plus the v4.46 roulette/mod contracts wired into shipped builds.
for(const contract of [
  "const AFFIX_CATEGORY = {",
  "id:'bossdmg', category:'offense'",
  "id:'laststand', category:'offense'",
  "id:'lifekill', category:'defense'",
  "id:'crisisguard', category:'defense'",
  "id:'xp', category:'utility'",
  "id:'dash', category:'utility'",
]){
  if(!source.includes(contract))throw new Error(`Missing Affix Roulette contract: ${contract}`);
}
const affixBlock=source.match(/const AFFIX_POOL = \[([\s\S]*?)\n\];\nconst AFFIX_CATEGORY/);
if(!affixBlock)throw new Error('Cannot find expanded AFFIX_POOL block');
const affixIds=[...affixBlock[1].matchAll(/id:'([^']+)'/g)].map(match=>match[1]);
if(affixIds.length!==42||new Set(affixIds).size!==42)throw new Error(`Expected 42 unique affixes, found ${affixIds.length}`);
for(const category of ['offense','defense','utility']){
  const count=(affixBlock[1].match(new RegExp(`category:'${category}'`,'g'))||[]).length;
  if(count<4)throw new Error(`Expected at least four ${category} affixes, found ${count}`);
}

const crcTable = Array.from({length:256},(_,n)=>{
  let c=n;
  for(let i=0;i<8;i++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);
  return c>>>0;
});
function crc32(buf){
  let c=0xffffffff;
  for(const byte of buf)c=crcTable[(c^byte)&255]^(c>>>8);
  return (c^0xffffffff)>>>0;
}
function assertDecodablePng(rel){
  const file=fs.readFileSync(new URL(`../${rel}`,import.meta.url));
  if(file.length<33||file.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw new Error(`Invalid PNG signature: ${rel}`);
  let pos=8,sawHeader=false,sawEnd=false;const idat=[];
  while(pos<file.length){
    if(pos+12>file.length)throw new Error(`Truncated PNG chunk header: ${rel}`);
    const len=file.readUInt32BE(pos),end=pos+12+len;
    if(end>file.length)throw new Error(`Truncated PNG chunk payload: ${rel}`);
    const type=file.subarray(pos+4,pos+8),data=file.subarray(pos+8,pos+8+len),stored=file.readUInt32BE(pos+8+len),actual=crc32(Buffer.concat([type,data]));
    if(stored!==actual)throw new Error(`PNG CRC mismatch in ${type.toString('ascii')} chunk: ${rel}`);
    const tag=type.toString('ascii');
    if(tag==='IHDR')sawHeader=true;
    else if(tag==='IDAT')idat.push(data);
    else if(tag==='IEND'){sawEnd=true;pos=end;break;}
    pos=end;
  }
  if(!sawHeader||!idat.length||!sawEnd||pos!==file.length)throw new Error(`Incomplete PNG structure: ${rel}`);
  try{inflateSync(Buffer.concat(idat));}catch(error){throw new Error(`PNG image stream cannot be decoded: ${rel} (${error.message})`);}
}
const runtimePngs=[...new Set([...source.matchAll(/["'](assets\/[A-Za-z0-9_./ -]+\.png)["']/g)].map(match=>match[1]))];
for(const rel of runtimePngs)assertDecodablePng(rel);

// v8.1.139: runtime rasters are WebP (packing standard) · webpInfo reads size + alpha for VP8/VP8L/VP8X
// W(buf): PNG or WebP → {w,h,ct} (ct 6 = has alpha, 2 = no alpha for WebP)
const W=b=>{ if(b.toString('ascii',1,4)==='PNG')return {w:b.readUInt32BE(16),h:b.readUInt32BE(20),ct:b.readUInt8(25)}; const i=webpInfo(b); return {w:i.w,h:i.h,ct:i.alpha?6:2}; };
const webpInfo=b=>{const t=b.toString('ascii',12,16);if(t==='VP8L'){const v=b.readUInt32LE(21);return {w:(v&0x3fff)+1,h:((v>>>14)&0x3fff)+1,alpha:!!((v>>>28)&1)};}if(t==='VP8X')return {w:1+b.readUIntLE(24,3),h:1+b.readUIntLE(27,3),alpha:!!(b[20]&0x10)};return {w:b.readUInt16LE(26)&0x3fff,h:b.readUInt16LE(28)&0x3fff,alpha:false};};
const pickupPngs=[
  'assets/items/heal_mochi_heart.webp',
  'assets/items/gear_gift.webp',
  'assets/items/gimmick_scent_crystal.webp',
  'assets/items/gimmick_clean_bubble.webp',
  'assets/items/gimmick_chili_overcore.webp',
  'assets/items/gimmick_frost_bell.webp',
  'assets/items/gimmick_memory_seed.webp',
  'assets/items/gimmick_ferment_drop.webp',
];
for(const rel of pickupPngs){
  const file=fs.readFileSync(new URL(`../${rel}`,import.meta.url));
  const {w:width,h:height,alpha:hasAlpha}=webpInfo(file);
  if(width!==256||height!==256||!hasAlpha)throw new Error(`Expected transparent pickup ${rel} at 256x256, found ${width}x${height}`);
  if(!source.includes(`'${rel}'`))throw new Error(`Raster pickup is not registered: ${rel}`);
}
const trainingFloor=fs.readFileSync(new URL('../assets/training_floor.webp',import.meta.url));
const {w:floorWidth,h:floorHeight}=webpInfo(trainingFloor);
if(floorWidth!==512||floorHeight!==512)throw new Error(`Expected Training Ground raster floor at 512x512, found ${floorWidth}x${floorHeight}`);
if(!source.includes("train_floor:'assets/training_floor.webp'"))throw new Error('Training Ground raster floor is not registered');
const imageRegistry=source.match(/const ASSET_IMAGES = \{([\s\S]*?)\n\};/);
if(!imageRegistry)throw new Error('Cannot find ASSET_IMAGES registry');
if(/\.svg["']/.test(imageRegistry[1]))throw new Error('Runtime SVG remains in ASSET_IMAGES');

function block(pattern, label) {
  const match = source.match(pattern);
  if (!match) throw new Error(`Cannot find ${label} block in game.js`);
  return match[1];
}

const skillBlock = block(/const SKILLDEFS = \{([\s\S]*?)\n\};\nconst SKILL_AWAKEN_LV/, 'SKILLDEFS');
const skills = [...skillBlock.matchAll(/^  ([A-Za-z][A-Za-z0-9]*):/gm)].map(match => match[1]);
if (skills.length !== 16) {
  throw new Error(`Expected exactly 16 attack skills, found ${skills.length}: ${skills.join(', ')}`);
}

const comboBlock = block(/const COMBOS = \[([\s\S]*?)\n\];/, 'COMBOS');
const comboSkills = [...comboBlock.matchAll(/a:'([^']+)'/g)].map(match => match[1]);
const signatureComboSkills = ['sprinkle','meteor','frost','thunder','mirror'];
const missingCombos = signatureComboSkills.filter(skill => !comboSkills.includes(skill));
const orphanCombos = comboSkills.filter(skill => !skills.includes(skill));
if (missingCombos.length || orphanCombos.length) {
  throw new Error(`Signature combo mismatch. Missing: ${missingCombos.join(', ') || '-'}; orphaned: ${orphanCombos.join(', ') || '-'}`);
}
for(const skill of signatureComboSkills){
  const count=comboSkills.filter(item=>item===skill).length;
  if(count!==3)throw new Error(`Expected three character-first recipes for ${skill}, found ${count}`);
}

if (!source.includes('rollUpgrades(this.usesBasicAttackBuild()?3:4)') || !source.includes("slice(0,3)")) {
  throw new Error('Readable-card choice counts changed unexpectedly');
}
for(const contract of ["const BASIC_ATTACKS = {","momo:{name:'Heart Seed Blaster'","cocoa:{name:'Bear Core Combo'","this.castCocoaRush(lvl,aw,dm,basic.evolved,basic)","berry:{name:'Jam Cannon'","rollUpgrades(n,opts){ return this.rollBasicAttackUpgrades(n,opts); }","b.mastery>=10&&!b.mutation","b.mastery>=evoAt&&!b.evolved"]){
  if(!source.includes(contract))throw new Error(`Missing character-first Basic Attack contract: ${contract}`);
}
const levelUpIcons=['momo_power','momo_rate','momo_size','momo_volley','cocoa_power','cocoa_rate','cocoa_size','cocoa_combo','berry_power','berry_rate','berry_size','berry_cluster','sweet_recovery','mochi_vitality','flavor_regeneration','sugar_on_kill'];
for(const icon of levelUpIcons){
  const file=fs.readFileSync(new URL(`../assets/icons/levelup/${icon}.webp`,import.meta.url));
  const width=W(file).w,height=W(file).h,colorType=W(file).ct,hasAlpha=[4,6].includes(colorType)||(colorType===3&&file.includes(Buffer.from('tRNS')));
  if(width!==128||height!==128||!hasAlpha)throw new Error(`Expected transparent level-up icon ${icon}.png at 128x128, found ${width}x${height}`);
  if(!source.includes(`assets/icons/levelup/${icon}.webp`))throw new Error(`Level-up icon ${icon} is not registered`);
}
for(const contract of ["iconKey:'ic_momo_power'","iconKey:'ic_cocoa_combo'","iconKey:'ic_berry_cluster'","iconKey:'ic_sweet_recovery'","heart:'ic_mochi_vitality'","regen:'ic_flavor_regen'","sugarOnKill:'ic_sugar_on_kill'"]){
  if(!source.includes(contract))throw new Error(`Missing readable level-up icon mapping: ${contract}`);
}
if(source.includes("(!big&&Math.random()<0.015)"))throw new Error('Normal monsters must not drop healing hearts');
if(!source.includes("isElite&&Math.random()<0.18"))throw new Error('Elite healing-heart reward contract is missing');

if (!source.includes('Math.floor(gait*16)%12') || !source.includes('actorGaitStep(dt,moving)')) {
  throw new Error('Fighter run cycles must retain all 12 frames with continuous speed-driven gait (16 FPS at base speed)');
}

for (const fighter of ['momo', 'mint', 'cocoa', 'berry']) {
  const actionName = fighter === 'momo' ? 'char_momo_fighter_sheet.webp'
    : fighter === 'mint' ? 'char_mint_frostleaf_sheet.webp'
    : fighter === 'berry' ? 'char_berry_core_sheet.webp'
    : `char_${fighter}_awakened_sheet.webp`;
  const action = fs.readFileSync(new URL(`../assets/${actionName}`, import.meta.url));
  const actionWidth = W(action).w;
  const actionHeight = W(action).h;
  const actionColorType = W(action).ct;
  const actionHasAlpha = [4, 6].includes(actionColorType) || (actionColorType === 3 && action.includes(Buffer.from('tRNS')));
  if (actionWidth !== 1024 || actionHeight !== 128 || !actionHasAlpha) {
    throw new Error(`Expected transparent ${fighter} 8x1 action sheet at 1024x128, found ${actionWidth}x${actionHeight} color type ${actionColorType}`);
  }
  const runName = fighter === 'momo' ? 'characters/momo_v2/momo_run_12f.webp'
    : fighter === 'mint' ? 'char_mint_frostleaf_run_sheet.webp'
    : fighter === 'berry' ? 'char_berry_core_run_sheet.webp'
    : `char_${fighter}_run_sheet.webp`;
  const run = fs.readFileSync(new URL(`../assets/${runName}`, import.meta.url));
  const width = W(run).w;
  const height = W(run).h;
  const runColorType = W(run).ct;
  const runHasAlpha = [4, 6].includes(runColorType) || (runColorType === 3 && run.includes(Buffer.from('tRNS')));
  if (width !== 512 || height !== 384 || !runHasAlpha) {
    throw new Error(`Expected transparent ${fighter} 4x3 run atlas at 512x384, found ${width}x${height} color type ${runColorType}`);
  }
  const escapedActionName = actionName.replaceAll('.', '\\.')
  const escapedRunName = runName.replaceAll('.', '\\.')
  if (!new RegExp(`char_${fighter}:\\s+\\{ url:'assets/${escapedActionName}',\\s+frame:128 \\}`).test(source)) throw new Error(`${fighter} action sheet is not registered`);
  if (!new RegExp(`char_${fighter}_run:\\s*\\{ url:'assets/${escapedRunName}',\\s+frame:128 \\}`).test(source)) throw new Error(`${fighter} run atlas is not registered`);
}

for (const pose of ['idle','attack','dash','hurt']) {
  const rel=`characters/momo_v2/momo_${pose}_8f.webp`;
  const png=fs.readFileSync(new URL(`../assets/${rel}`,import.meta.url));
  const width=W(png).w,height=W(png).h,type=W(png).ct;
  if(width!==512||height!==256||![4,6].includes(type))throw new Error(`Momo ${pose} sheet needs 8 transparent 128px frames`);
  if(!source.includes(`char_momo_${pose}:{ url:'assets/${rel}', frame:128 }`))throw new Error(`Momo ${pose} sheet is not registered`);
}

for (const boss of ['boss3', 'boss4']) {
  const sheet = fs.readFileSync(new URL(`../assets/${boss}_sheet.webp`, import.meta.url));
  const width = W(sheet).w, height = W(sheet).h, colorType = W(sheet).ct;
  const hasAlpha = [4, 6].includes(colorType) || (colorType === 3 && sheet.includes(Buffer.from('tRNS')));
  if (width !== 1024 || height !== 512 || !hasAlpha) {
    throw new Error(`Expected transparent ${boss} 4x2 action sheet at 1024x512, found ${width}x${height} color type ${colorType}`);
  }
  if (!new RegExp(`${boss}:\\s+\\{ url:'assets/${boss}_sheet\\.webp', frame:256 \\}`).test(source)) throw new Error(`${boss} action sheet is not registered`);
}

const stage5Sheets = {
  boss5_sovereign:'boss5_sovereign_sheet.webp',
  mb5_banquet_executioner:'mb5_banquet_executioner_sheet.webp',
  e_void_crumb:'e_void_crumb_sheet.webp',
  e_crown_ripper:'e_crown_ripper_sheet.webp',
  e_banquet_eye:'e_banquet_eye_sheet.webp',
  e_maw_truffle:'e_maw_truffle_sheet.webp',
  e_royal_oven_sentinel:'e_royal_oven_sentinel_sheet.webp',
};
for (const [key,file] of Object.entries(stage5Sheets)) {
  const sheet=fs.readFileSync(new URL(`../assets/${file}`,import.meta.url));
  const width=W(sheet).w,height=W(sheet).h,colorType=W(sheet).ct;
  const hasAlpha=[4,6].includes(colorType)||(colorType===3&&sheet.includes(Buffer.from('tRNS')));
  if(width!==1024||height!==512||!hasAlpha)throw new Error(`Expected transparent Stage 5 sheet ${file} at 1024x512, found ${width}x${height}`);
  if(!source.includes(`${key}:{ url:'assets/${file}', frame:256`))throw new Error(`Stage 5 sheet ${key} is not registered`);
}

const chapter2Sheets={ch2_enemy_atlas:'ch2_enemy_atlas.webp',ch2_mycelium_enemy_atlas:'ch2_mycelium_enemy_atlas.webp',ch2_prop_atlas:'ch2_prop_atlas.webp',mb6_sporewarden:'mb6_sporewarden_sheet.webp',boss6_rootmother:'boss6_rootmother_sheet.webp'};
for(const [key,file] of Object.entries(chapter2Sheets)){
  const sheet=fs.readFileSync(new URL(`../assets/${file}`,import.meta.url));
  const width=W(sheet).w,height=W(sheet).h,colorType=W(sheet).ct,hasAlpha=[4,6].includes(colorType)||(colorType===3&&sheet.includes(Buffer.from('tRNS')));
  if(width!==1024||height!==512||!hasAlpha)throw new Error(`Expected transparent Chapter 2 atlas ${file} at 1024x512, found ${width}x${height}`);
  if(!source.includes(`${key}:{ url:'assets/${file}', frame:256`))throw new Error(`Chapter 2 atlas ${key} is not registered`);
}
const behemoth=fs.readFileSync(new URL('../assets/boss7_mycelium_behemoth_sheet.webp',import.meta.url));
const behW=W(behemoth).w,behH=W(behemoth).h,behType=W(behemoth).ct,behAlpha=[4,6].includes(behType)||(behType===3&&behemoth.includes(Buffer.from('tRNS')));
if(behW!==1024||behH!==512||!behAlpha)throw new Error(`Expected transparent Mycelium Behemoth 4x2 sheet at 1024x512, found ${behW}x${behH}`);
for(const contract of ["boss7_mycelium_behemoth:{ url:'assets/boss7_mycelium_behemoth_sheet.webp', frame:256","b.myceliumBehemoth=this.stageIndex===6","myceliumBehemothAttack(b)","behemothMetamorph(b,2)","behemothMetamorph(b,3)","Root Reaper","Mycelial Lattice","HEARTSTORM","this.stageIndex===4||this.stageIndex===6"]){
  if(!source.includes(contract))throw new Error(`Missing Mycelium Behemoth contract: ${contract}`);
}
const juggernaut=fs.readFileSync(new URL('../assets/mb7_fungal_juggernaut_sheet.webp',import.meta.url));
const jugW=W(juggernaut).w,jugH=W(juggernaut).h,jugType=W(juggernaut).ct,jugAlpha=[4,6].includes(jugType)||(jugType===3&&juggernaut.includes(Buffer.from('tRNS')));
if(jugW!==1024||jugH!==256||!jugAlpha)throw new Error(`Expected transparent Fungal Juggernaut 4x1 sheet at 1024x256, found ${jugW}x${jugH}`);
for(const contract of ["mb7_fungal_juggernaut:{ url:'assets/mb7_fungal_juggernaut_sheet.webp', frame:256","b.juggernaut=this.stageIndex===6","fungalJuggernautAttack(b)","if(b.isMini&&this.stageIndex===6)","Triple Stampede","Living Wall","Colony Call","b.dmg=Math.round(st.bossDmg*1.1"]){
  if(!source.includes(contract))throw new Error(`Missing Fungal Juggernaut contract: ${contract}`);
}
for(const contract of ["chapter2_cover:'assets/ui/chapter2_cover.webp'","bg6:'assets/bg6.webp'","bg7:'assets/bg7.webp'","stages:[5,9]","ready:false","isStageReady(stageIndex)","stageCurveValue(stageIndex","objectivePool=Array.isArray(st.objectives)","cleanAir:{emoji:'🫧'","spawnCleanAirZone()","tickCleanAir(dt)","ch2_mycelium_enemy_atlas","mycoRole==='bulwark'","mycoRole==='moldSac'","this.buildChapterDepth(i)","this.chapter2Pose(b","this.chapter2DeathGhost(e)","rootmotherAttack(b)"]){
  if(!source.includes(contract))throw new Error(`Missing Chapter 2 / 2.5D contract: ${contract}`);
}
if(source.includes("e.setTintFill(crit?0xffe08a:0xffffff)"))throw new Error('Per-hit white fill obscures enemy artwork');
if(!source.includes("this.vfxHitRing(x,y,crit?0xffd166:0xff9ec4,crit)"))throw new Error('Readable hit feedback contract is missing');
for(const contract of ["survive:{emoji:'⏳'","hunt:{emoji:'🎯'","capture:{emoji:'🕳️'","this.waveNodes=this.physics.add.group","this.setupWaveObjective(w,p)","this.tickWaveObjective(dt)","this.completeWaveObjective()"]){
  if(!source.includes(contract))throw new Error(`Missing wave mission contract: ${contract}`);
}
if(source.includes("if(this.stageIndex>4)return"))throw new Error('Chapter 2 objectives must not be disabled by a hard-coded stage boundary');
for(const contract of ["chapterStage:2, ready:true","c2Mycelium:{ hp:1.145, dmg:1.19, speed:1.08, maxLive:104 }","const liveCap=si===6?BALANCE.c2Mycelium.maxLive:si===7?BALANCE.c2Nectar.maxLive:si===8?BALANCE.c2Seasons.maxLive:si===9?BALANCE.c2Root.maxLive:115","if(this.stageIndex===6)e.spd*=BALANCE.c2Mycelium.speed"]){
  if(!source.includes(contract))throw new Error(`Missing C2-2 QA/unlock contract: ${contract}`);
}
if(source.includes("chapterStage:5, ready:false"))throw new Error('Root Throne must be unlocked after C2-5 QA');
const c21Hp=3.72,c22Hp=3.72*1.18*1.145,c21Dmg=1.42,c22Dmg=1.42*1.09*1.19;
const hpRatio=c22Hp/c21Hp,dmgRatio=c22Dmg/c21Dmg;
if(hpRatio<1.34||hpRatio>1.37)throw new Error(`C2-2 HP ratio drifted outside QA target: ${hpRatio.toFixed(3)}`);
if(dmgRatio<1.28||dmgRatio>1.32)throw new Error(`C2-2 damage ratio drifted outside QA target: ${dmgRatio.toFixed(3)}`);
for(const contract of ["b.hp<=b.maxhp*.68","b.hp<=b.maxhp*.34","beginBossPhaseTransition(b,1.85","beginBossPhaseTransition(b,2.15","Triple Stampede","HEARTSTORM"]){
  if(!source.includes(contract))throw new Error(`Missing C2-2 boss QA contract: ${contract}`);
}
if(!fs.existsSync(new URL('../assets/bg7.webp',import.meta.url)))throw new Error('Mycelium Marsh background is missing');

for(const contract of [
  "chapterStage:3, ready:true",
  "c2Nectar:{ hp:1.12, dmg:1.08, speed:1.06, maxLive:96 }",
  "defendNectar:{emoji:'🌺'",
  "spawnNectarGarden()",
  "tickNectarGarden(dt)",
  "nectarRole==='waxGuard'",
  "nectarRole==='choirMoth'",
  "royalStingerAttack(b)",
  "hornetQueenAttack(b)",
  "b.hp<=b.maxhp*.70",
  "b.hp<=b.maxhp*.35",
  "QUEEN'S DECREE",
]) {
  if(!source.includes(contract))throw new Error(`Missing C2-3 Nectar Hive contract: ${contract}`);
}
const nectarPngs=[
  ['ch2_nectar_enemy_atlas.webp',1024,512],
  ['mb8_royal_stinger_sheet.webp',1024,256],
  ['boss8_hornet_queen_sheet.webp',1024,512],
];
for(const [name,wantW,wantH] of nectarPngs){
  const file=fs.readFileSync(new URL(`../assets/${name}`,import.meta.url));
  const width=W(file).w,height=W(file).h,colorType=W(file).ct,hasAlpha=[4,6].includes(colorType)||(colorType===3&&file.includes(Buffer.from('tRNS')));
  if(width!==wantW||height!==wantH||!hasAlpha)throw new Error(`Expected transparent ${name} at ${wantW}x${wantH}, found ${width}x${height}`);
}
if(!fs.existsSync(new URL('../assets/bg8.webp',import.meta.url)))throw new Error('Nectar Hive background is missing');

for(const contract of [
  "chapterStage:4, ready:true",
  "c2Seasons:{ hp:1.14, dmg:1.10, speed:1.07, maxLive:92 }",
  "seasonCycle:{emoji:'🌦️'",
  "tickSeasonArena(dt)",
  "spawnSeasonSanctuaries()",
  "seasonRole==='equinoxGuard'",
  "seasonRole==='seasonWisp'",
  "seasonKeeperAttack(b)",
  "chronobloomAttack(b)",
  "b.hp<=b.maxhp*.72",
  "b.hp<=b.maxhp*.38",
  "TIME BREAK",
]) {
  if(!source.includes(contract))throw new Error(`Missing C2-4 Four-Season contract: ${contract}`);
}
const seasonPngs=[
  ['ch2_seasons_enemy_atlas.webp',1024,512],
  ['mb9_season_keeper_sheet.webp',1024,256],
  ['boss9_chronobloom_orchid_sheet.webp',1024,512],
];
for(const [name,wantW,wantH] of seasonPngs){
  const file=fs.readFileSync(new URL(`../assets/${name}`,import.meta.url));
  const width=W(file).w,height=W(file).h,colorType=W(file).ct,hasAlpha=[4,6].includes(colorType)||(colorType===3&&file.includes(Buffer.from('tRNS')));
  if(width!==wantW||height!==wantH||!hasAlpha)throw new Error(`Expected transparent ${name} at ${wantW}x${wantH}, found ${width}x${height}`);
}
if(!fs.existsSync(new URL('../assets/bg9.webp',import.meta.url)))throw new Error('Four-Season Conservatory background is missing');

for(const contract of [
  "chapterStage:5, ready:true",
  "c2Root:{ hp:1.16, dmg:1.12, speed:1.08, maxLive:88 }",
  "breakRoots:{emoji:'🐛'",
  "crownRootEventTick(dt)",
  "tickRootThrone(dt)",
  "rootRole==='barkGuard'",
  "rootRole==='rootChoir'",
  "rootKnightAttack(b)",
  "trueRootmotherAttack(b)",
  "b.hp<=b.maxhp*.75",
  "b.hp<=b.maxhp*.42",
  "b.hp<=b.maxhp*.18",
  "MEMORY ECLIPSE",
  "Memories Choose Their Own Shape",
]) {
  if(!source.includes(contract))throw new Error(`Missing C2-5 Root Throne contract: ${contract}`);
}
const rootPngs=[
  ['ch2_root_enemy_atlas.webp',1024,512],
  ['mb10_ancient_root_knight_sheet.webp',1024,1024],
  ['boss10_true_rootmother_sheet.webp',1024,512],
];
for(const [name,wantW,wantH] of rootPngs){
  const file=fs.readFileSync(new URL(`../assets/${name}`,import.meta.url));
  const width=W(file).w,height=W(file).h,colorType=W(file).ct,hasAlpha=[4,6].includes(colorType)||(colorType===3&&file.includes(Buffer.from('tRNS')));
  if(width!==wantW||height!==wantH||!hasAlpha)throw new Error(`Expected transparent ${name} at ${wantW}x${wantH}, found ${width}x${height}`);
}
if(!fs.existsSync(new URL('../assets/bg10.webp',import.meta.url)))throw new Error('Root Throne background is missing');

for (const fighter of ['momo', 'mint', 'cocoa', 'taro', 'sesame', 'berry', 'yuzu']) {
  const cardName = fighter === 'mint' ? 'card_mint_frostleaf.webp' : `card_${fighter}.webp`;
  const card = fs.readFileSync(new URL(`../assets/character_cards/${cardName}`, import.meta.url));
  const width = W(card).w;
  const height = W(card).h;
  const colorType = W(card).ct;
  const hasAlpha = [4, 6].includes(colorType) || (colorType === 3 && card.includes(Buffer.from('tRNS')));
  if (width !== 768 || height !== 1024 || !hasAlpha) {
    throw new Error(`Expected transparent ${fighter} Character Card at 768x1024, found ${width}x${height} color type ${colorType}`);
  }
  if (!source.includes(`card_${fighter}:'assets/character_cards/${cardName}'`)) {
    throw new Error(`Character Card ${fighter} is not registered in ASSET_IMAGES`);
  }
}

console.log(`validated ${skills.length} attack skills, ${comboSkills.length} awaken combos, Stage 3–10 boss sheets, Chapter 2 atlases, objectives, and character atlases`);


if (!source.includes("const UNIQUE_MAX_LV=4") || !source.includes("uniqueAt={2:3,3:7,4:11}")) {
  throw new Error('Unique skill run progression contract is missing');
}
for(const contract of ["berry:{name:'Berry Core'","unique:'jamOverdrive'","weapon:'jamCannon'","this.castJamOverdrive(dm,ul)","char_berry: { url:'assets/char_berry_core_sheet.webp'","char_berry_run:{ url:'assets/char_berry_core_run_sheet.webp'"]){
  if(!source.includes(contract))throw new Error(`Missing Berry Core character contract: ${contract}`);
}
if (!source.includes('updatePickupReadability()') || !source.includes('this.player.pickup=105')) {
  throw new Error('Readable pickup cues and attraction contract is missing');
}
if (!source.includes('castPathRecall(dm,ul)') || !source.includes('castOathWard(dm,ul)')) {
  throw new Error('Premium Taro/Sesame unique reworks are missing');
}
for (const contract of ['chiliBossAttack(b)','frostBossAttack(b)']) {
  if (!source.includes(contract)) throw new Error(`Missing Stage 3/4 or endgame contract: ${contract}`);
}
for(const contract of ["this.stageIndex===4?'boss5_sovereign'","?'e_crown_ripper':type==='shooter'?'e_banquet_eye'","this.stage5Pose(b,pose","this.stage5DeathGhost(e)"]){
  if(!source.includes(contract))throw new Error(`Missing Stage 5 replacement contract: ${contract}`);
}

// R10: Recipe Maps endgame contracts + กฎเหล็ก (ยิ่งยาก รางวัลยิ่งดี)
for(const c of ['const RECIPE_BAG_MAX=30, RECIPE_TIER_MAX=16','function recipeMul(','const ATLAS_NODES=[','const UNIQUE_GEAR={','startRecipeRun(st)','tickRecipeHunger(dt)','finishRecipeBoss()','triggerRecipeEvent()','startPinnacle()','this.riftMul().hp*RECIPE_BOSS_HP*']){
  if(!source.includes(c))throw new Error(`Missing Recipe Maps contract: ${c}`);
}
const recipeMods=block(/const RIFT_MODS=\[([\s\S]*?)\n\];/,'RIFT_MODS')+block(/const RECIPE_MECH_MODS=\[([\s\S]*?)\n\];/,'RECIPE_MECH_MODS');
for(const m of recipeMods.matchAll(/id:'([^']+)'[^\n]*?hp:([\d.]+),dmg:([\d.]+),reward:([\d.]+)/g)){
  const [,id,hp,dmg,rw]=m; if(+rw<=1)throw new Error(`Recipe mod ${id} breaks the iron rule (reward ${rw} vs hp ${hp}/dmg ${dmg})`);
}
const tierFn=source.match(/function riftTierMul\(t\)\{[^\n]*hp:1\+([\d.]+)\*\(t-1\),dmg:1\+([\d.]+)\*\(t-1\),reward:1\+([\d.]+)\*\(t-1\)/);
if(!tierFn||!(+tierFn[3]>0))throw new Error('riftTierMul must raise reward with tier');
const atlasIds=[...block(/const ATLAS_NODES=\[([\s\S]*?)\n\];/,'ATLAS_NODES').matchAll(/id:'([^']+)'/g)].map(m=>m[1]);
if(atlasIds.length!==7||new Set(atlasIds).size!==7)throw new Error(`Expected 7 unique Atlas nodes, found ${atlasIds.length}`);
const uqCount=(block(/const UNIQUE_GEAR=\{([\s\S]*?)\n\};/,'UNIQUE_GEAR').match(/unique:true/g)||[]).length;
if(uqCount!==12)throw new Error(`Expected 12 Unique gear items, found ${uqCount}`);
console.log('validated Recipe Maps: 16 tiers, iron-rule mods, 7 Atlas nodes, 12 Uniques');
// v6.30 Mochi Delve: แผนที่ deterministic · ทุกชั้นต่อถึงกันได้ · ชั้นบอสมี node เดียว · ยิ่งลึกรางวัลยิ่งดี
{
  const pick=(re,n)=>{const m=source.match(re); if(!m)throw new Error('Delve contract missing '+n); return m[0];};
  const code=[pick(/function mulberry32[^\n]*(\n[^\n]*?\})?/,'mulberry32'),pick(/const AMAP_ADJ=[^\n]*/,'AMAP_ADJ'),pick(/const AMAP_FLAVORS=\[[\s\S]*?\];/,'AMAP_FLAVORS'),
    pick(/\/\/ v6\.30 Mochi Delve[\s\S]*?function delveMul[^\n]*/,'delve block')].join('\n');
  const api=new Function('Save','RECIPE_TIER_MAX','RECIPE_MODS',code+'\nreturn {delveRow,delveLinks,amapNode,amapAdj,delveMul,DELVE_SEG};')({data:{atlasMapVer:3,delve:{clears:{},best:0}}},16,[{id:'a'},{id:'b'},{id:'c'},{id:'d'},{id:'e'},{id:'m',mech:true}]);
  const sig=()=>{ const out=[]; for(let d=0;d<=60;d++){ out.push(api.delveRow(d).map(n=>n.id).join('|')); out.push(api.delveLinks(d).E.join(';')); } return out.join('#'); };
  if(sig()!==sig())throw new Error('Delve generator must be deterministic');
  const seen=new Set(['0,0']),q=['0,0'];
  while(q.length){ const id=q.shift(); for(const j of api.amapAdj(id)){ const n=api.amapNode(j); if(n&&n.d<=200&&!seen.has(j)){seen.add(j);q.push(j);} } }
  for(let d=1;d<=200;d++){ const row=api.delveRow(d); if(!row.every(n=>seen.has(n.id)))throw new Error('Delve depth '+d+' has unreachable caves');
    if(d%api.DELVE_SEG===0&&(row.length!==1||api.amapNode(row[0].id).type!=='boss'))throw new Error('Delve boss floor '+d+' must have one boss node'); }
  for(let d=1;d<=100;d++){ const a=api.delveMul(d-1),b=api.delveMul(d); if(!(b.reward>a.reward&&b.hp>a.hp))throw new Error('delveMul must grow with depth'); }
  const avg=(d0,d1)=>{ let n=0,c=0; for(let d=d0;d<=d1;d++)for(const r of api.delveRow(d)){ const x=api.amapNode(r.id); if(new Set(x.mods).size!==x.mods.length)throw new Error('Delve cave '+r.id+' has duplicate mods'); if(d<10&&x.mods.includes('m'))throw new Error('Mechanic mod above depth 10'); n+=x.mods.length; c++; } return n/c; };
  const a1=avg(1,9),a2=avg(11,29),a3=avg(31,60); if(!(a1<=a2&&a2<=a3))throw new Error(`Delve mods must grow with depth (${a1},${a2},${a3})`);
  console.log('validated Mochi Delve: deterministic, reachable to depth 200, boss floors');
}
