// v8.3.182: Next Stage button, near-miss line on defeat, Golden Mochi, Unique crowd refund, "n more → Evolution" cards.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(n){const i=src.indexOf('\n  '+n+'(');assert(i>=0,n);const m=/\n  (?:[A-Za-z_]\w*\([^\n]*\)\s*\{|\/\*|\/\/)/.exec(src.slice(i+3));assert(m,n);return src.slice(i+1,i+3+m.index);}
const names=['uqCrowdHit','phRefund','tickGoldMochi','goldMochiPop','cardNextTier','summaryNextStage','deathNear'];
const STAGES=Array.from({length:15},()=>({waves:5})),Save={data:{}};
const ctx={STAGES,Save,isStageReady:i=>i<14,GOLD_TINT:0xffd76a,Math,Set,Object};vm.createContext(ctx);
vm.runInContext(/const GOLD_MOCHI_AFTER=[^\n]*/.exec(src)[0]+';globalThis.K={GOLD_MOCHI_AFTER,GOLD_MOCHI_MAX,UQ_CROWD_N,UQ_CROWD_SEC,UQ_CROWD_CD}',ctx);
assert.deepEqual({...ctx.K},{GOLD_MOCHI_AFTER:30,GOLD_MOCHI_MAX:3,UQ_CROWD_N:10,UQ_CROWD_SEC:3,UQ_CROWD_CD:.25});
const G=vm.runInContext('(class{'+names.map(method).join('\n')+'})',ctx);
// Unique crowd refund
{const s=new G();Object.assign(s,{character:'momo',player:{x:0,y:0},elapsed:10,uniqueCd:20,basicAttack:{},_mxSrc:'unique',mxSrcName(){return this._mxSrc;}});
 s._uqCrowd={t:10,cd:20,hit:new Set(),done:false};const foes=Array.from({length:14},()=>({active:true}));
 for(let i=0;i<30;i++)s.uqCrowdHit(foes[0]);assert.equal(s.uniqueCd,20,'one foe hit many times is one foe');
 foes.slice(1,9).forEach(e=>s.uqCrowdHit(e));assert.equal(s.uniqueCd,20);s.uqCrowdHit(foes[9]);assert.equal(s.uniqueCd,15,'10 foes = 25% back');
 foes.slice(10).forEach(e=>s.uqCrowdHit(e));assert.equal(s.uniqueCd,15,'once per cast');
 s._uqCrowd={t:10,cd:20,hit:new Set(),done:false};s.elapsed=13.5;foes.forEach(e=>s.uqCrowdHit(e));assert.equal(s.uniqueCd,15,'only within 3 s');
 s.elapsed=10;s._mxSrc='sprinkle';foes.forEach(e=>s.uqCrowdHit(e));assert.equal(s.uniqueCd,15,'basic attack does not count');
 s._uqHit=true;foes.forEach(e=>s.uqCrowdHit(e));assert.equal(s.uniqueCd,10,'tagged Unique seeds count');
 const c=new G();Object.assign(c,{character:'cocoa',player:{x:0,y:0},elapsed:1,uniqueCd:8,basicAttack:{path:'titan'},_cocoaMinGap:9,_cocoaUsedAt:1,mxSrcName:()=>'unique',_uqCrowd:{t:1,cd:8,hit:new Set(),done:false}});
 foes.forEach(e=>c.uqCrowdHit(e));assert.equal(c.uniqueCd,8,'Cocoa minimum gap kept, never longer');
 const r=new G();let proj=0;Object.assign(r,{character:'sesame',player:{x:0,y:0},elapsed:1,isSesRune:()=>true,_sesRune:{cooldowns:{ppp:12,bbb:7}},sesRuneCommitCooldown(){},sesRuneProjectCooldown(){proj++;},mxSrcName:()=>'sesame.rune.ppp',_uqCrowd:{t:1,cd:12,key:'ppp',hit:new Set(),done:false}});
 foes.forEach(e=>r.uqCrowdHit(e));assert.deepEqual(r._sesRune.cooldowns,{ppp:9,bbb:7},'only the rune that was cast');assert.equal(proj,1);}
// Golden Mochi
{const s=new G();let spawned=[],xp=0;Object.assign(s,{state:'play',mode:'wave',level:4,_goldMochiLv:4,_goldMochiN:0,xpNext:50,player:{xpMul:1.25,active:true},usesStoryBudget:()=>true,spawnEnemy(){const e={active:true,xp:3,baseScale:1,hp:20};spawned.push(e);return e;},showBanner(){},gainXp(n){xp+=n*this.player.xpMul;}});
 for(let i=0;i<29;i++)s.tickGoldMochi(1);assert.equal(spawned.length,0);s.tickGoldMochi(1.1);assert.equal(spawned.length,1);const e=spawned[0];assert(e._goldMochi&&e.xp===0&&e.hp===20);
 for(let i=0;i<60;i++)s.tickGoldMochi(1);assert.equal(spawned.length,1,'one alive at a time');s.goldMochiPop(e);assert.equal(xp,50,'exactly one level of EXP');s.goldMochiPop(e);assert.equal(xp,50,'pays once');
 s.level=5;s.tickGoldMochi(1);assert.equal(s._goldMochiT,0,'level-up resets the clock');
 for(let n=0;n<5;n++){for(let i=0;i<32;i++)s.tickGoldMochi(1);if(s._goldMochiE)s._goldMochiE.active=false;}assert.equal(spawned.length,3,'max 3 per stage');
 const b=new G();Object.assign(b,s,{_goldMochiN:0,_goldMochiE:null,_goldMochiT:0,mode:'boss'});for(let i=0;i<60;i++)b.tickGoldMochi(1);assert.equal(b._goldMochiN,0,'not during the boss');}
// Cards
{const s=new G(),card={type:'basic',key:'dmg',kind:'Basic Attack'};let open=true;Object.assign(s,{basicAttack:{mastery:6,mutation:null,evolved:false,lv:{}},cardOpen:()=>open,basicAttackInfo:()=>({mutations:[{id:'m'}],upgrades:[{id:'dmg',max:20}]})});
 assert.equal(s.cardNextTier(card),'');s.basicAttack.mastery=7;assert.equal(s.cardNextTier(card),'2 more → 🧬 Mutation');s.basicAttack.mastery=9;assert.equal(s.cardNextTier(card),'🧬 Mutation is next!');
 s.basicAttack.mutation='m';s.basicAttack.mastery=14;assert.equal(s.cardNextTier(card),'1 more → ✨ Evolution');assert.equal(s.cardNextTier({...card,key:'endless_hp',kind:'Power Up'}),'');assert.equal(s.cardNextTier({...card,special:true}),'');
 s.basicAttack.evolved=true;assert.equal(s.cardNextTier(card),'');s.basicAttack.evolved=false;open=false;assert.equal(s.cardNextTier(card),'','hidden until the card type is unlocked');}
// Next Stage
{const s=new G(),d=Save.data=ctx.Save.data={tutorialDone:true,unlockedStage:5,gearTut:-1};s.stageIndex=3;assert.equal(s.summaryNextStage(),4);
 for(const k of ['_quitSummary','recipeMode','bossRush','riftMode','_gateRun','_mouthRed']){s[k]=true;assert.equal(s.summaryNextStage(),null,k);s[k]=false;}
 s.stageIndex=5;assert.equal(s.summaryNextStage(),null,'locked');d.unlockedStage=14;s.stageIndex=13;assert.equal(s.summaryNextStage(),null,'not ready');s.stageIndex=14;assert.equal(s.summaryNextStage(),null,'last stage');
 s.stageIndex=0;d.gearTut=2;assert.equal(s.summaryNextStage(),null,'Lobby lessons first');d.gearTut=-1;assert.equal(s.summaryNextStage(),1);s.supportJourneyGoal=()=>'setup';assert.equal(s.summaryNextStage(),null);}
// Defeat line
{const s=new G();Object.assign(s,{stageIndex:0,mode:'boss',boss:{active:true,hp:11.2,maxhp:100},waveIndex:4});assert.equal(s.deathNear(),'So close! Boss had 12% HP left');s.boss.hp=80;assert.equal(s.deathNear(),'👑 Boss had 80% HP left');s.mode='bossWarning';assert.equal(s.deathNear(),'👑 You reached the boss!');s.mode='wave';s.waveIndex=3;assert.equal(s.deathNear(),'🌊 Reached Wave 4 of 5');s.recipeMode=true;assert.equal(s.deathNear(),'');}
assert(src.includes("this.startStoryStage(next);return;")&&src.includes("'next_stage')"));
console.log('v8.3.182 one-more-run: crowd refund, Golden Mochi, card countdown, Next Stage and defeat line passed');
