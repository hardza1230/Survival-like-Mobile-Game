// v8.3.245: Hornet Queen (C2-3) attack sets + tired window · art 128 standing outfits · art 129 Chapter 3 monsters
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),crypto=require('crypto');
const src=fs.readFileSync('game.js','utf8');
const line=n=>{const a=src.indexOf('  '+n+'(');assert(a>=0,n);const m=/\n  (?:[A-Za-z_]\w*\(|\/\*)/.exec(src.slice(a+3));return src.slice(a,a+3+m.index);};
const consts=/const QUEEN_TIRED=[^\n]+/.exec(src)[0];
const C=vm.runInNewContext(consts+'\n({S:QUEEN_SETS,T:QUEEN_TIRED,D:QUEEN_TIRED_DMG,H:QUEEN_HITSTOP})',{});
assert.equal(C.T,2);assert.equal(C.D,1.25);assert.equal(C.H,60);
const MOVES=['fan','dive','rush','prison','big','swarm','spiral','decree'];
for(const p of [1,2,3]){assert(C.S[p].length>=2);for(const q of C.S[p]){assert.equal(q.length,3);for(const m of q)assert(MOVES.includes(m),m);assert(!q.slice(0,2).includes('big'),'big only ends a set');}}
const G=vm.runInNewContext(consts+'\n(class{'+['queenCombo','queenNext','queenTired','queenSq','bossBigMove'].map(line).join('\n')+'})',{Math,STAGES:[],PERF:{lvl:0}});
const g=new G();Object.assign(g,{stageIndex:7,_bossEpoch:1,state:'play',time:{now:0,delayedCall(){}},tweens:{add(){},killTweensOf(){}},player:{x:999,y:999},dist:()=>999,add:{},camWorld:o=>o,hurtPlayer(){},foeShot(){}});
const b={active:true,isBoss:true,x:0,y:0};
const run=(n)=>{const o=[];for(let i=0;i<n;i++)o.push(g.queenNext(b));return o;};
assert.deepEqual(run(4),['fan','dive','rush','tired'],'first set of phase 1 is fixed');
let last=0;for(let k=0;k<60;k++){const s=b._hq.set;assert.notEqual(s,last,'no set twice in a row');last=s;const o=run(4);assert.equal(o[3],'tired');assert.deepEqual(o.slice(0,3),[...C.S[1][s]]);}
b.phase2=true;assert.equal(g.queenNext(b),'swarm','a new phase opens with its first set');
g._bossEpoch=2;assert.equal(g.queenNext(b),'swarm','a new boss starts clean');
g.queenTired(b);assert(b._tired&&b._bigHold);assert.equal(b._big.t,2);
let t=0;while(g.bossBigMove(b,.1)){t+=.1;assert(t<3);}assert(Math.abs(t-2)<.15);assert(!b._tired&&!b._bigHold);
for(let i=0;i<400;i++)assert.equal(g.bossBigMove(b,.1),false,'red circle no longer runs on a timer for the Queen');
g.stageIndex=6;assert.equal(g.queenNext(b),null,'other bosses unchanged');assert.equal(g.queenCombo({isBoss:true}),false);
assert(src.includes('if(e._tired&&e.isBoss&&!this._rawPctHit)amount*=QUEEN_TIRED_DMG;'));
// art 128 / 129
const H=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
for(const d of ['stand128','late_monsters129']){const m=JSON.parse(fs.readFileSync('assets/incoming/'+d+'/MANIFEST.json'));for(const r of (Array.isArray(m)?m:m.assets)){assert.equal(H('assets/incoming/'+d+'/'+r.file),r.sha256,r.key);if(r.key.startsWith('c35_'))continue;const f='assets/art/'+d+'/'+r.key+'.webp';assert.equal(fs.readFileSync(f).toString('ascii',0,4),'RIFF');assert(src.includes("'"+f+"'"),f);}}
assert(/LAZY_MENU_ART_RE=.*stand128/.test(src));
const mob=vm.runInNewContext(/const C3_MOB_ROLES=[^\n]+\n[^\n]+/.exec(src)[0]+'\n({C3_MOB,C3_MOB_NAMES})',{});
const OLD={basic:26*.82,fast:22*.86,shooter:25*.82,bomber:27*.84,tank:38*.66,siege:38*.72};
for(const r in OLD)assert(Math.abs(mob.C3_MOB[r][0]*mob.C3_MOB[r][1]-OLD[r])<.6,'hitbox unchanged: '+r);
assert.equal(mob.C3_MOB_NAMES.length,4);for(const n of mob.C3_MOB_NAMES)assert.equal(n.length,6);
console.log('queen-combo-83245 PASS');
