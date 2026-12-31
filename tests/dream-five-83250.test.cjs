// v8.3.250 five dreams: rules, equal difficulty, boss sets, seeds, light and echo.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const R=path.join(__dirname,'..'),src=f=>fs.readFileSync(path.join(R,'src',f),'utf8'),game=fs.readFileSync(path.join(R,'game.js'),'utf8');
const cfg=src('12-dream.js'),mode=src('29-game-dream.js');
const names=['DREAM_LEGEND_LV','DREAM_MATS','DREAM_HOT','DREAM_HUSH','DREAM_LEFT','dreamMat','dreamMatN','dreamLocked','DREAM_LIST','DREAM_RULES','DREAM_LOOK','DREAM_BASE','DREAM_SEED','DREAM_LIGHT','DREAM_ECHO','DREAM_NECTAR','DREAM_STARVE','DREAM_XP','DREAM_ZONES','dreamRuleAt','dreamNear','dreamShape'];
const cx={Save:{data:{}},Math}; vm.createContext(cx); vm.runInContext(cfg+';this.D={'+names.join(',')+'}',cx); const D=cx.D,J=x=>JSON.parse(JSON.stringify(x));
const open=D.DREAM_LIST.filter(d=>!d.need); assert.deepStrictEqual(J(open.map(d=>d.stage)),[5,6,7,8,9]);
assert.deepStrictEqual(J([0,1,2,3].map(z=>D.dreamRuleAt(open[4],z))),['regrow','light','echo','starve']); for(const d of open){ assert(d.rule&&d.ruleText&&D.DREAM_LOOK[d.stage]&&game.includes(d.art+':{')&&game.includes(d.floor)); const L=D.DREAM_LOOK[d.stage]; assert.strictEqual(L.sky.length,5); for(const k of L.decor)assert(game.includes(L.pre+k),L.pre+k); }
// every dream starts at the C3-5 level: the curves here are the ones the game spawns with
const hp=JSON.parse(/storyHp=(\[[^\]]+\])/.exec(game)[1]),boss=JSON.parse(/_bStoryC=(\[[^\]]+\])/.exec(game)[1]),dm=JSON.parse(/_sd=(\[[^\]]+\])/.exec(game)[1]);
for(let i=5;i<10;i++){ const b=D.DREAM_BASE(i); assert(Math.abs(hp[i]*b.hp-hp[14])<1e-6); assert(Math.abs(boss[i]*b.boss-159)<1e-6,'Dream bosses keep the old C3-5 base'); assert(Math.abs(dm[i]*b.dmg-dm[14])<1e-6); }
// Chapter 3 Story bosses grow x1.3 a stage, minibosses stay a quarter of them
assert.deepStrictEqual(boss.slice(9),[29.02,37.7,49,63.8,82.9,107.8]); assert.strictEqual(/_mStoryC=(\[[^\]]+\])/.exec(game)[1],/_bStoryC=(\[[^\]]+\])/.exec(game)[1]);
// numbers the owner approved
assert.deepStrictEqual([D.DREAM_SEED.rate,D.DREAM_SEED.sec,D.DREAM_SEED.hp,D.DREAM_LIGHT.max,D.DREAM_LIGHT.min,D.DREAM_LIGHT.sec,D.DREAM_LIGHT.spd,D.DREAM_ECHO.sec,D.DREAM_ECHO.hp],[.25,6,.5,420,170,30,1.25,3,.08]);
// boss sets: three moves each, every move exists in that boss' attack code
const line=/const QUEEN_TIRED=[^\n]+/.exec(game)[0],B=vm.runInNewContext(line+'\nBOSS_SETS'); const fn={5:'rootmotherAttack',6:'myceliumBehemothAttack',8:'chronobloomAttack',9:'trueRootmotherAttack'};
for(const k in fn){ const i=game.indexOf('  '+fn[k]+'(b){'),body=game.slice(i,game.indexOf('\n  }\n',i)); assert(/comboMove/.test(body)&&/pick=mv\|\|/.test(body),fn[k]); for(const ph in B[k]){ assert.strictEqual(B[k][ph].length,3); for(const s of B[k][ph]){ assert.strictEqual(s.length,3); for(const m of s)if(m!=='big'&&m!=='mech')assert(body.includes("'"+m+"'"),fn[k]+' '+m); } } } assert(B[9][4]);
// rules at work
const fx={Object,Math,console,Game:function(){},Sfx:{}}; for(const n of names)fx[n]=D[n]; vm.createContext(fx); vm.runInContext(mode,fx);
const ob=()=>{ const o={active:true,texture:{key:'a'},frame:{name:0}}; return new Proxy(o,{get:(t,k)=>k in t?t[k]:k==='destroy'?()=>{ t.dead=true; }:()=>p,set:(t,k,v)=>{ t[k]=v; return true; }}); }; const p=ob();
const mk=(rule,z=0)=>Object.assign(Object.create(fx.Game.prototype),{_dream:{def:{rules:[rule],stage:7},z,S:{boss:true,parts:[{pts:[[0,0]],r:760}]},objs:[],nectar:[],xp:4},player:{x:0,y:0,hp:100,maxhp:100,texture:{key:'a'},frame:{name:0}},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),add:{graphics:ob,image:ob,ellipse:ob,circle:ob},textures:{exists:()=>true},camWorld:o=>o,got:0,gainXp(n){this.got+=n;}});
let g=mk('regrow'); g.dreamRuleStart(); g.dreamSeed(0,10); g.dreamSeed(300,0); let hatched=[]; g.dreamPut=(t,x)=>{ const e={hp:50,maxhp:50,xp:4,x}; hatched.push(e); return e; }; g.dreamRuleTick(.1); assert.strictEqual(g.got,2); assert.strictEqual(g._dream.seeds.length,1); for(let i=0;i<61;i++)g.dreamRuleTick(.1); assert.strictEqual(hatched.length,1); assert.deepStrictEqual([hatched[0].hp,hatched[0].xp,hatched[0]._dmSprout],[25,0,true]);
{ const o=Math.random; Math.random=()=>0; g.dreamFoeKilled(hatched[0]); assert.strictEqual(g._dream.seeds.length,0,'a sprout leaves no seed'); g.dreamFoeKilled({x:50,y:0}); assert.strictEqual(g._dream.seeds.length,1); assert.strictEqual(g._dream.nectar.length,0); Math.random=o; }
g=mk('light'); g.dreamTile=()=>{}; g.dreamRuleStart(); for(let i=0;i<301;i++)g.dreamRuleTick(.1); assert.strictEqual(g._dream.light,170); assert.strictEqual(g.player.hp,100); const e={x:300,y:0,spd:100}; g.dreamFoeHold(e); g.dreamFoeHold(e); assert.strictEqual(e.spd,125); for(let i=0;i<25;i++)g.dreamFoeKilled({x:0,y:0}); assert.strictEqual(g._dream.light,420); g.dreamFoeHold(e); assert(Math.abs(e.spd-100)<1e-9);
g=mk('echo'); g.dreamRuleStart(); for(let i=0;i<29;i++)g.dreamRuleTick(.1); assert.strictEqual(g.player.hp,100); for(let i=0;i<5;i++)g.dreamRuleTick(.1); assert.strictEqual(g.player.hp,92,'standing still for 3 seconds lets the echo catch you once'); g=mk('echo'); g.dreamRuleStart(); for(let i=0;i<100;i++){ g.player.x+=5; g.dreamRuleTick(.1); } assert.strictEqual(g.player.hp,100,'moving is safe');
g=mk('starve'); g.dreamRuleStart(); g.dreamRuleTick(1); assert.strictEqual(g.player.hp,99);
console.log('ok five dreams');
