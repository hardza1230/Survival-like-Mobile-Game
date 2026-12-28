// v8.3.246 Dream Gate: route geometry, cards, save data, hooks and hidden-GM leftovers.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const R=path.join(__dirname,'..'),src=f=>fs.readFileSync(path.join(R,'src',f),'utf8'),game=fs.readFileSync(path.join(R,'game.js'),'utf8');
const cfg=src('12-dream.js'),mode=src('29-game-dream.js');
const names=['DREAM_LV_MAX','DREAM_ZONES','DREAM_THREAD','DREAM_HEIR','DREAM_HP','DREAM_DMG','DREAM_MAP','DREAM_LIST','DREAM_CARDS','DREAM_XP','DREAM_STARVE','DREAM_NECTAR','dreamCard','dreamSlots','dreamData','dreamCx','dreamLayout','DREAM_LAY','dreamShape','dreamNear','dreamPacks','dreamRoom'];
const ctx={Save:{data:{}},Math,Array}; vm.createContext(ctx); vm.runInContext(cfg+';this.D={'+names.join(',')+'}',ctx); const D=ctx.D,J=x=>JSON.parse(JSON.stringify(x));
// numbers the owner approved
assert.strictEqual(D.DREAM_LV_MAX,3); assert.deepStrictEqual(J(D.DREAM_THREAD),[20,40,70]); assert(Math.abs(D.DREAM_HP(3)-1.44)<1e-9&&Math.abs(D.DREAM_DMG(3)-1.21)<1e-9);
assert.strictEqual(D.DREAM_STARVE,.01); assert.strictEqual(D.DREAM_NECTAR.heal,.03); assert.deepStrictEqual([1,3,4,8].map(D.dreamSlots),[1,1,2,3]);
// geometry: every zone fits the 4000 px world, packs and side rooms stand on the floor, clamping lands inside
// random layouts: 600 seeds, each one must be walkable, inside the world and of similar length
let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; }; const seen=new Set(); let left=0,fall=0;
for(let n=0;n<600;n++){ const z=n%3,L=D.dreamLayout(rnd),S=D.dreamShape(z,L),M=D.DREAM_MAP,cx=y=>D.dreamCx(L,y); seen.add(J(L.xs).join()); if(L.dir<0)left++; if(J(L.xs).join()==='-300,-300,300,-300,300,300')fall++;
  for(const q of S.parts)for(const [x,y] of q.pts){ assert(Math.abs(x)+q.r<=2000,'x fits'); assert(Math.abs(y)+q.r<=2000,'y fits '+y); }
  assert.strictEqual(D.dreamNear(S,cx(M.start),M.start,30),null); assert.strictEqual(D.dreamNear(S,S.side.x,S.side.y,30),null); assert.strictEqual(D.dreamNear(S,cx(M.gate-60),M.gate-60,26),null,'can walk through the gate');
  assert(Math.abs(cx(M.gate)-cx(M.gate+150))<1,'road is straight at the gate, so the gate closes it');
  let len=0; for(let i=1;i<S.pts.length;i++)len+=Math.hypot(S.pts[i][0]-S.pts[i-1][0],S.pts[i][1]-S.pts[i-1][1]); assert(len>3200&&len<4300,'length '+len); assert(S.pts.every(q=>Math.hypot(q[0]-S.side.x,q[1]-S.side.y)>=600),'room stays off the road');
  const P=D.dreamPacks(z,[],L); assert.strictEqual(P.length,6); assert(P[5].guard&&P[5].elite===1&&P[5].y>M.gate); for(const k of P)assert.strictEqual(D.dreamNear(S,k.x,k.y,30),null); for(let i=1;i<6;i++)assert(P[i-1].y-P[i].y>200,'packs go up the road');
  assert(D.dreamPacks(z,['elitepack'],L).every(k=>k.elite===1));
  for(let i=0;i<12;i++){ const x=(rnd()-.5)*4200,y=(rnd()-.5)*4200,q=D.dreamNear(S,x,y,26); if(q)assert.strictEqual(D.dreamNear(S,q.x,q.y,25.9),null,'clamped point is inside'); } }
assert(seen.size>590,'layouts differ '+seen.size); assert(left>200&&left<400,'room on both sides '+left); assert(fall<6,'fallback is rare '+fall); console.log('layouts',seen.size,'left',left,'fallback',fall);
assert(D.dreamShape(3).boss); assert.strictEqual(D.dreamNear(D.dreamShape(3),0,500,70),null); assert(Math.abs(Math.hypot(...(q=>[q.x,q.y])(D.dreamNear(D.dreamShape(3),3000,0,60)))-700)<1e-6);
assert.strictEqual(D.dreamRoom(0),'nectar'); assert.strictEqual(D.dreamRoom(0,['elitepack']),'elite'); assert.strictEqual(D.dreamRoom(1,['elitepack']),'chest');
// save data heals itself
ctx.Save.data={dream:{max:9,lv:7,cards:['haste','haste','nope','tyrant'],at:99}}; let q=D.dreamData(); assert.strictEqual(q.max,3); assert.strictEqual(q.lv,3); assert.deepStrictEqual(J(q.cards),['haste']); assert.strictEqual(q.at,D.DREAM_LIST.length-1);
ctx.Save.data={}; q=D.dreamData(); assert.deepStrictEqual([q.max,q.lv,q.at],[1,1,0]);
assert.strictEqual(D.DREAM_LIST.filter(d=>!d.soon).length,1); assert.strictEqual(new Set(D.DREAM_CARDS.map(c=>c.gain)).size,D.DREAM_CARDS.length,'no two cards pay the same reward');
// every card has a real effect in code
const has=(id,re)=>assert(re.test(game),id); has('elitepack',/cards\.includes\('elitepack'\)\?1:0/); has('twinboss',/if\(this\.recipeHas\('twinboss'\)\)/); has('splitter',/\(this\.recipeMode\|\|this\._dream\)&&!big/); has('restless',/if\(this\.recipeMode\|\|this\._dream\)this\.tickDelveMods/); has('haste',/includes\('haste'\)\)e\.spd\*=1\.3/); has('pantry',/this\._dream&&this\.recipeHas\('pantry'\)\?\.5:1/); has('tyrant',/includes\('tyrant'\)\?1\.5:1/); has('volatile',/includes\('volatile'\)\?1:0/);
// methods: win opens the next level once, pays the first-win Thread once
const fx={Object,Math,JSON,Date,...Object.fromEntries(names.map(n=>[n,D[n]])),Game:function(){},Save:{data:{},addSugar(n){this.s=(this.s||0)+n;},addThreads(n){this.t=(this.t||0)+n;},save(){},receiveGearInstance(){return {};}},Stats:{end(){}},Sfx:{},uniqueForTheme:()=>[{id:'u',emoji:'x',name:'U'}],rollEndgameItemLevel:()=>66,setTimeout};
vm.createContext(fx); vm.runInContext(mode,fx); fx.Save.data={}; const G=()=>Object.assign(Object.create(fx.Game.prototype),{_dream:{id:'hornet',def:D.DREAM_LIST[0],lv:1,cards:['pantry'],z:3,t:240,nectar:[],objs:[],S:{boss:true},won:true},player:{hp:9,maxhp:9,setVelocity(){}},kills:100,sugarStage:10,openRunBoxes(){return this._runBoxes||[];},gainCharExp(){},endgameDepth:()=>0,time:{},physics:{pause(){}},hudVisible(){},dreamDrawResult(){},dreamSweep(){}});
ctx.Save=fx.Save; let g=G(); g.dreamFinish(true); assert.strictEqual(fx.Save.data.dream.max,2); assert.strictEqual(fx.Save.data.dream.wins.hornet,1); assert.strictEqual(fx.Save.t,Math.round((2+1+20)*1.5)); assert.strictEqual(g._runBoxes.length,2); assert.strictEqual(g.state,'rushDone');
fx.Save.t=0; g=G(); g.dreamFinish(true); g.dreamFinish(true); assert.strictEqual(fx.Save.data.dream.max,2); assert.strictEqual(fx.Save.data.dream.wins.hornet,2); assert.strictEqual(fx.Save.t,Math.round(3*1.5));
g=G(); g._dream.won=false; fx.Save.t=0; g.dreamFinish(false); assert.strictEqual(fx.Save.data.dream.wins.hornet,2); assert.strictEqual(fx.Save.t,0);
// a quit during the win pause still counts as the win
g=G(); g.dreamFinish(false,'quit'); assert.strictEqual(fx.Save.data.dream.wins.hornet,3);
// drains never kill on their own
g=G(); g.player={hp:1.2,maxhp:100}; g.dreamDrain(.5); assert.strictEqual(g.player.hp,1);
// entry points and exits
assert(/ENDGAME_SLOT_ON=true/.test(game)); for(const t of ["if(s==='dream')this.buildDream()","if(this._dreamRequested){this.dreamStart();return;}","if(this._dream){this.dreamTick(dt);return;}","if(this._dream){this.dreamWin();return;}","if(this._dream){this.dreamFinish(false);return;}","this._mouthRed=null;this._dream=null;"])assert(game.includes(t),t);
assert(!/[฀-๿]/.test((mode+cfg).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,'')),'no Thai in strings');
console.log('ok dream gate');
