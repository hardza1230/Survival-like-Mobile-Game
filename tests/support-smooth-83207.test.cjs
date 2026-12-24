// v8.3.207 owner 24 Dec: Support moves smoothly (feet line, 3-beat combo, damage on the strike frame) and each hero picks its own targets
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'(')+1,tail=s.slice(at+1),next=/\n  (?:[A-Za-z_]\w*\([^\n]*\)\s*\{|\/\*)/.exec(tail);assert(at>0&&next,name);return s.slice(at,at+1+next.index);}
const cfg=s.slice(s.indexOf('const SUPPORT_BOT=true,'),s.indexOf('const SUPPORT_BOT_FX={'));
const K=vm.runInNewContext('const SUPPORT_FIGHT_POW=.4;'+cfg+'class K{'+['mainDps','supportBotTick','supportBotValid','supportBotTarget','supportBotAnim','supportBotFit','supportBotSwing','supportBotSwingTick','supportBotSpring'].map(method).join('\n')+'};K',{Math,Infinity});
const C=vm.runInNewContext(cfg+'({SUPPORT_CHAIN,SUPPORT_CHAIN_SEC,SUPPORT_ROLE,SUPPORT_FOOT,SUPPORT_STRIKE})');
const near=(a,b)=>Math.abs(a-b)<1e-9,sum=k=>C.SUPPORT_CHAIN.reduce((a,c)=>a+c[k],0);
assert(near(sum('share'),1)&&near(sum('gap'),C.SUPPORT_CHAIN_SEC)&&C.SUPPORT_CHAIN_SEC===1.5,'same total damage per second as before');
assert(C.SUPPORT_CHAIN.every(c=>c.hit>0&&c.hit<c.dur&&c.dur<c.gap),'swing fits in its gap');
const foe=(x,y,o)=>Object.assign({x,y,hp:100,active:true},o);
const mk=foes=>{ const k=new K(),hits=[]; Object.assign(k,{elapsed:0,state:'play',player:{x:0,y:0},_dpsW:800,_dpsT:0,enemies:{children:{iterate:f=>foes.forEach(f)}},supportBotHit:(F,e,d,X,fin)=>hits.push([k.elapsed,e,d,fin])});
  Object.defineProperty(k,'_dpsT',{get:()=>k.elapsed}); return {k,hits}; };
const spr=()=>({x:0,y:0,active:true,type:'Text',setDepth(){},setFlipX(v){this.flipX=v;}});
// roles
{ const boss=foe(200,0,{isBoss:true}),el=foe(150,0,{isElite:true}),a=foe(20,0),weak=foe(-120,0,{hp:5}),pack=[foe(0,180),foe(20,190),foe(-20,190),foe(0,205)],far=foe(700,0,{isBoss:true}),safe=foe(30,0,{isBoss:true,_phaseInvuln:1});
  const {k}=mk([a,el,boss,weak,...pack,far,safe]),sp={x:60,y:0},T=(id,cur)=>k.supportBotTarget(sp,k.player,id,cur);
  assert.equal(T('momo'),boss); assert.equal(T('sesame'),boss); boss.active=false; assert.equal(T('momo'),el,'then Elite');
  assert(pack.includes(T('mint'))&&pack.includes(T('taro')),'thickest group'); assert.equal(T('cocoa'),a,'closest to the player'); assert.equal(T('yuzu'),weak,'lowest HP'); }
// 6 s of fighting: full 40% dps, 1-1-2 beat, damage after the wind-up, steady target
{ const t1=foe(120,0),t2=foe(-125,0),{k,hits}=mk([t1,t2]),F={sp:spr(),id:'mint',side:1,until:99,cd:0,alive:()=>true}; let sw=0,last=null;
  for(let i=0;i<360;i++){ k.elapsed+=1/60; k.supportBotTick(F,1/60); if(last&&F.tg!==last)sw++; last=F.tg; }
  const dealt=hits.reduce((a,h)=>a+h[2],0); assert(Math.abs(dealt/(100*.4*6)-1)<.12,'dps kept: '+dealt);
  assert(near(hits[2][2],hits[0][2]*2)&&hits[2][3]===true&&!hits[0][3],'third beat is the finisher'); assert(hits[0][0]>=.14,'damage on the strike frame'); assert(sw<=1,'keeps its target: '+sw); }
// target dies during the wind-up: the hit goes to a neighbour instead of being lost
{ const t1=foe(100,0),t2=foe(110,10),{k,hits}=mk([t1,t2]),F={sp:spr(),id:'momo',side:1,until:99,cd:0}; k.elapsed=.02; k.supportBotTick(F,.02); assert(F.sw); F.sw.e.active=false; for(let i=0;i<10;i++){ k.elapsed+=.02; k.supportBotTick(F,.02); } assert.equal(hits.length,1); assert(hits[0][1].active); }
// feet: every sheet puts its own feet on the ground point
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame']){ assert(C.SUPPORT_ROLE[h]&&C.SUPPORT_STRIKE[h]>0&&C.SUPPORT_FOOT[h].length===3,h);
  const {k}=mk([]),o={}; k.textures={getFrame:()=>({height:128})}; const F={id:h,h:76,sp:{setScale(v){o.s=v;},setOrigin(x,y){o.y=y;}}}; for(const i of [0,1,2]){ k.supportBotFit(F,'x',i); assert(near(o.y,1-C.SUPPORT_FOOT[h][i]/128)); } }
assert(!method('supportBotHit').includes('targets:sp')&&s.includes('กระโดดออกแทนการจางหาย'));
console.log('support-smooth-83207 ok');
