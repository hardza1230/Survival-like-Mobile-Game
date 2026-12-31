// v8.3.265: C1-1 ranged mix, wave waits for the next room, boss last words
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),R=f=>fs.readFileSync(f,'utf8');
const map=R('src/29-game-story-map.js'),feel=R('src/29-game-feel.js'),run=R('src/23-game-run-waves.js'),mis=R('src/24-game-missions.js'),st=R('src/10-stages-bosses-story.js');
const one=(s,n)=>{ const m=s.split('\n').find(l=>l.startsWith('  '+n+'(')); assert(m,n); return m.replace(/\/\*.*?\*\//g,'').trim().replace(/,$/,''); };
const TAU=Math.PI*2,near=(S,x,y,m=0)=>{ let b=null; for(const q of S.parts){ const P=q.pts[0],r=q.r-m,d=Math.hypot(x-P[0],y-P[1]); if(d<=r)return null; const o=d-r; if(!b||o<b.o)b={o,x:P[0]+(x-P[0])/d*r,y:P[1]+(y-P[1])/d*r}; } return b; };
// 1 · ranged share
const C=vm.runInNewContext(map.match(/const C11_RANGED=[^\n]+/)[0]+';({C11_RANGED,C11_WALL,C11_FINAL})',{});
const share=L=>L.filter(t=>t==='acid'||t==='shooter').length/L.length; assert.equal(share(C.C11_WALL),.1); assert(Math.abs(share(C.C11_FINAL)-.08)<.01); assert.equal(C.C11_RANGED,2);
assert.equal((run.match(/types:si===0\?\['basic'\]/g)||[]).length,2,'waves 1 and 3 melee only');
const G=vm.runInNewContext('({'+['c11Melee','smapWalking','smapWalkTick','smapRoomOut','smapRoomPt','smapNoRecycle','smapSpawn'].map(n=>one(map,n)).join(',')+'})',{dreamNear:near,dreamRoute:()=>null,inMapPt:(x,y)=>[x,y],TAU,Math,C11_RANGED:2});
const foes=[]; Object.assign(G,{stageIndex:0,mode:'wave',waveIndex:3,enemies:{children:{iterate:f=>foes.forEach(f)},countActive:()=>foes.length}});
assert.equal(G.c11Melee('shooter'),'shooter'); foes.push({active:true,acid:true},{active:true,shooter:true}); assert.equal(G.c11Melee('acid'),'basic'); assert.equal(G.c11Melee('tank'),'tank');
G.stageIndex=1; assert.equal(G.c11Melee('shooter'),'shooter','C1-1 only'); G.stageIndex=0; foes.length=0; G.waveIndex=1; assert.equal(G.c11Melee('shooter'),'basic','waves 1–3 have none');
// 2 · walking to the next room: nothing spawns, then the opening pack comes in that room
const rooms=[{pts:[[0,0]],r:400,x:0,y:0},{pts:[[1200,0]],r:400,x:1200,y:0}]; let rings=[],txt='';
Object.assign(G,{state:'play',maxLive:20,player:{x:0,y:0},timeTxt:{setText:t=>txt=t},spawnWaveRing:n=>rings.push(n),_smap:{rooms,ph:1,seen:[true],S:{parts:[...rooms,{pts:[[600,0]],r:260}]},names:['A','Nursery'],fill:true}});
assert.equal(G.smapWalkTick(),true); assert.equal(txt,'Next: Nursery'); assert.equal(rings.length,0); assert.equal(G.smapNoRecycle(),true);
for(let i=0;i<60;i++){ const q=G.smapSpawn(i); assert(!near({parts:[rooms[1]]},q.x,q.y,0),'spawn stays in the new room'); }
G.player.x=1000; G._smap.seen[1]=true; G._smap.inRoom=true; G.chapterCombatPhase=()=>'recovery'; assert.equal(G.smapWalkTick(),false); assert.equal(rings.length,0,'the rest after the miniboss stays quiet'); G.chapterCombatPhase=()=>'escalation'; assert.equal(G.smapWalkTick(),false); assert.deepEqual(rings,[11]); G.smapWalkTick(); assert.equal(rings.length,1,'pack once'); assert.equal(G.smapNoRecycle(),false);
for(let i=0;i<60;i++){ const q=G.smapSpawn(i); assert(!near({parts:[rooms[1]]},q.x,q.y,0)); } const p=G.smapRoomPt(1); assert(Math.abs(p.distance-Math.hypot(p.x-1000,p.y))<1e-6);
G.mode='mini'; assert.equal(G.smapWalking(),false); assert.equal(G.smapRoomOut(0,0),false); G._smap=null; assert.equal(G.smapWalkTick(),false); assert.equal(G.smapRoomPt(1),null);
assert(mis.indexOf('if(this.smapWalkTick?.())return;')<mis.indexOf('this.waveTimer-=dt;   /* v8.3.107'),'timer after the hold'); assert(mis.includes('if(this.smapWalking?.())return true;'));
// 3 · boss last words: every story boss has a voiced line; the comic does not repeat it
const cat=JSON.parse(R('game.js').match(/const A07_CATALOG = (\{[^\n]+\});/)[1]),F=vm.runInNewContext('('+feel.match(/farewell:(\{[^}]+\})/)[1]+')',{});
for(let i=1;i<=15;i++){ const k='vo_b'+String(i).padStart(2,'0')+'_release'; assert(cat[k].duration+F.tail<=F.max,k+' fits'); assert(fs.existsSync(cat[k].url)); }
const trim=vm.runInNewContext('('+st.match(/function bossSpokeTrim[^\n]+/)[0]+')',{});
let t=trim({v61:true,shots:[{cap:'a'},{cap:'b',L:[]},{cap:'“bye”',L:[['freed']]},{cap:'c'}]}); assert.deepEqual([...t.shots.map(s=>s.cap)],['a','b','c']); assert.equal(t.shots[1].L[0][0],'freed');
t=trim({v61:true,shots:[{cap:'a'},{cap:'b',L:[]},{cap:'“bye”\nThe root withers.',L:[]},{cap:'c'}]}); assert.equal(t.shots[2].cap,'The root withers.'); const o={v61:true,shots:[{cap:'a'},{cap:'b'}]}; assert.equal(trim(o),o);
console.log('Next room: C1-1 ranged mix and cap, wave waits for the next room, boss last words passed');
