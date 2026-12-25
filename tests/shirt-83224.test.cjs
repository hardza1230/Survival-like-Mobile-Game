// v8.3.224 owner: 10 shirt patterns, 150 Thread each, one pattern fits all six heroes through the shirt masks
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const ctx={Math,Uint8ClampedArray,ASSET_IMAGES:{card_momo__plain:'x'},Save:{data:{threads:300},save(){},spendThreads(n){if(this.data.threads<n)return false;this.data.threads-=n;return true;}}};
vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('const COSMETICS='),src.indexOf('const COS_FIT={'))+';Object.assign(this,{Cos,COS_DYES,COS_ANCHOR,COS_WEAR_CARD,SHIRT_PAT,SHIRT_UNIT,shirtPaint});',ctx);
const {Cos,COS_DYES,SHIRT_PAT,SHIRT_UNIT,shirtPaint,Save}=ctx,L=[...Cos.shop('shirt')];
assert.strictEqual(L.length,10); assert.deepStrictEqual(L.map(c=>c.id).sort(),Object.keys(SHIRT_PAT).sort());
for(const c of L){ assert.strictEqual(c.price,150); assert.ok(Cos.wear(c)); assert.strictEqual(c.icon[0],'cos_'+c.id); const seen=new Set(); for(let v=-1;v<2;v+=.02)for(let u=-1.2;u<1.2;u+=.02){ const k=SHIRT_PAT[c.id](u,v); assert.ok(Number.isInteger(k)&&k>=0&&k<=0xffffff,c.id+' '+u+','+v+' '+k); seen.add(k); } assert.ok(seen.size>=2,c.id+' is a pattern'); }
// only shirt pixels change; the white cloth keeps its shading
{ const n=16,D=new Uint8ClampedArray(n*n*4).fill(200),K=new Uint8ClampedArray(n*n*4); for(let i=0;i<n*n/2;i++)K[i*4]=255; shirtPaint(D,K,n,0,0,n,n,[8,0,0,14],()=>0xff8000,0xffffff);
  assert.deepStrictEqual([...D.slice(0,4)],[200,100,0,200]); assert.deepStrictEqual([...D.slice(n*n*2,n*n*2+4)],[200,200,200,200]); }
// shorts: same ten patterns and price; blue denim turns neutral, shirt pixels stay
{ const Q=[...Cos.shop('shorts')]; assert.strictEqual(Q.length,10); for(const c of Q){ assert.strictEqual(c.price,150); assert.ok(Cos.wear(c)&&SHIRT_PAT[c.id.replace('shorts_','shirt_')]&&c.icon[0]==='cos_'+c.id,c.id); } assert.strictEqual(new Set(Q.map(c=>c.name)).size,10);
  const D=new Uint8ClampedArray([0x4a,0x86,0xc5,255,200,200,200,255]),K=new Uint8ClampedArray([0,255,0,255,255,0,0,255]); shirtPaint(D,K,2,0,0,2,1,[1,0,0,14],()=>0xf08040,0xffffff,1); assert.ok(Math.abs(D[0]-0xf0)<4&&Math.abs(D[1]-0x80)<4&&Math.abs(D[2]-0x40)<4,[...D]+''); assert.strictEqual(D[4],200); }
// scene side: worn pattern, try-on, dye, per-frame anchors, free colour still works without a pattern
const m=n=>{ const i=src.indexOf('\n  '+n+'('),r=/\n  (?:\/\*|\/\/|[A-Za-z_$][\w$]*\()/g; assert.ok(i>0,n); r.lastIndex=i+4; return src.slice(i,r.exec(src).index); };
vm.runInContext('this.G=class{'+['plainPat','plainPaint'].map(m).join('')+'}',ctx); const g=new ctx.G(); assert.strictEqual(g.plainPat(),null);
Save.data={threads:300}; assert.ok(Cos.buy('shirt_cow')); assert.strictEqual(Save.data.threads,150); assert.strictEqual(g.plainPat().id,'shirt_cow'); assert.strictEqual(g.plainPat().tint,0xffffff); assert.strictEqual(Cos.setNow('momo').eq.shirt,'shirt_cow');
Object.assign(g,{state:'menu',menuScreen:'wardrobe',_wearPrev:Cos.item('shirt_galaxy')}); assert.strictEqual(g.plainPat().id,'shirt_galaxy','try on before buying'); g.menuScreen='hub'; assert.strictEqual(g.plainPat().id,'shirt_cow','try-on ends with the page');
assert.ok(Cos.buy('shorts_galaxy')); assert.strictEqual(g.plainPat('shorts').id,'shorts_galaxy'); assert.strictEqual(g.plainPat().id,'shirt_cow','shirt and shorts together');
Save.data.cos.dye={...(Save.data.cos.dye||{}),shirt_cow:1}; assert.strictEqual(g.plainPat().tint,COS_DYES[1][1]??0xffffff);
{ const calls=[]; ctx.shirtPaintReal=ctx.shirtPaint; vm.runInContext('shirtPaint=(...a)=>calls.push(a)',Object.assign(ctx,{calls})); const P={f:()=>0,tint:0xffffff};
  g.plainPaint(0,0,1024,128,'char_sesame__plain',P); assert.strictEqual(calls.length,8); assert.ok(calls.every(a=>a[7].every(Number.isFinite)),'knock-out frame has a fallback point'); calls.length=0;
  g.plainPaint(0,0,768,460,'roster_taro__plain',P); assert.strictEqual(calls.length,1); assert.deepStrictEqual([...calls[0][7]],[...ctx.COS_WEAR_CARD.taro.neck.slice(0,2),0,SHIRT_UNIT.card]); }
assert.ok(m('plainDye').includes('this.plainPaint(D,K,w,h,q,P2,1)')&&m('plainLobby').includes('this.plainPat()||'));
console.log('shirts ok');
