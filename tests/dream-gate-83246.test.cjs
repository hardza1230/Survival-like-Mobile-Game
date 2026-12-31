// v8.3.246 Dream Gate: route geometry, cards, save data, hooks and hidden-GM leftovers.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const R=path.join(__dirname,'..'),src=f=>fs.readFileSync(path.join(R,'src',f),'utf8'),game=fs.readFileSync(path.join(R,'game.js'),'utf8');
const cfg=src('12-dream.js'),mode=src('29-game-dream.js');
const names=['DREAM_LEGEND_LV','DREAM_MATS','DREAM_HOT','DREAM_HUSH','DREAM_LEFT','dreamMat','dreamMatN','dreamLocked','DREAM_LV_MAX','DREAM_ZONES','DREAM_THREAD','DREAM_HEIR','DREAM_HP','DREAM_DMG','DREAM_MAP','DREAM_LIST','DREAM_CARDS','DREAM_XP','DREAM_STARVE','DREAM_NECTAR','dreamCard','dreamSlots','dreamData','dreamLayout','DREAM_LAY','dreamShape','dreamNear','dreamPacks','dreamRooms','dreamRoute','dreamXpWeight','DREAM_ROOMS','DREAM_CROWD','DREAM_WIN_CUR','dreamFillV'];
const ctx={Save:{data:{}},Math,Array}; vm.createContext(ctx); vm.runInContext(cfg+';this.D={'+names.join(',')+'}',ctx); const D=ctx.D,J=x=>JSON.parse(JSON.stringify(x));
// numbers the owner approved
assert.strictEqual(D.DREAM_LV_MAX,8); assert.deepStrictEqual(J(D.DREAM_THREAD),[20,40,70,100,130,160,200,250]); assert.deepStrictEqual(J(D.DREAM_HEIR),[.08,.12,.18,.2,.22,.24,.27,.3]); assert(Math.abs(D.DREAM_HP(3)-1.2544)<1e-9&&Math.abs(D.DREAM_DMG(3)-1.3225)<1e-9);
assert.strictEqual(D.DREAM_STARVE,.01); assert.strictEqual(D.DREAM_NECTAR.heal,.03); assert.deepStrictEqual([1,3,4,8].map(D.dreamSlots),[1,1,2,3]);
// geometry: every zone fits the 4000 px world, packs and side rooms stand on the floor, clamping lands inside
// v8.3.247 random branching layouts: 600 seeds. Two ways to the gate, 2-3 dead ends, nothing outside the world, no walls crossed
let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; }; const seen=new Set(),M=D.DREAM_MAP; let deadN=0; const lens=[];
for(let n=0;n<600;n++){ const z=n%3,L=D.dreamLayout(rnd),S=D.dreamShape(z,L),N=L.N,cell=i=>N[i].c+N[i].r*3; seen.add(L.E.map(e=>J(e).map(cell).sort((a,b)=>a-b).join('-')).sort().join());
  for(const q of S.parts)for(const [x,y] of q.pts){ assert(Math.abs(x)+q.r<=1990,'x fits'); assert(y+q.r<=1990&&y-Math.min(q.r,60)>=-1990,'y fits '+y); }
  assert(L.dead.length>=2&&L.dead.length<=3); deadN+=L.dead.length; const deg=i=>L.E.filter(e=>e.includes(i)).length; for(const i of L.dead)assert.strictEqual(deg(i),1,'dead end has one door');
  assert(N.every((_,i)=>L.D[L.st][i]<Infinity),'everything is reachable'); assert(L.E.length>=N.length,'there is a loop, so there are two ways'); assert.strictEqual(N[L.st].r,0); assert.strictEqual(N[L.gt].r,3);
  // main routes never go down: every node that is not a dead end reaches the gate by up or sideways steps
  let q=L.st,h=0; while(q!==L.gt){ const w=L.X[q][L.gt]; assert(N[w].r>=N[q].r,'no way back down'); q=w; assert(++h<12); } assert(h>=4&&h<=7,'hops '+h); lens.push(L.D[L.st][L.gt]);
  for(let i=0;i<N.length;i++)for(let k=i+1;k<N.length;k++)if(!L.E.some(e=>e.includes(i)&&e.includes(k))){ const d=Math.hypot(N[i].x-N[k].x,N[i].y-N[k].y); assert(d>M.room*2+20,'rooms without a door do not touch '+d); }
  const P=D.dreamPacks(z,[],L,rnd),g=P[P.length-1]; assert(g.guard&&g.elite===1); assert.strictEqual(P.filter(k=>k.guard).length,1); assert(P.length>=4); for(const k of P)assert.strictEqual(D.dreamNear(S,k.x,k.y,130),null,'pack fits in its room'); assert(D.dreamPacks(z,['elitepack'],L,rnd).every(k=>k.elite===1));
  assert.strictEqual(D.dreamNear(S,S.gate.x,S.gate.y-60,26),null,'can walk through the gate'); const tw=P.reduce((a,k)=>a+k.n+k.elite*5,0),w=D.dreamXpWeight(L,P); assert(w<=tw&&w>tw*.5);
  const R=J(D.dreamRooms(z,[],L.dead.length,rnd)); assert.strictEqual(R.length,L.dead.length); assert.strictEqual(new Set(R).size,R.length,'one chest at most');
  // a foe that follows dreamRoute reaches a player in any other room without leaving the floor
  if(n<150){ const A=N[L.dead[0]],B=n%2?N[L.gt]:N[L.st]; let x=A.x+80,y=A.y-60,steps=0; while(Math.hypot(B.x-x,B.y-y)>40){ const t=D.dreamRoute(S,x,y,B.x,B.y)||B,d=Math.hypot(t.x-x,t.y-y)||1; x+=(t.x-x)/d*20; y+=(t.y-y)/d*20; const c=D.dreamNear(S,x,y,24); if(c){ x=c.x; y=c.y; } assert(++steps<900,'foe gets stuck'); } }
  for(let i=0;i<8;i++){ const x=(rnd()-.5)*4200,y=(rnd()-.5)*4200,c=D.dreamNear(S,x,y,26); if(c)assert.strictEqual(D.dreamNear(S,c.x,c.y,25.9),null,'clamped point is inside'); } }
assert(seen.size>150,'layouts differ '+seen.size); lens.sort((a,b)=>a-b); console.log('layouts',seen.size,'dead ends',(deadN/600).toFixed(2),'shortest way',Math.round(lens[0]),Math.round(lens[300]),Math.round(lens[599]));
{ const L=D.dreamLayout(()=>.5); assert(L.dead.length>=2&&L.N.every((_,i)=>L.D[L.st][i]<Infinity),'fallback layout is complete'); }
assert(D.dreamShape(3).boss); assert.strictEqual(D.dreamNear(D.dreamShape(3),0,500,70),null); assert(Math.abs(Math.hypot(...(q=>[q.x,q.y])(D.dreamNear(D.dreamShape(3),3000,0,60)))-700)<1e-6);
assert.deepStrictEqual([D.dreamRooms(0,[],1)[0],D.dreamRooms(0,['elitepack'],1)[0],D.dreamRooms(1,['elitepack'],1)[0]],['nectar','elite','chest']);
// save data heals itself
ctx.Save.data={dream:{max:12,lv:12,cards:['haste','haste','nope','tyrant'],at:99}}; let q=D.dreamData(); assert.strictEqual(q.max,8); assert.strictEqual(q.lv,8); assert.deepStrictEqual(J(q.cards),['haste','tyrant']); ctx.Save.data={dream:{max:3,first:{1:1,2:1,3:1}}}; assert.deepStrictEqual([D.dreamData().max,D.dreamData().max],[4,4],'a cleared Level 3 opens 4 once'); ctx.Save.data={dream:{at:99}}; q=D.dreamData(); assert.strictEqual(q.at,D.DREAM_LIST.length-1);
ctx.Save.data={}; q=D.dreamData(); assert.deepStrictEqual([q.max,q.lv,q.at],[1,1,0]);
assert.strictEqual(D.DREAM_LIST.filter(d=>!d.need).length,5); assert.strictEqual(new Set(D.DREAM_CARDS.map(c=>c.gain)).size,D.DREAM_CARDS.length,'no two cards pay the same reward');
// every card has a real effect in code
const has=(id,re)=>assert(re.test(game),id); has('elitepack',/cards\.includes\('elitepack'\)\?1:0/); has('twinboss',/if\(this\.recipeHas\('twinboss'\)\)/); has('splitter',/\(this\.recipeMode\|\|this\._dream\)&&!big/); has('restless',/if\(this\.recipeMode\|\|this\._dream\)this\.tickDelveMods/); has('haste',/cards\.includes\('haste'\)\?1\.3:1/); has('pantry',/this\._dream&&this\.recipeHas\('pantry'\)\?\.5:1/); has('tyrant',/includes\('tyrant'\)\?1\.5:1/); has('volatile',/includes\('volatile'\)\?1:0/);
// methods: win opens the next level once, pays the first-win Thread once
const fx={Object,Math,JSON,Date,...Object.fromEntries(names.map(n=>[n,D[n]])),Game:function(){},Save:{data:{},addCurrency(){},addSugar(n){this.s=(this.s||0)+n;},addThreads(n){this.t=(this.t||0)+n;},save(){},receiveGearInstance(){return {};}},Stats:{end(){}},Sfx:{},uniqueForTheme:()=>[{id:'u',emoji:'x',name:'U'}],rollEndgameItemLevel:()=>66,setTimeout};
vm.createContext(fx); vm.runInContext(mode,fx); fx.Save.data={}; const G=()=>Object.assign(Object.create(fx.Game.prototype),{_dream:{id:'hornet',def:D.DREAM_LIST.find(d=>d.id==='hornet'),lv:1,cards:['pantry'],z:3,t:240,nectar:[],objs:[],S:{boss:true},won:true},player:{hp:9,maxhp:9,setVelocity(){}},kills:100,sugarStage:10,openRunBoxes(){return this._runBoxes||[];},gainCharExp(){},endgameDepth:()=>0,time:{},physics:{pause(){}},hudVisible(){},dreamDrawResult(){},dreamSweep(){}});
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
