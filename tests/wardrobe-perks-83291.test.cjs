const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
// v8.3.291 เจ้าของ: ของแต่งมีพลังต่อชิ้น + ลดราคา ~40% คืนส่วนต่าง
const ctx={Math,Object,localDayKey:()=>'d',dqWeekKey:()=>'w1',Save:{data:{threads:0,settings:{}},save(){},threads(){return this.data.threads|0;},spendThreads(n){if(this.data.threads<n)return false;this.data.threads-=n;return true;}}};
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));vm.createContext(ctx);
vm.runInContext(cut('const IAP_PACKS=','const COS_FIT={')+cut('const STREAK_FREEZE_WEEK=','/* v8.3.85 เจ้าของ: แจ้งเตือน')+';Object.assign(this,{Cos,COSMETICS,SKINS,COS_PERKS,COS_PERK_AT,COS_RETIRED,COS_PRICE_CUT,applyCosPerks,Streak});',ctx);
const {Cos,COSMETICS,SKINS,COS_PERKS,COS_RETIRED,Save,Streak}=ctx,data=o=>Save.data=Object.assign({threads:0},o);
// every piece on sale has exactly one perk; every perk can reach Lv3 and has a cheap piece
const all=[...COSMETICS.filter(c=>!COS_RETIRED.includes(c.slot)),...SKINS.filter(k=>!k.free)],ids=Object.values(COS_PERKS).flatMap(q=>[...q.ids]);
assert.equal(ids.length,all.length); assert.equal(new Set(ids).size,ids.length); for(const c of all)assert(Cos.perkOf(c.id),c.id);
data({}); for(const k in COS_PERKS){ const L=COS_PERKS[k].ids; assert(L.reduce((n,id)=>n+Cos.perkPt(id),0)>=12,k+' can reach Lv3'); assert(L.some(id=>(Cos.item(id)?.price||999)<=120),k+' has a cheap piece'); }
assert(new Set(COSMETICS.filter(c=>c.slot==='wings').map(c=>Cos.perkOf(c.id))).size===12,'wings are not all the same perk');
// points → level, owned is enough
data({}); assert.equal(Cos.perkVal('dmg'),0); Cos.data().own.wing_ruby=1; assert.equal(Cos.perkPts('dmg'),3); assert.equal(Cos.perkVal('dmg'),1); assert.equal(Cos.equipped('wings'),null); Cos.data().own.pet_dragon=1; assert.equal(Cos.perkVal('dmg'),2);
for(const id of COS_PERKS.dmg.ids)if(Cos.item(id))Cos.data().own[id]=1; assert.equal(Cos.perkVal('dmg'),4,'capped');
{ const p={dmgMul:2,dmgTakenMul:1}; ctx.applyCosPerks(p); assert(Math.abs(p.dmgMul-2.08)<1e-9); assert.equal(p.dmgTakenMul,1); assert.equal(p._ward.vac,0); }
// price cut: once, only for bought pieces
data({welcomeGift:1,cos:{own:{hat_cat_ears:1,wing_ruby:1,cheek_star:1},eq:{},sown:{momo_sakura:1},r69:1}}); Cos.data(); assert.equal(Save.data.threads,170+30+450); Cos.data(); assert.equal(Save.data.threads,650); data({}); Cos.data(); assert.equal(Save.data.threads,0);
// Streak Freeze: a new level adds the difference at once
data({}); Cos.data(); assert.equal(Streak.data().frz,1); Cos.data().own.trail_clover=1; assert.equal(Streak.data().frz,2); assert.equal(Streak.data().frz,2); Streak.data().frz=0; assert.equal(Streak.data().frz,0,'no refill inside the week');
// field
const F=vm.runInNewContext('(class{'+['wardSpd','wardPick'].map(method).join('\n')+'})',{COS_PERK_SEC:2,Sfx:{}}),orbs=[{active:true},{active:false}],g=Object.assign(new F(),{state:'play',elapsed:10,player:{pickup:100,_ward:{walk:.3,vac:30,reach:1,flee:.12}},orbs:{children:{iterate(f){orbs.forEach(f);}}},smapWalking:()=>true});
assert.equal(g.wardSpd(),1.3); g._wardHurtAt=9; assert(Math.abs(g.wardSpd()-1.3*1.12)<1e-9); g.elapsed=12; assert.equal(g.wardSpd(),1.3); g._lastDashAt=11; assert.equal(g.wardPick(.1),200); g._lastDashAt=1; assert.equal(g.wardPick(29.8),100); assert(!orbs[0]._vac); g.wardPick(.2); assert(orbs[0]._vac&&!orbs[1]._vac,'pull after 30 s'); g.player._ward=null; assert.equal(g.wardSpd(),1); assert.equal(g.wardPick(1),100);
assert(method('applyMeta').includes('applyCosPerks(p)')&&src.includes("*(this._gateSpd||1)*(this.wardSpd?.()??1)*(this.cardSpd?.()??1);")&&src.includes('gearInventoryCount()>=(this.gearCap?.()||100)'));
console.log('Wardrobe perks: '+ids.length+' pieces, 12 perks, points, caps, refund and field hooks passed');
