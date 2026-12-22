// v8.3.176 owner 22 Dec: permanent Gear Jewels (6 gear-slot sockets, Lv1–3, fuse 3, max 2 of a kind, after Chapter 2) + easier Rift stones + A41 audio
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');const R=__dirname+'/../',s=fs.readFileSync(R+'game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
let cleared=10;const cur={transmute:25};
const Save={data:{sugar:1200,sideGates:{jewels:{dmgMul:[-1,'x',2.5],bogus:[9]},sockets:{ring:{k:'nope',l:1},hat:{k:'armor',l:1}}}},save(){},currency:k=>cur[k]||0,spendCurrency(k,n){cur[k]-=n;},spend(n){this.data.sugar-=n;}};
const env={Save,Math:Object.create(Math),storyCleared:()=>cleared};
const src=s.slice(s.indexOf('const RIFT_HUNTERS='),s.indexOf('function delveLoot('));
const X=vm.runInNewContext(src+'\nclass Scene{'+['grantJewels','crackCleared'].map(method).join('\n')+'};({Scene,sideWallet,sideMod,jewelOpen,jewelMod,jewelAdd,jewelSocket,jewelFuse,jewelReady,applyGearJewels,CRACK_JEWELS,JEWEL_SHORT,JEWEL_SLOTS})',env);
const w=X.sideWallet();
// damaged or old saves
assert.deepEqual([...w.jewels.dmgMul],[0,0,0]);assert.equal(w.sockets.ring,null);assert.equal(Object.keys(X.JEWEL_SHORT).length,10);assert(X.CRACK_JEWELS.every(m=>X.JEWEL_SHORT[m[1]]));
// level values
assert.equal(X.jewelMod('dmgMul',1)[0],'Damage +2%');assert.equal(X.jewelMod('dmgMul',2)[0],'Damage +3%');assert.equal(X.jewelMod('dmgMul',3)[2],.04);assert.equal(X.jewelMod('xpMul',1)[0],'XP +2.5%');assert.equal(X.jewelMod('dmgMul',4),null);
// unlock
cleared=9;assert.equal(X.jewelOpen(),false);const sc=Object.assign(new X.Scene(),{player:{x:0,y:0},time:{delayedCall:(t,f)=>f()},showBanner(t){this.b=t;}});sc.crackCleared();assert.equal(X.jewelReady(),false);assert.equal(sc.b,undefined);
cleared=10;assert.equal(X.jewelReady(),false);env.Math.random=()=>0;sc.crackCleared();assert.equal(w.jewels.dmgMul[0],1);assert(sc.b.includes('Damage +2%'));assert(X.jewelReady());
assert.equal(sc.grantJewels(2).length,2);assert.equal(w.jewels.dmgMul[0],3);
// fuse: 3 + 10 Cream + 500 Sugar, only when all are there
assert(X.jewelFuse('dmgMul',1));assert.deepEqual([...w.jewels.dmgMul],[0,1,0]);assert.deepEqual([cur.transmute,Save.data.sugar],[15,700]);
assert(!X.jewelFuse('dmgMul',1));X.jewelAdd('dmgMul',1,3);cur.transmute=9;assert(!X.jewelFuse('dmgMul',1));cur.transmute=10;Save.data.sugar=499;assert(!X.jewelFuse('dmgMul',1));assert.equal(w.jewels.dmgMul[0],3);
X.jewelAdd('armor',3,3);Save.data.sugar=9999;assert(!X.jewelFuse('armor',3),'Lv3 is the top');
// sockets: max 2 of a kind (any level), swap and remove give the old jewel back
assert(X.jewelSocket('ring','dmgMul',1));assert(X.jewelSocket('weapon','dmgMul',2));assert(!X.jewelSocket('boots','dmgMul',1),'third of a kind');assert(!X.jewelSocket('hat','armor',3));assert(!X.jewelSocket('ring','dmgMul',1),'same jewel');
assert(X.jewelSocket('ring','armor',3));assert.equal(w.jewels.dmgMul[0],3);assert(X.jewelSocket('ring',null));assert(!X.jewelSocket('ring',null));assert.equal(w.jewels.armor[2],3);
assert(!X.jewelSocket('ring','critMul',1),'not owned');assert(X.jewelSocket('ring','armor',3));
const p={dmgMul:1,armor:0},marks=[];X.applyGearJewels(p,m=>marks.push(m));assert.equal(p.dmgMul,1.03);assert.equal(p.armor,1);assert.equal(marks.length,2);
const total=()=>X.CRACK_JEWELS.map(m=>w.jewels[m[1]]).flat().reduce((a,b)=>a+b,0)+X.JEWEL_SLOTS.filter(k=>w.sockets[k]).length;const t0=total();JSON.parse(JSON.stringify(w));X.sideWallet();assert.equal(total(),t0,'reading the wallet keeps every jewel');
// a multiplier that was never set starts at ×1 (Grudge XP mark used to cut the shown Power by about 28%)
const q={};X.sideMod(q,['XP +5%','xpMul',.05]);assert.equal(q.xpMul,1.05);
// both stat paths count jewels, both sources pay
assert(s.includes("applyGearJewels(p,mark);")&&method('applyMeta').includes('applyGearJewels(p);'));assert(method('gatePayout').includes('this.grantJewels?.(JEWEL_GATE)'));assert(method('buildSeedPage').includes('this.buildJewelPage(T,cell,y,w)'));
// A41 audio
const M=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a41/MANIFEST.json','utf8')),P=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a41/PROMPTS.json','utf8'));assert.equal(M.length,6);assert.equal(P.length,18);assert(P.every(r=>/^ElevenLabs /.test(r.provider)));
for(const m of M){const b=fs.readFileSync(R+m.file);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),m.sha256,m.key);assert(s.includes(`${m.key}: '${m.file}'`),m.key);}
assert(method('gateSetupRun').includes("+'_open',.5,1)")&&method('gateBossSetup').includes("+'_boss',.55,2)"));
console.log('gear-jewel-83176: ok');
