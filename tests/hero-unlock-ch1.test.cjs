// v8.0.66 เจ้าของ: ฮีโร่ทุกตัวปลดใน Chapter 1 ด่านละคน (Mint C1-2 · Cocoa C1-3 · Taro C1-4 · Yuzu C1-5)
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const src=fs.readFileSync('game.js','utf8');
const grab=(a,b)=>{const i=src.indexOf(a);assert(i>=0,a);const j=src.indexOf(b,i);assert(j>i,b);return src.slice(i,j);};
const ctx={};vm.createContext(ctx);
vm.runInContext(grab('const CORE_UNLOCK_STAGE=','const SIGNATURE_WEAPONS')+';this.C=CORE_UNLOCK_STAGE;this.H=HERO_INTROS;',ctx);
vm.runInContext(grab('const FEATURE_OPEN=','\n')+';this.F=FEATURE_OPEN;',ctx);
assert.deepStrictEqual({...ctx.C},{mint:0,cocoa:1,taro:2,yuzu:3,sesame:4});
assert.equal(ctx.F.char,0,'v8.3.39 owner: Heroes tab open from the start (all heroes selectable)');
assert(src.includes('const HEROES_ALL_OPEN=true;'),'all heroes open');
assert(src.includes("if(typeof HEROES_ALL_OPEN!=='undefined'&&HEROES_ALL_OPEN){ for(const id of Object.keys(CORE_UNLOCK_STAGE))if(!this.data.chars.includes(id)){ this.data.chars.push(id); changed=true; } return changed; }"),'every save gets every hero');
{ const t=vm.runInNewContext(grab('const HERO_TAGS=','function heroTagLine')+';HERO_TAGS',{}); for(const h of ['momo','mint','cocoa','taro','yuzu','sesame'])assert(t[h]&&t[h].tags.length>=2&&t[h].diff>=1&&t[h].diff<=3,h+' tags + difficulty'); assert.equal(t.sesame.diff,3); assert.equal(t.momo.diff,1); }
for(const h of ctx.H){assert.equal(h.idx,ctx.C[h.id]+1,h.id+' intro plays on its first playable stage');assert(!/Hornet|Fermented Canopy|harvest fields|Chili Engine Room ahead is burning/.test(h.text),h.id+' intro text still points at the old stage');}
const want={s06:'cs_s02_far_drains',s07:'cs_s03_far_furnace',s08:'cs_s04_far_prison',s09:'cs_s05_far_oven'};
for(const [k,bg] of Object.entries(want)){assert(src.includes(k+":mcHero('"+bg+"'"),k+' uses the Chapter 1 background');assert(src.includes("  "+bg+":'assets/"),bg+' is a registered image');}
assert(src.includes("(idx===1?{idx:1,id:'mint',flag:'mintIntro'}:null)"));
const canon=fs.readFileSync('docs/STORY_CANON.md','utf8');
assert(canon.includes('Seedbearer')&&!canon.includes('| Mint | C1-2 |'),'v8.3.42 canon: heroes are Seedbearers, no per-stage hero unlock table');assert(src.includes('const HERO_RESCUE_SCENES_ON=false;')&&src.includes("if(typeof HERO_RESCUE_SCENES_ON==='undefined'||HERO_RESCUE_SCENES_ON){"),'v8.3.42 hero rescue scenes off');
console.log('hero-unlock-ch1 ok');

// Sesame prototype unlock: both first clear and existing-save repair use the real helper.
vm.runInContext('this.U={data:{},'+grab('  unlockCoreCharacters(', '\n  // ---- Cloud sync')+'};',ctx);
const u=ctx.U;
u.data={chars:['momo'],stageMastery:{3:true},sugar:123,charProg:{sesame:{tal:{pt_prism_1:2}}}};
u.unlockCoreCharacters();assert(!u.data.chars.includes('sesame'),'C1-4 does not unlock Sesame');
u.data.stageMastery[4]=true;assert(u.unlockCoreCharacters());assert(u.data.chars.includes('sesame'));assert(u.data.charUnlockNew.sesame);
assert.equal(u.data.chars.filter(x=>x==='sesame').length,1);assert(!u.unlockCoreCharacters(),'repeat clear is idempotent');
assert.equal(u.data.sugar,123);assert.equal(u.data.charProg.sesame.tal.pt_prism_1,2,'old talent investments remain');
u.data={chars:['momo'],stageMastery:{4:true},sugar:0};assert(u.unlockCoreCharacters(false));assert(u.data.chars.includes('sesame'));assert(!u.data.charUnlockNew,'existing saves unlock without replay/purchase');
assert(src.includes('if(this.unlockCoreCharacters(false))gearMigrated=true'));
assert(src.includes('Save.unlockCoreCharacters();Save.save();'));
assert(src.includes("const FIGHTER_PLAYTEST_ALL=false"),'other heroes retain progression gates');
console.log('Sesame unlock: C1-5 clear, old-save repair, no purchase, repeat safety and preserved talent points passed');

u.data={chars:['momo'],unlockedStage:4};u.unlockCoreCharacters(false);assert(!u.data.chars.includes('sesame'));
u.data={chars:['momo'],unlockedStage:5};assert(u.unlockCoreCharacters(false));assert(u.data.chars.includes('sesame'),'legacy Chapter2 progress repairs missing mastery');assert.deepEqual(Array.from(u.data.chars).sort(),['cocoa','mint','momo','sesame','taro','yuzu'],'v8.2.15 owner: a stage passed (unlockedStage beyond it, e.g. via the story gate key) unlocks its hero even without a mastery record');
u.data={chars:['momo'],unlockedStage:3};u.unlockCoreCharacters(false);assert.deepEqual(Array.from(u.data.chars).sort(),['cocoa','mint','momo','taro'],'C1-4 open but not passed: no Yuzu yet');
