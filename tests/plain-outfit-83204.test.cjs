// v8.3.204 Order 121: Strawberry everyday outfit trial (GM only) — files, per-frame head anchors, gating
const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto'),path=require('path'),R=path.join(__dirname,'..'),src=fs.readFileSync(path.join(R,'game.js'),'utf8');
const IN=path.join(R,'assets/incoming/plain121'),man=JSON.parse(fs.readFileSync(path.join(IN,'MANIFEST.json'),'utf8'));
assert.strictEqual(man.length,14);
for(const m of man){ const b=fs.readFileSync(path.join(IN,m.file)); assert.strictEqual(b.length,m.bytes); assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),m.sha256,m.key); assert.ok(src.includes("'assets/art/skins121/momo/"+m.key+".webp'"),m.key); }
for(const u of new Set(src.match(/assets\/art\/skins121\/[a-z0-9_\/]+\.webp/g))){ const b=fs.readFileSync(path.join(R,u)); assert.strictEqual(b.toString('latin1',0,4),'RIFF',u); }
const grab=(a,b)=>{ const i=src.indexOf(a),j=src.indexOf(b,i); assert.ok(i>0&&j>i,a); return src.slice(i,j); };
const ctx=vm.createContext({Math});vm.runInContext(grab('const COS_ANCHOR={','const COS_FIT={')+';this.A=COS_ANCHOR;this.G=COS_WEAR;this.F=COS_WEAR_FIT;this.M=PLAIN_MASK;',ctx);
for(const m of man.filter(m=>m.key.startsWith('char_'))){ const k=m.key.replace('__plain',''),a=ctx.A[k]; assert.strictEqual(a.length,m.frameCount,k); a.forEach((q,i)=>{ if(k==='char_momo'&&i===6)return assert.strictEqual(q,0,'KO hides the hat'); assert.ok(q[0]>40&&q[0]<110&&q[1]>30&&q[1]<100&&Math.abs(q[2])<=30&&q[3]>.6&&q[3]<1.3,k+i); }); assert.ok(ctx.M[m.key]&&fs.existsSync(path.join(R,ctx.M[m.key]))); }
// v8.3.205 owner: Everyday is the free default outfit, the old look is a free costume; hat and glasses stay GM only
const cos=grab('const SKIN_PRICE=','/* v8.3.202 เจ้าของ: ปีก');
const g=vm.createContext({Math,COSMETICS:[],COS_RETIRED:[],COS_SLOTS:[],ASSET_IMAGES:{card_momo__plain:'x'},GM:{v:false,on(){return this.v;}},Save:{data:{threads:9999},save(){},spendThreads(){return true;},threads:()=>9999}});
vm.runInContext(cos+';this.Cos=Cos;',g);const C=g.Cos;
assert.strictEqual(C.skin('momo'),null,'v8.3.279 default = Battle Outfit');assert.strictEqual(C.skinSel('momo').id,'momo_battle');assert.ok(C.setSkin('momo','momo_plain'));assert.strictEqual(C.skin('momo').tag,'plain');assert.strictEqual(C.skin('mint'),null);assert.ok(C.skinOwns('momo_battle')&&!C.buySkin('momo_plain')&&!C.buySkin('momo_battle'));
assert.ok(C.setSkin('momo','momo_battle'));assert.strictEqual(C.skin('momo'),null,'battle outfit = base art');assert.strictEqual(C.skinSel('momo').id,'momo_battle');C.setSkin('momo',null);assert.strictEqual(C.skinSel('momo').id,'momo_battle');C.setSkin('momo','momo_plain');
C.teeNext(0);C.teeNext(1);C.teeNext(1);assert.deepStrictEqual([...C.tee()],[1,2]);const set=C.setNow('momo');assert.strictEqual(set.skin,'momo_plain');assert.deepStrictEqual([...set.tee],[1,2],'saved outfit keeps colours');
g.ASSET_IMAGES={};assert.strictEqual(C.skin('momo'),null,'no art = base art');
assert.ok(!src.includes("GM.opt('hat')"),'v8.3.223: hat and glasses are sold, no GM switch');
// placement: mirrored when the hero turns, hidden without the plain sheet
const body=src.match(/\n  (plainTick\(\)\{[\s\S]*?\n  )\/\/ /)[1];vm.runInContext('this.T={'+body+'};this.anc=COS_ANCHOR',ctx);
const mk=()=>({active:true,width:96,setVisible(v){this.v=v;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setScale(){return this;},setRotation(r){this.r=r;return this;},setFlipX(f){this.f=f;return this;},setAlpha(){return this;},setOrigin(){return this;},setDepth(){return this;}});
const p={active:true,visible:true,texture:{key:'char_momo_run'},frame:{name:0},flipX:false,scaleX:.5,scaleY:.5,originY:.5,rotation:0,x:100,y:100,alpha:1,depth:5},o=mk(),t={_plainG:[{g:{slot:'hat',p:[.5,.75],f:ctx.F.hat.momo},o}],player:p,_skinSwapped:[['char_momo_run','q']],plainAnchor(k){return this._skinSwapped.some(d=>d[0]===k)?ctx.anc[k]:null;}};
ctx.T.plainTick.call(t);const dx=o.x-100;assert.ok(o.v&&dx>5&&o.y<90);p.flipX=true;ctx.T.plainTick.call(t);assert.ok(Math.abs(o.x-100+dx)<1e-6&&o.f===true);t._skinSwapped=[];ctx.T.plainTick.call(t);assert.strictEqual(o.v,false);
assert.ok(/art\\\/skins\(\?:69\|12\[12\]\)/.test(src),'menu-lazy');{ // v8.3.279 owner: everyone moves to the main outfit once; bought outfits and later choices stay
  g.ASSET_IMAGES={card_momo__plain:'x',card_mint__snow:'x',card_taro__plain:'x'};const d=g.Save.data;d.cos={own:{},eq:{},sown:{mint_snow:1},skin:{momo:'momo_plain',mint:'mint_snow',taro:'taro_plain'}};
  assert.strictEqual(C.skinSel('momo').id,'momo_battle');assert.strictEqual(C.skinSel('taro').id,'taro_battle');assert.strictEqual(C.skinSel('mint').id,'mint_snow');C.setSkin('momo','momo_plain');assert.strictEqual(C.skinSel('momo').id,'momo_plain','reset runs once'); }
console.log('plain-outfit-83204: OK');
