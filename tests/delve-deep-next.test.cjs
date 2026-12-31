// Root Hollow floor 13+: deep foes (one extra telegraphed move with an opening) and two boss tricks per flavor
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..'),s=fs.readFileSync(path.join(R,'game.js'),'utf8');
const method=n=>{ const i=s.indexOf('\n  '+n+'('); assert(i>0,n); const a=s.indexOf('{',s.indexOf(')',i)); let d=0,j=a; for(;j<s.length;j++){ if(s[j]==='{')d++; else if(s[j]==='}'&&!--d)break; } return s.slice(i+3,j+1); };
let rnd=0; const M=Object.create(Math); M.random=()=>rnd; const shots=[],hits=[],n=()=>{};
const ctx=vm.createContext({Math:M});
vm.runInContext(s.match(/const DELVE_TRICK=.*/)[0]+'\n'+s.slice(s.indexOf('const DELVE_DEEP='),s.indexOf('function delveRoomKind'))+'\nclass G{'+['delveTrickOn','delveTrick','delveDashEnd','delveOpenMul','delveBash','delveRegrow','delveSpores','delveShieldMul','delveTrickMove','delveTrickKill'].map(method).join('\n')+'}\nthis.G=G;this.D=DELVE_DEEP;this.T=DELVE_TRICK;this.deep=delveDeep;',ctx); const {D,T}=ctx;
const mk=(flavor,d,L=[])=>Object.assign(new ctx.G(),{recipeMode:true,_delveRun:{},_amapNode:{d,flavor:{id:flavor}},state:'play',player:{x:0,y:0},enemies:{getChildren:()=>L,countActive:()=>1},maxLive:60,sugarStage:0,sugarRun:0,diffMul:()=>({dmg:1}),floatText:n,bzWarn:n,vfxHitRing:n,hurtPlayer:d=>hits.push(d),foeShot:(x,y,a)=>shots.push(a),time:{delayedCall:(t,f)=>f()}});
const foe=o=>({x:100,y:0,hp:100,maxhp:100,dmg:10,active:true,setVelocity:n,setPosition:n,setScale:n,...o});
// floor 12 keeps the old foes, floor 13 adds deep ones; Elites never; at most D.max alive
for(const k of Object.keys(T.hint)){ const a=foe(),b=foe(),c=foe({isElite:true}); mk(k,12).delveTrick(a,'basic'); assert(!a._dvDeep,k); mk(k,13).delveTrick(b,'basic'); assert(b._dvDeep,k); mk(k,13).delveTrick(c,'basic'); assert(!c._dvDeep); const x=foe(); mk(k,20,Array.from({length:D.max},()=>foe({_dvT:k,_dvDeep:{}}))).delveTrick(x,'basic'); assert(x._dvT&&!x._dvDeep,'cap'); assert(D.hint[k].length<=52&&!/[\u0E00-\u0E7F]/.test(D.hint[k])); }
// spicy: two charges, then dizzy and open
{ const g=mk('spicy',13),e=foe(); g.delveTrick(e,'basic'); assert(g.delveDashEnd(e)&&e.dashState==='chase'&&e.dashT===0); assert(g.delveDashEnd(e)&&e.dashState==='dizzy'&&e.dashT===D.dizzy); assert.equal(g.delveOpenMul(e),D.openMul); const p=foe({_dvT:'spicy'}); assert.equal(g.delveDashEnd(p),false,'plain chargers unchanged'); }
// frosty: ring, slam, opening. Out of the ring = no damage. The shield is down the whole time
{ const g=mk('frosty',13),e=foe(); g.delveTrick(e,'basic'); e._dvA=Math.PI; const D0=e._dvDeep; D0.cd=0; assert(g.delveTrickMove(e,.016,0,100)&&D0.bash>.8); assert.equal(g.delveShieldMul(e),1); hits.length=0; for(let t=0;t<1;t+=.05)g.delveTrickMove(e,.05,0,160); assert.equal(hits.length,0,'stepping out is safe'); assert(D0.open>0); assert.equal(g.delveOpenMul(e),D.openMul); D0.open=0; D0.cd=0; g.delveTrickMove(e,.016,0,100); for(let t=0;t<1;t+=.05)g.delveTrickMove(e,.05,0,50); assert.equal(hits.length,1,'one slam, one hit'); }
// a normal walk (176 px/s) leaves the slam ring from its centre in time
assert(176*D.bashWarn/1000>=D.bashR+4);
// sweet: halves grow back once, cannot split again
{ const g=mk('sweet',13),kids=[]; g.spawnEnemy=()=>{ const m=foe({baseScale:1}); kids.push(m); return m; }; const e=foe(); g.delveTrick(e,'basic'); g.delveTrickKill(e); assert.equal(kids.length,2); assert.equal(kids[0]._dvGrow,D.regrow); for(let t=0;t<5.1;t+=.1)g.delveRegrow(kids[0],.1); assert.equal(kids[0].hp,70); assert(kids[0]._dvKid&&!kids[0]._dvT); assert.equal(g.sugarRun,D.sugar,'a deep foe pays Sugar'); }
// fermented: four diagonal spores, so straight up, down, left and right are safe
{ const g=mk('fermented',13); g.delveSpores(0,0); assert.equal(shots.length,4); for(const a of shots)assert(Math.abs(Math.abs(Math.sin(2*a))-1)<1e-9); }
// bosses: every flavor has two known tricks, only from floor 13 and only on plain floor bosses
const Gm=fs.readFileSync(path.join(R,'src/29-game-gimmicks-boss.js'),'utf8'),c2=vm.createContext({Math,console,TAU:Math.PI*2,Phaser:{},Game:function(){},delveDeep:ctx.deep}); vm.runInContext(Gm+';this.B=BOSS_GMK_DEEP;this.TX=BOSS_GMK_TEXT;this.P=Game.prototype;',c2);
for(const k of Object.keys(T.hint)){ assert.equal(c2.B[k].length,2); for(const id of c2.B[k])assert(c2.TX[id]&&c2.P['gmk_'+id],id); const g=Object.assign(new c2.Game(),{recipeMode:true,mode:'boss',stageIndex:4,_amapNode:{d:13},delveTrickOn:()=>k}); assert.deepEqual([...g.gmkList({})],[...c2.B[k]]); g._amapNode.d=12; assert.equal(g.gmkList({}),null); assert.equal(g.gmkDeep(),false); }
console.log('deep Root Hollow ok');
