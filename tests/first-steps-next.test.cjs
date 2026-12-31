// C1-1 first steps: the first pack comes from one side on Easy, and Ruby-Fang Guard is open to hits after a dodged charge
const fs=require('fs'),assert=require('assert'),vm=require('vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  (?:\/\*|[A-Za-z_$][\w$]*\()/g;r.lastIndex=i+4;return src.slice(i,r.exec(src).index);};
const line=k=>new RegExp('const [^\\n]*'+k+'=[^\\n]*').exec(src)[0];
const G=vm.runInNewContext('const TAU=Math.PI*2;'+line('SIT_FIRST_ID')+`
const SIT_POOL=[{id:'ambush',name:'Ambush',pattern:'Ambush',hint:'ring'}],STAGES=[{miniAt:2}],Phaser={Utils:{Array:{GetRandom:a=>a[0]}}};
(class{${['chapterCombatFormation','rollCombatSituation','guardCharge','royalGuardAttack'].map(m).join('')}})`,{Math});
const deg=p=>Math.abs(Math.atan2(p.y,p.x)*180/Math.PI);
{ const g=new G(); g.stageIndex=0; g.stageDiff=1; const s=g.rollCombatSituation({},0); assert.equal(s.id,'ambush'); assert.equal(s.name,'First Pack');
  const a=g.chapterCombatFormation('Ambush',5,300,s.arc); assert.equal(a.length,5); assert.ok(a.every(p=>deg(p)<=50),'one side only');
  g.stageDiff=2; const t=g.rollCombatSituation({},0); assert.equal(t.name,'Ambush'); assert.ok(!t.arc); assert.ok(g.chapterCombatFormation('Ambush',5,300,t.arc).some(p=>deg(p)>120),'Medium and Hard still surround'); }
const run=bump=>{ const q=[],g=new G(),b={active:true,hp:9,phase2:false,setVelocity(){}}; Object.assign(g,{boss:b,_bossEpoch:7,player:{x:0,y:0},haz:0,tele:0,teleMs:x=>x+200,chargeTelegraph(){this.tele++;},spawnHazard(){this.haz++;},floatText(){},showBanner(){},time:{delayedCall:(ms,f)=>q.push([ms,f])}});
  g.royalGuardAttack(b); assert.equal(g.tele,1,'the charge always comes first'); assert.ok(b._comboLock); assert.equal(b._gmkHold,7,'stands still while it aims'); assert.equal(q[0][0],1199); q.shift()[1](); assert.ok(!b._gmkHold); assert.equal(q[0][0],1820,'1.2 s warning + the dash'); b._bump=bump; q.shift()[1](); return {g,b,q}; };
{ const {g,b,q}=run(0); assert.ok(b._tired&&b._gmkHold===7&&!b._comboLock,'missed = dizzy'); assert.equal(q[0][0],2000); assert.ok(b.atkCd>2); q.shift()[1](); assert.ok(!b._tired&&!b._gmkHold); g.royalGuardAttack(b); assert.equal(g.haz,1); g.royalGuardAttack(b); assert.equal(g.tele,2,'charge and slam take turns'); }
{ const {b,q}=run(1); assert.ok(!b._tired&&!q.length,'hit you = no opening'); }
{ const {b,q,g}=run(0); g._bossEpoch=8; b._tired=false; q.shift()[1](); assert.ok(!b._tired); }
assert.ok(src.includes('if(e._tired&&e.royalGuard&&!e.isBoss&&!this._rawPctHit)amount*=QUEEN_TIRED_DMG')&&m('touchEnemy').includes('if(bigTouch)e._bump=1;')&&src.includes('e._tired=false;e._gmkHold=0;'));
// owner: 0.4 s safe after a hit in C1-1 only, 0.2 s in every other Story stage and in dreams
{ const S=vm.runInNewContext(/const HURT_SAFE_C11[^\n]*/.exec(src)[0]+'\nconst HURT_SAFE=.2;(class{'+m('hurtSafe')+'})'),at=o=>Object.assign(new S(),o).hurtSafe();
  assert.equal(at({stageIndex:0,_v83Run:true}),.4); for(let i=1;i<15;i++)assert.equal(at({stageIndex:i,_v83Run:true}),.2,'stage '+i); assert.equal(at({stageIndex:0,_v83Run:false,_dream:{}}),.2);
  assert.equal(m('hurtPlayer').split('this.hurtSafe?.()??HURT_SAFE').length,5); assert.ok(m('touchEnemy').includes('this.hurtSafe?.()??HURT_SAFE')); }
console.log('first pack and first miniboss ok');
