// v8.3.244 owner: 18 more Playstyle cards with the agreed numbers, and a card to skip them
const fs=require('fs'),assert=require('assert');
const cfg=fs.readFileSync('src/00-config.js','utf8'),src=fs.readFileSync('src/26-game-cards-attacks.js','utf8');
const a=cfg.indexOf('const PLAYSTYLE_LV='),b=cfg.indexOf('\n];',a)+3,m0=src.indexOf('  psTake(id){'),m1=src.indexOf('  greedClear(){',m0);assert(a>0&&m0>0&&m1>m0);
const {C,N,L,LV,FROM}=new Function('const inMapPt=(x,y)=>[x,y];'+cfg.slice(a,b)+';return{C:class{'+src.slice(m0,m1)+'},N:PS_NUM,L:PLAYSTYLES,LV:PLAYSTYLE_LV,FROM:PLAYSTYLE_FROM}')();
assert.strictEqual(LV,9);assert.strictEqual(FROM,5);assert.strictEqual(L.length,24);for(const c of L)assert(!/[\u0E00-\u0E7F]/.test(c.name+c.headline+c.desc));
const obj=()=>{const o={alive:true};for(const k of ['clear','lineStyle','beginPath','moveTo','lineTo','strokePath','fillStyle','fillPoints','setText','setColor','setVisible','setAngle','setRotation','setOrigin','setDepth','setTint','setDisplaySize','setPosition','setAlpha','setScale','setStrokeStyle'])o[k]=()=>o;o.destroy=()=>{o.alive=false;};return o;};
const foe=(x,y,o={})=>({active:true,hp:100,maxhp:100,x,y,setPosition(X,Y){this.x=X;this.y=Y;},...o});
const mk=(id,foes=[],hero='momo')=>{const s=new C();Object.assign(s,{character:hero,moveDir:{x:1,y:0},floatText(){},applyFreeze(e,t){e.frozen=t;},state:'play',elapsed:0,player:{x:0,y:0,hp:100,maxhp:100},made:[],booms:[],hits:[],dist:(x,y,u,v)=>Math.hypot(x-u,y-v),relicDmg:m=>m*10,camWorld:o=>o,basicAttackInfo:()=>({skill:'sprinkle'}),
  enemies:{children:{iterate:f=>foes.forEach(f)}},explodeAt(x,y,r,d){this.booms.push([x,y,r,d]);},damage(e,d){this.hits.push([e,d,!!this._rawPctHit]);this.psOnHit(e,d);}});
  const t=()=>{const o=obj();s.made.push(o);return o;};s.add={text:t,image:t,circle:t,graphics:t};s.psTake(id);return s;};
const run=(s,sec,vx=0)=>{for(let i=0;i<Math.round(sec*60);i++){s.elapsed+=1/60;s.player.x+=vx/60;s.psTick(1/60);}};

const near=(a,b,m)=>assert(Math.abs(a-b)<1e-6,(m||'')+' '+a+' vs '+b),clean=s=>{s.psClear();assert(s.made.every(o=>!o.alive),'objects freed');assert.strictEqual(s.psDmgMul(),1);};
let s=mk('spill');for(let i=0;i<80;i++)s.psOnKill(foe(0,0));near(s.psDmgMul(),1.6);s.psHurt();near(s.psDmgMul(),1);run(s,.1);clean(s);
{const a=foe(30,0),b=foe(300,0);s=mk('slice',[a,b]);s.psOnDash();run(s,.9);assert.strictEqual(s.hits.length,0);run(s,.3);assert.deepStrictEqual(s.hits.map(h=>[h[0]===a,h[1]]),[[true,30]]);clean(s);}
{const a=foe(100,0,{_taroSpawnId:4});s=mk('picky',[a]);run(s,.1);assert(s._psS.mark&&s._psS.mark.e===a);s.psOnKill(foe(0,0));assert.strictEqual(s.psRate('sprinkle'),1);s.psOnKill(a);near(s.psRate('sprinkle'),1/1.5);a.active=false;run(s,4.1);assert.strictEqual(s.psRate('sprinkle'),1);clean(s);}
s=mk('boil');run(s,1);near(s.psDmgMul(),.8);run(s,7.2);near(s.psDmgMul(),1.8);run(s,5);near(s.psDmgMul(),.8);clean(s);
s=mk('jar');for(let i=0;i<29;i++)s.psOrb();s.psOnDash();run(s,.5);assert.strictEqual(s.booms.length,0);s.psOrb();s.psOnDash();run(s,.5);assert.deepStrictEqual(s.booms[0].slice(2),[150,50]);assert.strictEqual(s._psS.n,0);clean(s);
s=mk('table');run(s,.1);near(s.psDmgMul(),1.6);s.player.x=400;run(s,.1);near(s.psDmgMul(),1);const t0=s._psS.tab;run(s,12.1);assert(s._psS.tab!==t0,'moves every 12s');clean(s);
{const inn=foe(0,0),out=foe(300,0),R=80;s=mk('salt',[inn,out]);s.player.x=R;for(let i=0;i<=200;i++){const a=i/180*Math.PI*2;s.player.x=Math.cos(a)*R;s.player.y=Math.sin(a)*R;s.elapsed+=1/60;s.psTick(1/60);}assert.deepStrictEqual(s.hits.map(h=>[h[0]===inn,h[1]]),[[true,40]]);clean(s);
 s=mk('salt',[inn]);for(let i=0;i<400;i++){s.player.x=Math.cos(i/6)*20;s.player.y=Math.sin(i/6)*20;s.elapsed+=1/60;s.psTick(1/60);}assert.strictEqual(s.hits.length,0,'tiny loops do nothing');}
{const a=foe(60,10),b=foe(60,400);s=mk('syrup',[a,b]);run(s,.7,166);near(s.psDmgMul(a),1.25);near(s.psDmgMul(b),1);run(s,20,166);assert(s._psS.pud.length<=N.syrMax);near(s.psDmgMul(a),1);clean(s);}
s=mk('back');run(s,.6,166);near(s.psDmgMul(foe(-500,0)),1.4);near(s.psDmgMul(foe(900,0)),.85);run(s,1);near(s.psDmgMul(foe(-500,0)),1);clean(s);
{const a=foe(9000,0);s=mk('deliver',[a]);s.cameras={main:{worldView:{x:-1e5,y:-1e5,width:2e5,height:2e5}}};run(s,2.1);const J=s._psS.job;assert(J);s.player.x=J.x;s.player.y=J.y;run(s,.05);assert(J.have);s.player.x=J.x;s.player.y=J.y;run(s,.05);assert.deepStrictEqual(s.hits.map(h=>h[1]),[20]);assert(!s._psS.job);run(s,16);assert(s._psS.job);clean(s);}
{const F=[...Array(6)].map((_,i)=>foe(i*70,0,{hp:5}));s=mk('popcorn',F);const d=s.damage;s.damage=function(e,a){d.call(this,e,a);e.hp-=a;if(e.hp<=0&&e.active){e.active=false;this.psOnKill(e);}};near(s.psDmgMul(),.8);F[0].active=false;s.psOnKill(F[0]);run(s,2);assert(F.every(e=>!e.active),'pops chain');for(let i=0;i<99;i++)s.psOnKill(foe(9e3,0));assert(s._psS.pops2.length<=N.popMax);clean(s);}
s=mk('crowd',[...Array(7)].map((_,i)=>foe(i*20,0)));run(s,.3);near(s.psDmgMul(),1.21);clean(s);
{const end=foe(300,0),mid=foe(150,0),off=foe(150,150);s=mk('noodle',[end,mid,off]);run(s,2.1+5);const n=s.hits.length;assert(n>=18&&n<=21&&s.hits.every(h=>h[0]===mid),'20 ticks on the line only: '+n);near(s.hits.reduce((a,h)=>a+h[1],0)/n,3);clean(s);}
{const a=foe(200,0),b=foe(200,20,{isBoss:true});s=mk('chef',[a,b]);run(s,2.5);assert(a._decoyT>0&&!b._decoyT);run(s,4);assert.deepStrictEqual(s.booms[0].slice(2),[150,30]);assert(!s._psS.doll);clean(s);}
{const a=foe(100,0);s=mk('egg',[a]);run(s,2.1);const E=s._psS.egg;assert(E);for(let i=0;i<15;i++)s.psOnKill(foe(E.x,E.y));run(s,.05);assert(s._psS.chick);run(s,15.2);assert(s.hits.length>=15&&!s._psS.chick,'chick '+s.hits.length);run(s,2.2);assert(s._psS.egg);clean(s);}
s=mk('game');near(s.psEliteHp(),1.3);s.psOnKill(foe(0,0));near(s.psDmgMul(),1);for(let i=0;i<20;i++)s.psOnKill(foe(0,0,{isElite:true}));near(s.psDmgMul(),1.4);clean(s);near(s.psEliteHp(),1);
s=mk('crash');near(s.psDashCd(),.5);s.psOnDash();near(s.player.hp,97);for(let i=0;i<60;i++)s.psOnDash();near(s.player.hp,1,'never defeats');s=mk('crash',[],'cocoa');s.psOnDash();near(s.player.hp,98.5);near(s.psDashCd(),.67);
{const real=Math.random;try{for(let k=0;k<4;k++){const a=foe(50,0);s=mk('menu',[a]);s.player.hp=50;Math.random=()=>k/4+.01;run(s,10.05);if(k===0)near(s.psRate('sprinkle'),1/1.4);if(k===1)near(s.psDmgMul(),1.5);if(k===2)near(a.frozen,1.5);if(k===3)near(s.player.hp,55);clean(s);}}finally{Math.random=real;}}
s=mk('steady');s.pendingLvl=1;s.psSkip();assert.strictEqual(s._ps,'none');assert.strictEqual(s.pendingLvl,2,'a normal card replaces it');s.psTick(.1);s.psOnKill(foe(0,0));s.psOnDash();s.psOnHit(foe(0,0),5);s.psHurt();s.psOrb();near(s.psDmgMul(),1);near(s.psRate('x'),1);
const all=fs.readFileSync('game.js','utf8');for(const q of ["name:'No Playstyle'","this.psHurt?.()","this.psOrb?.()","(this.psDashCd?.()||1)","(this.psEliteHp?.()||1)","PS_NUM.syrSlow:1","amount*=this.psDmgMul(e)"])assert(all.includes(q),q);
assert(all.includes("skipBar=portrait&&opts.length>1&&opts[opts.length-1]?.key==='ps_skip'"));for(const c of L)assert(c.headline.length<=30,'headline fits: '+c.headline);
console.log('playstyle-83244: 18 cards + skip PASS');
