// v8.3.288 owner: real Duo moves, Support stays, Ricochet fire rate, Yuzu Minions x4, side Upgrade pages keep the nav bar and background
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),R=f=>fs.readFileSync(f,'utf8');
const cfg=R('src/00-config.js'),s=R('game.js'),pick=n=>cfg.match(new RegExp('^const '+n+'[\\s\\S]*?;$','m'))[0];
const method=n=>{const at=s.indexOf('\n  '+n+'(')+1,next=/\n  (?:[A-Za-z_]\w*\([^\n]*\)\s*\{|\/\*)/.exec(s.slice(at+1));assert(at>0&&next,n);return s.slice(at,at+1+next.index);};
const Game=function(){},head=pick('SUPPORT_ON')+pick('SUPPORT_DUO')+pick('SUPPORT_KIT')+cfg.match(/const SUPPORT_TRICK_AT[\s\S]*?\}\};/)[0];
const D=vm.runInNewContext('const TAU=Math.PI*2,ASSET_FX={},SUPPORT_BOT_FX={},Sfx={},SUPPORT_BOT_LEASH=250,Save={data:{settings:{vfx:0}},cp:()=>({lvl:1})};'+head+R('src/29-game-support-tricks.js')+'({SUPPORT_DUO,DUO_MOVES})',{Game,Math,Map,Infinity,Set});
assert.deepEqual({...D.SUPPORT_DUO},{castMs:1180,sec:4,boss:.5}); assert.equal(new Set(Object.values(D.DUO_MOVES).map(m=>m.name)).size,6);
for(const id of Object.keys(D.DUO_MOVES)){ const g=new Game(),hits=new Map(),q=[],foe=(x,y,o)=>Object.assign({x,y,hp:1e6,active:true},o),L=[foe(20,0),foe(-150,200),foe(100,-300),foe(60,60,{isBoss:true}),foe(2000,0)];
  Object.assign(g,{character:'momo',player:{x:0,y:0},cameras:{main:{worldView:{x:-200,y:-400,width:400,height:800}}},enemies:{children:{iterate:f=>L.forEach(f)}},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),mainDps:()=>500,camWorld:o=>o,time:{delayedCall:(ms,f)=>q.push(f)},damage(e){ hits.set(e,(hits.get(e)||[]).concat(this._supHitAmt)); }});
  g.supportDuoMove({id,col:1,kit:{dmg:30},duoDps:1000,alive:()=>true,sp:{x:50,y:0,active:true}}); while(q.length)q.shift()();
  assert.deepEqual(L.map(e=>hits.get(e)),[[4000],[4000],[4000],[2000],undefined],id+': every foe on screen once, boss half'); assert.equal(g._supHitAmt,null); }
// The Support keeps fighting after the Duo and leaves on time without a second Unique
{ const u=method('supportBotUnique'),t=method('supportBotTick'); assert(/this\.supportDuoMove\(F\);[\s\S]*F\.casting=false; \}\); return; \}/.test(u)); assert(t.indexOf('if(F.duo){ this._supFight=null; F.out(); return; }')>0&&t.indexOf('if(F.duo){')<t.indexOf('this.supportBotUnique(F)')); }
const talents=R('src/07-heroes-cards-talents.js'); assert(!/path==='ricochet'\)base\*=/.test(method('cdOf'))&&!/fire 25% faster, but seeds/.test(talents));
const Y=vm.runInNewContext(talents.match(/^const YZ_SEED_KIND=.*$/m)[0]+';YZ_SEED_KIND'); assert.deepEqual(Object.values(Y).map(k=>k.mul),[.48,.52,.48,.48]);
assert(/NAV_WRAP=\[[^\]]*'buildGate'/.test(s)&&method('buildGate').includes("this._seedPage?'screen_gear_power_789':'screen_zonemods'"));
console.log('Duo moves, Support stay, Ricochet, Minions and Upgrade side pages passed');
// Owner bug: the final boss arrives while Grandma's Pot cooks -> the round closes and the table opens; other side missions end at once
{ const mk=(mode,type,phase)=>{ const G=vm.runInNewContext('const STACK_ON=true,STACK_FROM=0;(class{'+method('stackTick')+'})',{Math}),g=new G(),log=[]; Object.assign(g,{mode,state:'play',_v83Run:true,_stack:{o:{type},S:{max:2,phase},T:50},stackRun:f=>f(),gpRoundEnd:(o,S,cut)=>log.push('table:'+cut),sigTick:()=>log.push('tick'),stackEnd:(e,w)=>log.push('end:'+w)}); g.stackTick(.1); return log.join(); };
  assert.equal(mk('bossWarning','grandmasPot','cook'),'table:true'); assert.equal(mk('bossWarning','grandmasPot','serve'),'tick'); assert.equal(mk('boss','grandmasPot','table'),'tick'); assert.equal(mk('bossWarning','wispLanterns'),'end:end');
  assert(method('tickStage').includes("else if(this.mode==='bossWarning'&&this._stack)this.stackTick?.(dt);")); assert(method('hmRedStart').includes('Math.round(e.hp*4))*HM_RED_HP')&&cfg.includes('const HM_RED_HP=20;')); }
