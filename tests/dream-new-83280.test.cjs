/* v8.3.280 ฝันใหม่ 3 แห่ง (ใบ 131) + วัตถุดิบบอส (ใบ 134) */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),R=__dirname+'/../',J=x=>JSON.parse(JSON.stringify(x));
const data=fs.readFileSync(R+'src/12-dream.js','utf8'),boss=fs.readFileSync(R+'src/29-game-dream-bosses.js','utf8'),src=fs.readFileSync(R+'game.js','utf8');
const names=['DREAM_LIST','DREAM_RULES','DREAM_LOOK','DREAM_HOT','DREAM_HUSH','DREAM_LEFT','DREAM_MATS','DREAM_KIT_ART','dreamMatN','dreamMatCap','dreamMatFor','dreamMatNext','dreamMatUse','dreamLocked','dreamData'];
const items={}; const ctx={Save:{data:{},save(){},gearItem:u=>items[u]},Math,console}; vm.createContext(ctx); vm.runInContext(data+'\n;globalThis.D={'+names.join(',')+'};',ctx); const D=ctx.D;
// ล็อกตาม Dream Level 3 / 5 / 8
const kit=D.DREAM_LIST.filter(d=>d.kit); assert.deepStrictEqual(J(kit.map(d=>[d.id,d.need])),[['banquet',3],['lullaby',5],['hollow',8]]); assert(!D.DREAM_LIST.some(d=>d.soon)); assert(D.dreamLocked(kit[0],{max:2})&&!D.dreamLocked(kit[0],{max:3})&&!D.dreamLocked(D.DREAM_LIST[0],{max:1}));
for(const d of kit){ assert(D.DREAM_LOOK[d.id]?.sheet&&D.DREAM_RULES[d.rules[0]],d.id); for(const k of [d.art,d.floor,D.DREAM_LOOK[d.id].sheet,...D.DREAM_KIT_ART[d.kit]]){ const m=src.match(new RegExp(k+":(?:'|\\{url:')(assets/art/dream131/[^']+)")); assert(m&&fs.existsSync(R+m[1]),k); } assert(boss.includes('dk_'+d.kit+'(')); }
for(const m of D.DREAM_MATS)assert(fs.existsSync(R+'assets/art/boss_materials134/'+m.art+'.webp')); assert.deepStrictEqual(J(D.DREAM_MATS.flatMap(m=>m.slots)).sort(),['amulet','armor','boots','gloves','ring','weapon']);
// กติกาตามที่เจ้าของเลือก
assert.deepStrictEqual([D.DREAM_HOT.every,D.DREAM_HOT.wait,D.DREAM_HOT.heal,D.DREAM_HOT.dmg,D.DREAM_HOT.sec],[25,8,.15,.25,10]); assert.deepStrictEqual([D.DREAM_HUSH.every,D.DREAM_HUSH.slow,D.DREAM_HUSH.fast,D.DREAM_HUSH.sec],[12,.65,1.4,3]); assert.deepStrictEqual(J(D.DREAM_LEFT),{sec:8,max:30});
// 1/2/3 ชิ้น · เพดานตามระดับสูงสุดที่ชนะ
assert.deepStrictEqual([1,2,3,4,5,6,7,8].map(D.dreamMatN),[1,1,1,2,2,2,3,3]); assert.deepStrictEqual([{}, {1:1},{1:1,4:1},{8:1}].map(f=>D.dreamMatCap({first:f})),[0,69,81,97]);
items.a={uid:'a',slot:'weapon',grade:'epic',itemLevel:66}; items.s={uid:'s',slot:'weapon',grade:'start',itemLevel:1}; ctx.Save.data={dream:{max:5,first:{1:1},mats:{hornet:7},pick:-3}}; let q=D.dreamData(); assert.strictEqual(q.pick,0);
assert.strictEqual(D.dreamMatUse('s'),0); assert.strictEqual(D.dreamMatUse('a'),69,'stops at the cap'); assert.strictEqual(q.mats.hornet,4); assert.strictEqual(D.dreamMatUse('a'),0,'at the cap uses nothing'); assert.strictEqual(q.mats.hornet,4); q.first[4]=1; assert.strictEqual(D.dreamMatUse('a'),74); assert.strictEqual(q.mats.hornet,1); assert.strictEqual(D.dreamMatUse('a'),0,'needs 3');
// เลือกวัตถุดิบ + Leftovers
const c2=Object.assign(ctx,{Sfx:{},Game:function(){}}); vm.runInContext(boss,c2); const g=Object.create(ctx.Game.prototype); q.pick=1; assert(g.dreamPickMat('bud')&&q.mats.bud===1&&q.pick===0&&!g.dreamPickMat('bud'));
const orb=b=>({active:true,_born:b,x:0,y:0,body:{},setActive(v){this.active=v;return this;},setVisible(){return this;}}),os=[...Array(40)].map(()=>orb(0)),fresh=orb(95); Object.assign(g,{elapsed:100,_dream:{S:{},rule:'left',leftT:0,left:0},orbs:{children:{iterate:f=>[...os,fresh].forEach(f)}}}); for(let i=0;i<12;i++)g.dreamRuleTick2(.3); assert.strictEqual(g._dream.left,30); assert(fresh.active); assert.strictEqual(os.filter(o=>!o.active).length,30);
g._dream={S:{boss:true},rule:'left',leftT:0,left:0}; g.dreamRuleTick2(1); assert.strictEqual(g._dream.left,0,'no eating in the boss arena');
assert(src.includes("_dream?.def?.kit){ this.dreamKitThink(b); return; }")&&src.includes("gate=e.phase2?null:.5;")&&src.includes("o._vac=false; o._born=this.elapsed||0;"));
console.log('dream-new-83280 ok');
