// v8.3.120 owner 7 Dec: Ritual (side mission) soft-lock after Grandma’s Table · Support bot walk anim · current loading tips
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8'),html=fs.readFileSync('index.html','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
// 1. table popup closed inside a stacked side mission finishes through stackRun (so stackComplete fires, not the main objective)
const P=method('gpPopup'); assert(P.includes("const inStack=!!this._stackSwap&&this._stack?.o===o,"),'remember stack context');
assert(P.includes("if(inStack&&this._stack?.o===o)this.stackRun(()=>this.gpFinish(o,S)); else this.gpFinish(o,S);"),'finish in stack context');
assert(method('gpTick').includes("if(S.phase==='table'){ if(S.plates?.length)this.gpFinish(o,S); return; }"),'no lingering popup table phase');
// 2. walk anim follows real movement (following the hero / leash pull too)
const cfg=s.match(/const SUPPORT_BOT=true,[^\n]*\n/)[0]+s.match(/const SUPPORT_BOT_FX=\{[\s\S]*?\}\};\n/)[0];
const K=vm.runInNewContext('const SUPPORT_FIGHT_POW=.4,SUPPORT_FIGHT_EVERY=.5,SUPPORT_LOCK_SEC=1;'+cfg+'class K{'+['supportBotTick','supportBotTarget','supportBotValid','supportBotSpring','supportBotAnim','mainDps'].map(method).join('\n')+'};K',{Math,Infinity});
{ const k=new K(),calls=[]; Object.assign(k,{elapsed:0,state:'play',player:{x:0,y:0},enemies:{children:{iterate(){}}},_dpsW:0,_dpsT:0}); k.supportBotAnim=(F,mv)=>calls.push(mv);
  const sp={x:-70,y:0,setDepth(){},setFlipX(){}},F={sp,id:'mint',side:-1,until:10,cd:1};
  k.supportBotTick(F,.033); for(let i=1;i<=12;i++){ k.player.x=i*12; k.supportBotTick(F,.033); }   // v8.3.160 bot ignores tiny moves (40px dead zone) · hero walks → bot catches up in small hops, anim keeps playing between hops
  assert(calls.slice(1).some(Boolean),'walking while following the hero'); for(let i=0;i<60;i++)k.supportBotTick(F,.033); assert.equal(calls[calls.length-1],false,'idle when still'); }
// 3. loading tips current and identical in index.html and game.js
const T=JSON.parse(s.match(/const LOAD_TIPS=(\[[^\n]*\]);/)[1].replace(/'/g,'"')),H=JSON.parse(html.match(/TIPS:(\[[^\n]*?\]),/)[1].replace(/'/g,'"'));
assert.deepEqual(H,T,'same tips'); assert(T.length>=12&&T.some(t=>/Support/.test(t))&&T.some(t=>/Root Hollow/.test(t))&&!T.some(t=>/Temple|Higher difficulty/.test(t)),'current content');
assert(s.includes('const TIPS=LOAD_TIPS;'),'loader uses shared list');
console.log('owner-fixes-83120 ok');
