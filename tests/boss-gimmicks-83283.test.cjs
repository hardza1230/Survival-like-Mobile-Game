// v8.3.283 owner: every Story boss from C1-3 has one gimmick · first at 8 s, then every 15 s · solved = tired 2 s (+25%), failed = heavy hit · Story only
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),R=f=>fs.readFileSync(f,'utf8');
const src=R('src/29-game-gimmicks-boss.js'),V=R('src/29-game-bosses-vfx-update.js'),game=R('game.js');assert(game.includes('const BOSS_GMK='),'built');
const n=()=>{},chain=()=>new Proxy(function(){},{get:(t,k)=>k==='active'?true:k===Symbol.toPrimitive?()=>0:chain(),apply:()=>chain(),set:()=>true});
const ctx=vm.createContext({WARN_RED:0xff3b4d,Math,console,TAU:Math.PI*2,Phaser:{},Game:function(){},Sfx:{orderCue:n,select:n,dash:n},inMapPt:(x,y)=>[x,y]});
vm.runInContext(src+';this.L={BOSS_GMK,BOSS_GMK_LIST,BOSS_GMK_FINAL,BOSS_GMK_TEXT,GMK,GMK_SHADES};this.P=Game.prototype;',ctx);const {L,P}=ctx,J=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual([L.BOSS_GMK.first,L.BOSS_GMK.every],[8,15]);assert.deepEqual(J(L.BOSS_GMK.aggro),[1,1.2,1.3,1.4]);assert.deepEqual(J(L.BOSS_GMK.bite).map(x=>[Math.round(5*x),Math.round(10*x)]),[[5,10],[7,14],[8,16],[10,20]]);
const ids=[];for(let i=2;i<14;i++){assert.equal(L.BOSS_GMK_LIST[i].length,1,'stage '+i);ids.push(L.BOSS_GMK_LIST[i][0]);}assert.equal(new Set(ids).size,12,'each boss is different');assert(!L.BOSS_GMK_LIST[0]&&!L.BOSS_GMK_LIST[1],'C1-1 and C1-2 untouched');
for(const p of [1,2,3])for(const id of L.BOSS_GMK_FINAL[p])assert(ids.includes(id),'C3-5 borrows '+id);
for(const id of ids){assert(P['gmk_'+id]&&P['gmk_'+id+'0'],id);const T=L.BOSS_GMK_TEXT[id];assert(T&&T[1].length<=52&&!/[\u0E00-\u0E7F]/.test(T.join('')),id+' hint');}
const mk=(i,o={})=>{const g=new ctx.Game();Object.assign(g,{stageIndex:i,_v83Run:true,mode:'boss',state:'play',_bossEpoch:1,elapsed:0,player:{x:0,y:200,hp:100,maxhp:100,iframe:0,texture:{key:'h'},setPosition(x,y){this.x=x;this.y=y;}},hits:0,ends:[],
  add:chain(),tweens:{add:n},camWorld:x=>x,arenaFx:x=>x,arenaTick:n,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),teleMs:x=>x,arenaView:()=>({x:-180,y:-200,w:360,h:780,cx:0,cy:190}),floatText:n,showBanner(a){(this.bn||(this.bn=[])).push(a);},dkHurt(b,h){assert(h,'heavy');this.hits++;},
  queenTired(b){b._big={};this.tired=(this.tired||0)+1;},realTex:()=>false,foeShot:()=>({}),spawnEnemy(){return {active:true,setPosition:n,setTint:n,clearTint:n};}},o);return g;};
const boss=()=>({isBoss:true,active:true,x:0,y:0,hp:500,maxhp:1000,dmg:40,visible:true,frame:{name:0},texture:{key:'b'},body:{enable:true,halfWidth:50,reset:n},setPosition(x,y){this.x=x;this.y=y;},setVelocity:n,setVisible(v){this.visible=v;}});
const run=(i,step,o,sec=26)=>{const g=mk(i,o),b=boss();let first=null,t=0,r=null;const e=g.gmkEnd;g.gmkEnd=function(b,G,x){r=x;e.call(this,b,G,x);};for(;t<sec&&!r;t+=1/60){const on=g.bossGimmick(b,1/60);if(on&&first===null)first=t;if(b._gmk?.cur)step?.(g,b,b._gmk.cur,1/60);}return {g,b,first,r,t};};
// timing + it never gets stuck, standing still
for(let i=2;i<15;i++){const x=run(i);assert(Math.abs(x.first-8)<.1,'first at 8 s: stage '+i+' '+x.first);assert(x.r,'stage '+i+' ends');assert(x.b._gmkHold===0&&x.b.visible&&x.b.body.enable,'boss released '+i);assert(x.b._gmk.wait>=5,'pause after');if(x.r==='win')assert.equal(x.g.tired,1);assert.equal(x.g.bn.length,1,'hint once');}
for(const i of [4,5,6,8,10,11,12,13])assert(run(i).r==='fail'&&run(i).g.hits>=1,'standing still is punished: '+L.BOSS_GMK_LIST[i][0]);
assert.notEqual(run(2).r,'win','no oil on the straight line to the hero');
// the shown answer works
const go=(g,x,y,dt)=>{const p=g.player,d=Math.hypot(x-p.x,y-p.y),m=Math.min(d,200*dt);if(d>1){p.x+=(x-p.x)/d*m;p.y+=(y-p.y)/d*m;}};
const ok=(i,f)=>{const x=run(i,f);assert.equal(x.r,'win','solved: '+L.BOSS_GMK_LIST[i][0]);assert.equal(x.g.tired,1);assert.equal(x.g.hits,0,'no damage when solved');};
ok(2,(g,b,q,dt)=>{const o=q.oil[1],a=Math.atan2(o.y,o.x);go(g,Math.cos(a)*300,Math.sin(a)*300,dt);});
ok(4,(g,b,q,dt)=>{const a=Math.atan2(g.player.y,g.player.x)+.5;go(g,Math.cos(a)*230,Math.sin(a)*230,dt);});
{let air=0;const x=run(7,(g,b)=>{if(!b.visible){air++;assert(b._phaseInvuln>0,'no damage in the sky');}});assert(air>60&&!(x.b._phaseInvuln>0));assert(x.r==='fail'&&x.g.hits>=1&&!x.g.tired,'Sky Dive hit: the boss is not tired');}
// Sky Dive (owner, Dec 31): only a clean dodge of all three tires the boss, one hit is enough to lose it
{const dodge=n=>run(7,(g,b,q)=>{if(q.k>1&&q.n<n)g.player.x+=60;}),a=dodge(3),b=dodge(2);assert.equal(a.r,'win');assert.equal(a.g.hits,0);assert.equal(a.g.tired,1);assert.equal(b.r,'fail');assert.equal(b.g.hits,1);assert(!b.g.tired);}
ok(5,(g,b,q,dt)=>go(g,0,9999,dt));
ok(6,(g,b,q)=>{if(q.t>2)q.L.forEach(m=>m.e.active=false);});
ok(10,(g,b,q,dt)=>{const i=q.cut.length?q.cut[0]:q.cur<0?null:q.cur+1;if(i!==null)go(g,g.player.x,q.c+(i+.5)*q.w,dt);});
ok(3,(g,b,q,dt)=>{if(q.x===undefined)return;const a=Math.atan2(b.y-q.y,b.x-q.x);if(q.hits)go(g,b.x+Math.cos(a)*150,b.y+Math.sin(a)*150,dt);else go(g,g.player.x+80,g.player.y,dt);});
ok(8,(g,b,q,dt)=>{const a=Math.atan2(g.player.y,g.player.x)+.5;go(g,Math.cos(a)*230,Math.sin(a)*230,dt);});
ok(11,(g,b,q,dt)=>{const f=q.L.find(f=>!f.done);if(f)go(g,f.x*.6,f.y*.6,dt);});
ok(12,(g,b,q,dt)=>go(g,q.px+q.T.x-b.x,q.py+q.T.y-b.y,dt));
ok(13,(g,b,q,dt)=>{const s=q.L[q.i];if(s)go(g,s.x,s.y,dt);});
// flowers never land under the boss, even with the boss in a corner of the room
{const old=ctx.inMapPt;ctx.inMapPt=(x,y,m)=>[Math.max(-60+m,Math.min(900,x)),Math.max(-60+m,Math.min(900,y))];const g=mk(11),b=boss(),q={};g.player.x=30;g.player.y=30;g.gmk_flowers0(b,q);for(const f of q.L)assert(Math.hypot(f.x-b.x,f.y-b.y)>=110,'clear of the boss: '+JSON.stringify(q.L));ctx.inMapPt=old;}
{const x=run(11);assert(x.b.hp>500&&x.b.hp<=580,'flowers heal at most ~7%: '+x.b.hp);}
// C3-5 changes with the phase
{const g=mk(14),b=boss();assert.deepEqual([J(g.gmkList(b)),J(g.gmkList({phase2:true})),J(g.gmkList({phase2:true,phase3:true}))],[['bite','lanes'],['echo','mirror'],['pads','shades']]);}
// Hard: own trick first, then one borrowed trick of another kind; Easy and Medium keep one
{const H=vm.runInContext('BOSS_GMK_HARD',ctx);for(let i=2;i<14;i++){const own=L.BOSS_GMK_LIST[i][0],g=mk(i);assert.deepEqual(J(g.gmkList({})),[own]);g.storyHard=()=>true;const l=J(g.gmkList({}));assert.deepEqual(l,[own,H[i]]);assert(ids.includes(H[i])&&H[i]!==own);assert(!['flowers','shroom','dive','shades','lanes'].includes(H[i]),'only tricks a walking hero solves');}
 const seen=[],g=mk(2,{storyHard:()=>true}),b=boss(),st=g.gmkStart;g.gmkStart=function(B,G,id){seen.push(id);return st.call(this,B,G,id);};for(let t=0;t<60;t+=1/60){if(b._big)b._big=null;g.bossGimmick(b,1/60);}assert(seen.length>=3&&seen[0]==='oil'&&seen[1]==='bite'&&seen[2]==='oil','they take turns: '+seen);}
// only Story big bosses, never on top of another big move
for(const o of [{_v83Run:false},{_dream:{}},{mode:'mini'},{_inTutorial:true},{stageIndex:1}]){const g=mk(5,o),b=boss();for(let k=0;k<900;k++)assert.equal(g.bossGimmick(b,1/60),false);}
{const g=mk(5),b=boss();b._arenaBusy=true;for(let k=0;k<900;k++)assert.equal(g.bossGimmick(b,1/60),false);b._arenaBusy=false;assert.equal(g.bossGimmick(b,1/60),true);const m=boss();m.isBoss=false;assert.equal(g.bossGimmick(m,99),false,'not minibosses');}
{const g=mk(5),b=boss();b.y=-600;let t=0;while(!g.bossGimmick(b,1/60))t+=1/60;assert(Math.abs(t-12)<.1,'a far boss walks in first, at most 4 s: '+t);}
{const g=mk(5);assert.equal(g.storyBite(),1.6);g._dream={};assert.equal(g.storyBite(),1,'Nightmare minimums unchanged');}
assert(V.includes('if(this.bossGimmick?.(b,dt)){')&&V.includes('BOSS_GMK.aggro[this.storyBossTier()]')&&V.includes('if(e._gmkHold&&e._gmkHold===this._bossEpoch){ e.setVelocity(0,0); return; }'));
assert(R('src/29-game-dream.js').includes('(heavy?H.heavy:H.light)*(this.storyBite?.()||1)')&&R('src/28-game-combat-enemies.js').includes('DREAM_HIT.heavy*(this.storyBite?.()||1)')&&R('src/27-game-hero-skills.js').includes('e._gmkHold=0;e._gmkQ=null;'));
// Hard: bosses keep ×2.8 × 1.6, the shown power matches
assert(R('src/10-stages-bosses-story.js').includes('STAGE_POWER_DIFF=[1,1.45,2.5]')&&R('src/24-game-missions.js').includes('this.bossHpMul()*this.diffMul().hp*1.6'));assert(Math.abs(Math.sqrt(2.8*1.6*1.38)-2.5)<.02);
// Bomb Mushrooms: auto-aim picks the nearest live mushroom in range before the boss, then the boss again
{const m=game.match(/  priorityBossTarget\(maxD[\s\S]*?\n  \}\n/)[0],g=mk(6),b=boss();const q={id:'shroom',L:[]},e=(x,o={})=>({x,y:200,active:true,_gmkQ:q,...o});const near=e(60),far=e(300);q.L=[{e:far},{e:near}];g.priorityBossTarget=vm.runInContext('({'+m+'}).priorityBossTarget',ctx);g.boss=b;b._gmk={cur:q};
assert.equal(g.priorityBossTarget(400),near);near.active=false;assert.equal(g.priorityBossTarget(400),far);assert.equal(g.priorityBossTarget(250),b,'mushroom out of range: boss');far._gmkQ=null;assert.equal(g.priorityBossTarget(400),b);b._gmk.cur={id:'dive'};assert.equal(g.priorityBossTarget(400),b);}
// Sky Dive: walking cannot leave the circle at base speed, so the hint must name the Dash
assert(/dash/i.test(L.BOSS_GMK_TEXT.dive[1]));
// Giant Snowball: a small ball bounces off the boss, only a wall bounce after `arm` seconds can win
for(let k=0;k<20;k++){const x=run(3,(g,b,q,dt)=>{const a=k*.31+q.t*2;go(g,b.x+Math.cos(a)*230,b.y+Math.sin(a)*230,dt);});let q=x.t-x.first;if(x.r==='win')assert(q>=L.GMK.snow.arm-.05,'no instant win: '+q);}
console.log('boss gimmicks ok');
