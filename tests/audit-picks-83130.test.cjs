// v8.3.130 Fun Audit owner picks: Pot leftovers free + flavor leak · reward first on the stamp · mission_end telemetry
// · Ultimatum curse popup · bigger deal card names · Last Light merged into Defend Nectar (C3-5)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
// 1 Pot: leftovers no longer clamp the player; outside the ring flavor drops 1 per second, never below 0
assert(s.includes('GP_LEFT_FREE=true,GP_LEFT_LEAK=1,'),'pot config');
const tick=method('gpTick');assert(tick.includes("(S.phase==='left'&&!leftFree))this.gpClamp?.(p,S);")&&tick.includes("S.phase==='ritual'||S.phase==='rest'")&&tick.includes('if(leftFree)this.gpLeak?.(dt,S);'),'clamp only in ritual/rest');
const K=vm.runInNewContext('const GP_LEFT_LEAK=1;class K{'+method('gpLeak')+'};K',{Math});
const k=new K(),fl=[];let near=false;k.sigNear=()=>near;k.floatText=(x,y,t)=>fl.push(t);k.gpCard=()=>{};
const S={x:0,y:0,R:300,flavor:3};k.gpLeak(.6,S);assert.equal(S.flavor,3,'under 1 s: no loss');k.gpLeak(.5,S);assert.equal(S.flavor,2,'1 s outside = -1');
k.gpLeak(1,S);k.gpLeak(1,S);k.gpLeak(1,S);assert.equal(S.flavor,0,'never below 0');near=true;k.gpLeak(5,S);assert.equal(S.leak,0,'back inside resets');
// 2 Stamp: reward line comes right after the title and big · Sugar line small at the bottom (numbers untouched)
const st=method('missionStamp');assert(st.includes("{t:'🎁 '+reward,sz:19,")&&st.indexOf("'🎁 '+reward")<st.indexOf('{t:sub,sz:11'),'reward first');
// 3 Telemetry: one mission_end per mission (done / end / death)
const T=vm.runInNewContext('class K{'+method('missionTele')+'};K',{Math,Tele:{ev:(n,d,st)=>ev.push([n,d,st])},window:{}});const ev=[];
const t=new T();t.elapsed=50;t.stageIndex=4;const o={type:'grandmasPot',_teleT:20,_teleW:3,_teleSugar:27,_rw:{k:'transmute'}};
assert.equal(t.missionTele(o,'done'),true);assert.equal(t.missionTele(o,'end'),false,'only once');
assert.equal(ev.length,1);const [n,d,sg]=ev[0];assert.equal(n,'mission_end');assert.equal(sg,4);
assert.deepEqual([d.type,d.ok,d.how,d.sec,d.wave,d.src,d.sugar,d.rw,d.bot],['grandmasPot',true,'done',30,3,'story',27,'transmute',false]);
t._inTutorial=true;assert.equal(t.missionTele({type:'hunt'},'end'),false,'no telemetry in the tutorial');
assert(method('clearWaveObjective').includes("this.missionTele?.(this.waveObjective,this.waveObjective?.done?'done':'end');")&&/die\(\)\{if\(this\.state!=='dead'\)this\.missionTele\?\.\(this\.waveObjective,'death'\);/.test(s)&&s.includes('_teleT:this.elapsed||0,_teleW:w}'),'hooks');
// 4 Ultimatum uses the Vault Altar freeze popup for curses
assert(s.includes('ULT_POPUP=true,')&&method('ultNextPick').includes("o.type==='vaultAltar'||(o.type==='ultimatum'&&typeof ULT_POPUP!=='undefined'&&ULT_POPUP)")&&method('ultCursePopup').includes("(o.type==='ultimatum'?'Trial':'Vault Altar')+' · Round '"),'ultimatum popup');
// 5 Deal cards: names 11 px (were 7–8 px)
assert(s.includes('DEAL_NAME_PX=11,')&&method('missionDealShow').includes("fontSize:(typeof DEAL_NAME_PX==='number'?DEAL_NAME_PX:11)+'px'")&&!method('missionDealShow').includes("fontSize:(cw<56?7:8)+'px'"),'deal names');
// 6 Last Light merged: C3-5 lead is Defend Nectar, never dealt, roamed or used as a side mission; Atlas points refunded
assert(s.includes("objectives:['hunt','defendNectar','capture'],lead:'defendNectar',")&&!/lead:'lastLight'/.test(s),'C3-5 lead');
assert(!/lastLight:14/.test(s)&&s.includes("MISSION_CUT=['lastLight']")&&!s.includes("{mission:'lastLight'"),'not in home/roam/side lists');
assert(s.includes("stormlantern:{shade:2,cur:['mirrorPath','defendNectar']}"),'relic keeps a target');
const ma=vm.runInNewContext("const MISSION_CUT=['lastLight'],MA_COST=[1,2,3],MC86_ORDER=['hunt','lastLight','defendNectar','boss'],WAVE_OBJECTIVES={hunt:1,lastLight:1,defendNectar:1};let M={pts:9,nodes:{lastLight:[1,1,0],hunt:[1,0,0]},focus:[]};function maData(){return M;}"+s.slice(s.indexOf('function maTypes('),s.indexOf('\n',s.indexOf('function maTypes(')))+'\n'+s.slice(s.indexOf('function maSpent('),s.indexOf('\n',s.indexOf('function maSpent(')))+';({types:maTypes(),spent:maSpent()})',{});
assert.deepEqual(Array.from(ma.types),['hunt','defendNectar'],'Atlas hides Last Light');assert.equal(ma.spent,1,'Last Light points refunded');
console.log('audit-picks-83130: ok');
