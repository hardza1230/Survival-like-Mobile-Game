// v8.3.198 Playstyle cards: one pick per stage at Lv 9 from Chapter 2, six ways to play
const fs=require('fs'),assert=require('assert');
const cfg=fs.readFileSync('src/00-config.js','utf8'),src=fs.readFileSync('src/26-game-cards-attacks.js','utf8');
const a=cfg.indexOf('const PLAYSTYLE_LV='),b=cfg.indexOf('\n];',a)+3,m0=src.indexOf('  psTake(id){'),m1=src.indexOf('  greedClear(){',m0);assert(a>0&&m0>0&&m1>m0);
const {C,N,L,LV,FROM}=new Function('const inMapPt=(x,y)=>[x,y];'+cfg.slice(a,b)+';return{C:class{'+src.slice(m0,m1)+'},N:PS_NUM,L:PLAYSTYLES,LV:PLAYSTYLE_LV,FROM:PLAYSTYLE_FROM}')();
assert.strictEqual(LV,9);assert.strictEqual(FROM,5);assert.strictEqual(L.length,24);for(const c of L)assert(!/[\u0E00-\u0E7F]/.test(c.name+c.headline+c.desc));
const obj=()=>{const o={alive:true};for(const k of ['setOrigin','setDepth','setTint','setDisplaySize','setPosition','setAlpha','setScale','setStrokeStyle'])o[k]=()=>o;o.destroy=()=>{o.alive=false;};return o;};
const foe=(x,y,o={})=>({active:true,hp:100,maxhp:100,x,y,setPosition(X,Y){this.x=X;this.y=Y;},...o});
const mk=(id,foes=[])=>{const s=new C();Object.assign(s,{state:'play',elapsed:0,player:{x:0,y:0},made:[],booms:[],hits:[],dist:(x,y,u,v)=>Math.hypot(x-u,y-v),relicDmg:m=>m*10,camWorld:o=>o,basicAttackInfo:()=>({skill:'sprinkle'}),
  enemies:{children:{iterate:f=>foes.forEach(f)}},explodeAt(x,y,r,d){this.booms.push([x,y,r,d]);},damage(e,d){this.hits.push([e,d,!!this._rawPctHit]);this.psOnHit(e,d);}});
  const t=()=>{const o=obj();s.made.push(o);return o;};s.add={text:t,image:t,circle:t};s.psTake(id);return s;};
const run=(s,sec,vx=0)=>{for(let i=0;i<Math.round(sec*60);i++){s.elapsed+=1/60;s.player.x+=vx/60;s.psTick(1/60);}};
let s=mk('steady');run(s,.5,200);assert.strictEqual(s.psDmgMul(),.85);run(s,.5);assert.strictEqual(s.psDmgMul(),1);run(s,.6);assert.strictEqual(s.psDmgMul(),1.5);run(s,.1,200);assert.strictEqual(s.psDmgMul(),.85);
s=mk('runner');run(s,4.1,200);assert.strictEqual(s.booms.length,2);assert.strictEqual(s.booms[0][2],N.runR);s.player.x+=900;s.psTick(1/60);assert.strictEqual(s.booms.length,2,'a teleport is not running');
{const F=[foe(200,0),foe(0,-150),foe(500,0),foe(100,0,{isBoss:true}),foe(120,0,{isMini:true})];s=mk('gather',F);s.psOnDash();run(s,.4,300);assert(Math.hypot(F[0].x,F[0].y)<45&&Math.hypot(F[1].x,F[1].y)<45);assert.strictEqual(F[2].x,500);assert.strictEqual(F[3].x,100);assert.strictEqual(F[4].x,120);assert.strictEqual(s._psS.pull,null);}
s=mk('plates');assert.strictEqual(s.psRate('sprinkle'),1);for(let i=0;i<12;i++)s.psOnKill(foe(0,0));assert.strictEqual(s._psS.plates.length,3);run(s,.1);assert.strictEqual(s._psS.plates.length,0);assert(Math.abs(s.psRate('sprinkle')-1/1.4)<1e-9);assert.strictEqual(s.psRate('other'),1);run(s,4);assert.strictEqual(s.psRate('sprinkle'),1);
for(let i=0;i<8;i++)s.psOnKill(foe(0,0));run(s,.1);assert.strictEqual(s._psS.got,2);run(s,5.1);assert.strictEqual(s._psS.got,0,'five second window');for(let i=0;i<80;i++)s.psOnKill(foe(900,0));assert.strictEqual(s._psS.plates.length,N.plateMax);run(s,6.1);assert.strictEqual(s._psS.plates.length,0);assert(s.made.every(o=>!o.alive),'plates cleaned up');
{const F=[foe(0,0),foe(30,0),foe(60,0),foe(-40,0),foe(80,0),foe(300,0)];s=mk('big',F);assert.strictEqual(s.psRate('sprinkle'),2);s.damage(F[0],50);assert.strictEqual(s.hits.length,4,'three neighbours, no chain');assert(s.hits.slice(1).every(h=>h[1]===50&&h[2]));assert(!s._rawPctHit&&!s._psBusy);for(let i=0;i<30;i++)s.psOnHit(F[0],50);assert(s.hits.length<=1+8*3);}
s=mk('bomb');run(s,10.9);assert.strictEqual(s.booms.length,0);run(s,.2);assert.strictEqual(s.booms.length,1);assert.strictEqual(s.booms[0][2],150);run(s,5.2);assert(s._psS.bomb);s.psClear();assert(s.made.every(o=>!o.alive));assert.strictEqual(s._ps,null);assert.strictEqual(s.psRate('sprinkle'),1);assert.strictEqual(s.psDmgMul(),1);
assert(/!noSpecial&&typeof PLAYSTYLES!=='undefined'&&!this\._ps&&!this\._inTutorial&&\(this\.level\|\|1\)>=PLAYSTYLE_LV&&\(this\.stageIndex\|\|0\)>=PLAYSTYLE_FROM/.test(src));
assert(/resetRelics\(\)\{[^\n]*\n\s*this\.psClear\?\.\(\)/.test(src),'cleared with the run');
console.log('playstyle-83198: PASS');
