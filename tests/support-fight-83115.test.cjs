// v8.3.115 owner 6 Dec: the Support stays and fights for the whole 8 s buff at 40% of the main hero's real damage per second
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const CFG='const SUPPORT_FIGHT=true, SUPPORT_FIGHT_POW=.4, SUPPORT_FIGHT_EVERY=.5, SUPPORT_FIGHT_R=420, SUPPORT_DPS_TAU=8;';
assert(s.includes(CFG),'config'); assert(s.includes('const SUPPORT_BUFF_SEC=8,'),'stays 8 s');
const K=vm.runInNewContext(CFG+'class K{'+['dpsNote','mainDps','supportFightTick','dist'].map(method).join('\n')+'};K',{Math});
// steady 100 dmg/s for 40 s → mainDps ≈ 100
{ const k=new K(); for(let i=0;i<400;i++){ k.elapsed=i*.1; k.dpsNote(10); } const d=k.mainDps(); assert(d>90&&d<105,'dps '+d);
  k.elapsed+=8; assert(k.mainDps()<d*.4,'decays when idle'); }
// fight tick: shoots the nearest foe every 0.5 s for 40% of dps, follows the player, leaves when the buff ends
{ const k=new K(),shots=[],e={x:300,y:0,hp:50,active:true}; let out=0;
  Object.assign(k,{elapsed:0,state:'play',player:{x:0,y:0},_supBuff:{},_dpsW:800,_dpsT:0,nearestEnemy:()=>e,camWorld:o=>o,vfxHitRing(){},
    damage:(t,a)=>shots.push([t,a,k._supHitAmt]),add:{circle:()=>({setStrokeStyle(){return this;},setDepth(){return this;},destroy(){}})},
    tweens:{add:c=>{ c.onComplete?.(); }}});
  const sp={x:-200,y:0,active:true,type:'Sprite',scaleY:1,displayHeight:70,setDepth(){},setFlipX(f){ this.f=f; }};
  k._supFight={sp,id:'mint',col:0x8fd0ff,side:-1,until:8,cd:0,out:()=>out++,alive:()=>true};
  k.supportFightTick(.1); assert.equal(shots.length,1); assert.equal(shots[0][0],e); assert(Math.abs(shots[0][1]-100*.4*.5)<1e-9,'40% of dps per 0.5 s shot');
  assert.equal(shots[0][2],shots[0][1],'damage passed as fixed support hit'); assert.equal(k._supHitAmt,null,'flag cleared'); assert(sp.x>-200,'moves toward the player');
  k.supportFightTick(.1); assert.equal(shots.length,1,'cooldown'); k.elapsed=8; k.supportFightTick(.1); assert.equal(out,1,'jumps out at buff end'); assert.equal(k._supFight,null); }
// damage(): support hits skip multipliers/crit and are not counted as main dps
assert(s.includes("let crit=false; if(this._supHitAmt!=null)amount=this._supHitAmt*"),'fixed amount');
assert(s.includes('if(this._supHitAmt==null&&!e.isDummy&&amount>0)this.dpsNote?.(amount);'),'dps note');
assert(s.includes('this.supportBuffTick?.(dt); this.supportFightTick?.(dt);'),'ticked');
console.log('support-fight-83115 ok');
