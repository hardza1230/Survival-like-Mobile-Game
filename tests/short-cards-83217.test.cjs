// v8.3.217 owner: Mutation / Evolution cards = short bullet lines; Shrinking Arena darkens outside the ring while the player is out.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(n){const at=s.indexOf('\n  '+n+'(')+1,tail=s.slice(at+1),nx=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>0&&nx,n);return s.slice(at,at+1+nx.index);}
const at=s.indexOf('const CARD_SHORT={'),end=s.indexOf('\n',s.indexOf('function cardShortLines('));const C={};vm.createContext(C);vm.runInContext(s.slice(at,end).replace('const CARD_SHORT','var CARD_SHORT'),C);
for(const [h,T] of Object.entries(C.CARD_SHORT))for(const [k,L] of Object.entries(T)){assert(L.length>=1&&L.length<=3,h+' '+k);for(const t of L)assert(t.length<=29,t);assert.equal(new Set(L).size,L.length,k);}
const has=(h,p,ids)=>{for(const id of ids)assert(C.cardShortLines(h,p,id),h+'/'+p+'/'+id);};
for(const p of ['sniper','shotgun','ricochet'])has('momo',p,['evo','ricochet','fan']);
for(const p of ['barrage','glacier','pierce'])has('mint',p,['evo','blizzard','permafrost']);
for(const p of ['storm','smite','tempest'])has('taro',p,['evo','chainlord','stormcaller']);
has('cocoa','brawler',['evo','rush','napalm','ricochet']);has('cocoa','titan',['evo','breaker','bloodpact','quakestun']);has('cocoa','dashboxer',['evo','counter','afterimage','chainleap']);
for(const p of ['citrusGuardian','zestSwarm','juiceWorkshop'])has('yuzu',p,['evo','parting','pack','second','hardy']);
assert.equal(C.cardShortLines('sesame',null,'x'),null,'no entry = the full text stays');
assert(!s.includes("' · tap again to confirm')"),'the title fits its ribbon');
const calls=[],g={clear(){},setDepth(){return g;},setVisible(v){g.v=v;},fillStyle(c,a){g.a=a;},fillTriangle(){calls.push(1);}};
const X={ARENA_DARK:{inS:2,outS:.5,alpha:.7,reach:2400,depth:1},Math};vm.createContext(X);const o=vm.runInContext('({'+method('arenaDark')+'})',X);o.add={graphics:()=>g};o.camWorld=q=>q;
const A={x:0,y:0,r:200};o.arenaDark(A,1,false);assert.equal(calls.length,0,'inside = nothing drawn');
o.arenaDark(A,1,true);assert(Math.abs(g.a-.35)<1e-9,'half dark after 1s');o.arenaDark(A,5,true);assert(Math.abs(g.a-.7)<1e-9);o.arenaDark(A,.5,false);assert.equal(g.v,false,'bright again within 0.5s');
assert(method('clearChapterArena').includes('dk?.destroy'));
console.log('short cards + arena dark ok');
// owner: card blasts hit a boss / miniboss at most 2 times per second; normal enemies unchanged
const D={MOD_BLAST_BOSS:+s.match(/const MOD_BLAST_BOSS=(\d+)/)[1]};vm.createContext(D);const q=vm.runInContext('({'+method('modBlastOk')+','+method('modDmgMul')+'})',D);assert.equal(D.MOD_BLAST_BOSS,2);
const e={isBoss:true};q.elapsed=5;assert.deepEqual([1,2,3].map(()=>q.modBlastOk(e)),[true,true,false]);q.elapsed=5.9;assert.equal(q.modBlastOk(e),false);q.elapsed=6;assert.equal(q.modBlastOk(e),true);q.elapsed=.1;assert.equal(q.modBlastOk(e),true,'a new run clears old times');
Object.assign(q,{player:{x:0,y:0},dist:()=>0,modList:()=>[{kind:'nthHit',n:1,mul:3.5}],_modBlast:true});assert.equal(q.modDmgMul(e),1,'a blast on a boss is not a Crown Seed hit');assert.equal(q.modDmgMul({}),3.5,'normal enemies unchanged');q._modBlast=false;assert.equal(q.modDmgMul(e),3.5);
assert(s.includes('if(this._modBlast&&(e.isBoss||e.isMini)&&!this.modBlastOk(e))return;'));
console.log('boss blast cap ok');
