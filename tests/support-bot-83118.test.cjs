// v8.3.118 owner 6 Dec: the Support is a bot — roams within 250 px of the main hero hitting foes for 10 s with its own art, then casts its real Unique once and vanishes
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const cfg=s.match(/const SUPPORT_BOT=true,[^\n]*\n/)[0]+s.match(/const SUPPORT_CHAIN_SEC=[^\n]*\n/)[0]+s.match(/const SUPPORT_BOT_FX=\{[\s\S]*?\}\};\n/)[0];
assert(cfg.includes('SUPPORT_BOT_SEC=10, SUPPORT_BOT_LEASH=250')&&cfg.includes('SUPPORT_BOT_UQ_POW=.4'),'owner numbers');
const pre='const SUPPORT_FIGHT_POW=.4,SUPPORT_FIGHT_EVERY=.5,SUPPORT_DPS_TAU=8,SUPPORT_POWER=.4,SUPPORT_LV_STEP=.04;';
const K=vm.runInNewContext(pre+cfg+'const ASSET_FX={};class K{'+['dpsNote','mainDps','supportFightTick','supportBotTick','supportBotTarget','supportBotValid','supportBotFit','supportBotSwing','supportBotSwingTick','supportBotSpring','supportBotAnim','supportBotFx','supportBotHit','supportBotUnique','supportBotRelease','dist'].map(method).join('\n')+'};K',{Math,Infinity});
const FX=vm.runInNewContext(cfg+'SUPPORT_BOT_FX');
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame']){ const x=FX[h]; assert(x&&x.name&&x.uq&&x.hit&&['ring','beam','rain'].includes(x.style),h);
  for(const k of [x.shot,x.hit,x.uq,x.uqHit,x.uqBeam].filter(Boolean))assert(new RegExp('\\n  '+k+':\\{url:').test(s),h+' real art key '+k); }
const mk=(enemies)=>{ const k=new K(),hits=[],out={n:0},delayed=[];
  Object.assign(k,{elapsed:0,state:'play',player:{x:0,y:0},_dpsW:800,_dpsT:0,enemies:{children:{iterate:f=>enemies.forEach(f)}},camWorld:o=>o,vfxHitRing(){},
    damage:(t,a)=>{ hits.push([t,a,k._supHitAmt]); },add:{circle:()=>({setStrokeStyle(){return this;},setDepth(){return this;},destroy(){}}),graphics:()=>({setDepth(){return this;},lineStyle(){},lineBetween(){},destroy(){}})},
    tweens:{add:c=>{ c.onComplete?.(); }},time:{delayedCall:(ms,f)=>delayed.push(f)},cameras:{main:{}}});
  return {k,hits,out,delayed}; };
// roams toward a foe inside the leash, ignores one outside, first combo hit = 40% dps x 1.5 s x 25% (v8.3.207)
{ const near={x:200,y:0,hp:50,active:true},far={x:900,y:0,hp:50,active:true},{k,hits,out}=mk([far,near]);
  const sp={x:-70,y:0,active:true,type:'Text',scaleX:1,scaleY:1,displayHeight:70,setDepth(){},setFlipX(f){ this.f=f; }};
  k._supFight={sp,id:'mint',col:1,side:-1,kit:{n:12,dmg:28,r:200},base:1,bot:true,until:10,cd:0,out:()=>out.n++,alive:()=>true};
  for(let i=0;i<14;i++){ k.elapsed=i*.1; k.supportFightTick(.1); }
  assert(sp.x>0&&sp.f===true,'walked right toward the foe'); assert.equal(k._supFight.tg,near,'targets the foe inside 250 px');
  assert(hits.length>=1&&hits.every(h=>h[0]===near)&&hits[0][1]<=15+1e-9&&hits[0][1]>=15*Math.exp(-1.4/8)&&hits[0][2]===hits[0][1],'40% dps fixed hits');
  // at 10 s: casts Unique (no more walking), then vanishes
  const n=hits.length; k.elapsed=10; for(let i=0;i<6;i++)k.supportFightTick(.1); assert(k._supFight.casting,'casting'); }
// Unique release: ring hits foes within kit.r for max(kit base, 40% dps × 2 s), bosses ×0.8, then out()
{ const a={x:50,y:0,hp:99,active:true},b={x:80,y:0,hp:99,active:true,isBoss:true},c={x:900,y:0,hp:99,active:true},{k,hits,delayed}=mk([a,b,c]);
  const F={sp:{x:0,y:0,active:true},id:'mint',col:1,kit:{n:12,dmg:28,r:200}}; k.elapsed=0; k.supportBotRelease(F,0,0); delayed.splice(0).forEach(f=>f());
  assert.equal(hits.length,2,'only foes in the ring'); const per=Math.max(28*.4,100*.4*2); assert(Math.abs(hits.find(h=>h[0]===a)[1]-per)<1e-9); assert(Math.abs(hits.find(h=>h[0]===b)[1]-per*.8)<1e-9,'boss ×0.8'); }
{ const {k,out,delayed}=mk([]); const sp={x:0,y:0,active:true,type:'Text',displayHeight:70}; const F={sp,id:'yuzu',col:1,kit:{n:5,dmg:30,r:300},out:()=>out.n++,alive:()=>true}; k._supFight=F;
  k.supportBotUnique(F); while(delayed.length)delayed.shift()(); assert.equal(out.n,1,'vanishes after the Unique'); assert.equal(k._supFight,null); }
// wiring
assert(s.includes("if(F.bot)return this.supportBotTick(F,dt);"),'bot dispatch');
assert(s.includes("this._supFight={sp,id,col,side,kit,base,h0:sp._h0,bot:true,until:(this.elapsed||0)+SUPPORT_BOT_SEC,cd:.25,out:bye,alive}; return; }"),'assist starts the bot after landing');
assert(s.includes("['char_'+su+'_run','char_'+su+'_attack',...Object.values((typeof SUPPORT_BOT_FX!=='undefined'&&SUPPORT_BOT_FX[su])||{}).filter(v=>typeof v==='string')]"),'stage-lazy hero art for the support');
console.log('support-bot-83118 ok');
