// v8.3.223 owner: hats, glasses, cheeks and neck items for the Everyday outfit of all six heroes
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),R=path.join(__dirname,'..'),src=fs.readFileSync(path.join(R,'game.js'),'utf8');
const ctx={Math,ASSET_IMAGES:{},Save:{data:{threads:500},save(){},spendThreads(n){if(this.data.threads<n)return false;this.data.threads-=n;return true;}}};
vm.createContext(ctx);vm.runInContext(src.slice(src.indexOf('const COSMETICS='),src.indexOf('const COS_FIT={'))+';Object.assign(this,{Cos,COSMETICS,COS_SLOTS,COS_ANCHOR,COS_WEAR,COS_WEAR_FIT,COS_WEAR_CARD,COS_WEAR_SLOTS,PLAIN_MASK,COS_NECK,COS_NECK_FIT,COS_ANCHOR_OUT,SKINS});',ctx);
const {Cos,COSMETICS,COS_ANCHOR,COS_WEAR,COS_WEAR_FIT,COS_WEAR_CARD,COS_WEAR_SLOTS,PLAIN_MASK,Save}=ctx,HERO=['momo','mint','cocoa','taro','yuzu','sesame'],PRICE={hat:120,glasses:90,cheek:50,neck:90};
// every wearable: owner price, worn point, both art sizes shipped and registered
const items=COSMETICS.filter(c=>COS_WEAR_SLOTS.includes(c.slot)); assert.strictEqual(items.length,54);
for(const c of items){ assert.strictEqual(c.price,PRICE[c.slot],c.id); const q=COS_WEAR[c.id]; assert.ok(q&&q.p.length===2&&q.p.every(v=>v>=0&&v<=2)&&q.w>.2&&q.w<2,c.id);
  for(const k of ['cos_'+c.id,'cos_'+c.id+'_s']){ const m=src.match(new RegExp("\\b"+k+":'(assets/[^']+)'")); assert.ok(m,k); assert.strictEqual(fs.readFileSync(path.join(R,m[1])).toString('latin1',0,4),'RIFF'); } }
// v8.3.226 order 127: sources intact, crops small, menu-lazy, one load per page
{ const D='assets/incoming/wear127/',M=JSON.parse(fs.readFileSync(path.join(R,D+'MANIFEST.json'),'utf8')),L=Array.isArray(M)?M:M.assets,h=require('crypto'); assert.strictEqual(L.length,28); let sum=0;
  for(const r of L){ const b=fs.readFileSync(path.join(R,D+r.file)); assert.strictEqual(b.length,r.bytes); assert.strictEqual(h.createHash('sha256').update(b).digest('hex'),r.sha256,r.key); assert.ok(COS_WEAR[r.key.slice(4)],r.key); for(const s of ['','_s'])sum+=fs.statSync(path.join(R,'assets/art/wear127/'+r.key+s+'.webp')).size; } assert.ok(sum<4e5,'shipped '+sum); assert.ok(/LAZY_MENU_ART_RE=.*wear127/.test(src)&&src.includes('if(wait.length)this.wearLoad(wait)')); }
// tabs: empty slots stay hidden until their art arrives
const T=()=>[...Cos.tabs()].map(t=>t[0]); assert.ok(T().includes('hat')&&T().includes('glasses')); for(const sl of COS_WEAR_SLOTS)assert.strictEqual(T().includes(sl),Cos.shop(sl).length>0,sl);
// every Everyday sheet of every hero has anchors for every frame, inside the 128 cell
const size=f=>{ const b=fs.readFileSync(path.join(R,f)),t=b.toString('latin1',12,16); return t==='VP8X'?[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]:t==='VP8L'?(n=>[1+(n&0x3fff),1+(n>>>14&0x3fff)])(b.readUInt32LE(21)):[b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]; };
let sheets=0; for(const k in PLAIN_MASK){ if(!k.startsWith('char_'))continue; sheets++; const a=COS_ANCHOR[k.replace('__plain','')],[w,h]=size(PLAIN_MASK[k]); assert.ok(a,k); assert.strictEqual(a.length,w/128*h/128,k);
  a.forEach((q,i)=>{ if(q===0)return; assert.strictEqual(q.length,6,k+i); assert.ok(q[0]>25&&q[0]<115&&q[1]>15&&q[1]<110&&Math.abs(q[2])<=45&&q[3]>.4&&q[3]<1.7,k+i+' '+q); assert.ok(Math.hypot(q[4]-q[0],q[5]-q[1])<50*q[3],k+i+' neck'); }); }
assert.strictEqual(sheets,58); assert.strictEqual(Object.values(COS_ANCHOR).flat().filter(q=>q===0).length,2,'only two knock-out frames hide the items');
for(const h of HERO){ assert.ok(COS_WEAR_FIT.hat[h],h); for(const sl of COS_WEAR_SLOTS){ const c=COS_WEAR_CARD[h][sl]; assert.ok(c.length===4&&c[0]>300&&c[0]<500&&c[1]>100&&c[1]<420,h+sl); } }
// buy, wear, take off, saved outfits
Save.data={threads:500}; assert.ok(Cos.buy('hat_beret')&&Cos.buy('glasses_round')); assert.strictEqual(Save.data.threads,290); assert.strictEqual(Cos.equipped('hat').id,'hat_beret'); assert.deepStrictEqual({...Cos.setNow('momo').eq},{hat:'hat_beret',glasses:'glasses_round'}); Cos.toggle('hat_beret'); assert.strictEqual(Cos.equipped('hat'),null);
// worn list: draw order and try-on
const m=n=>{ const i=src.indexOf('\n  '+n+'('),r=/\n  (?:\/\*|\/\/|[A-Za-z_$][\w$]*\()/g; assert.ok(i>0,n); r.lastIndex=i+4; return src.slice(i,r.exec(src).index); };
vm.runInContext('this.G=class{'+['plainGear','plainSetup','plainDepth','plainAnchor','neckAt','plainTick'].map(m).join('')+'}',ctx); const g=new ctx.G();
assert.deepStrictEqual([...g.plainGear()].map(q=>q.k),['cos_glasses_round']); assert.deepStrictEqual([...g.plainGear(Cos.item('hat_beret'))].map(q=>q.k),['cos_glasses_round','cos_hat_beret']);
// in a stage: every hero in Everyday, nothing with the battle outfit
Cos.toggle('hat_beret'); for(const h of HERO)ctx.ASSET_IMAGES['card_'+h+'__plain']='x';
const O=()=>{ const o={active:true,width:96}; o.setOrigin=(x,y)=>{o._ox=x;return o;}; for(const f of ['setTint','setScale','setRotation','setFlipX','setAlpha','setDepth'])o[f]=v=>{o['_'+f]=v;return o;}; o.setVisible=v=>{o.v=v;return o;}; o.setPosition=(x,y)=>{o.x=x;o.y=y;return o;}; return o; };
for(const h of HERO){ Cos.setSkin(h,h+'_plain'); const s=Object.assign(new ctx.G(),{character:h,realTex:()=>true,add:{image:O},camWorld(){},_cosObjs:[],_skinSwapped:[['char_'+h,'q']],player:{active:true,visible:true,texture:{key:'char_'+h},frame:{name:0},scaleX:.5,scaleY:.5,originY:.5,rotation:0,x:0,y:0,alpha:1,depth:5}});
  s.plainSetup(); assert.strictEqual(s._plainG.length,2,h); s.plainDepth(); s.plainTick(); const [gl,hat]=s._plainG.map(q=>q.o); assert.ok(gl.v&&hat.v&&hat.y<gl.y&&hat._setDepth>gl._setDepth&&gl._setDepth>5,h);
  Cos.setSkin(h,h+'_battle'); s.plainSetup(); assert.strictEqual(s._plainG,null,h+' battle outfit'); }
assert.ok(m('buildWardrobePage').includes('TABS.forEach')&&src.includes('Owned pieces give perks · worn with Everyday'));
// v8.3.226: Phaser flips an image around its middle, so the worn point is mirrored too; depth is set before the scene sorts
assert.ok(src.includes('.setOrigin(p.flipX?1-g.p[0]:g.p[0],g.p[1])')&&/on\('postupdate',\(\)=>this\.plainDepth\(\)\); this\.events\.on\('prerender',\(\)=>this\.plainTick\(\)\)/.test(src));
// v8.3.233: full-body neck items sit under the chin, centred on the collar, for every hero and every neck item
{ const {COS_NECK:N,COS_NECK_FIT:F}=ctx; assert.strictEqual(Object.keys(N).sort().join(),[...HERO].sort().join()); assert.strictEqual(Object.keys(F).sort().join(),items.filter(c=>c.slot==='neck').map(c=>c.id).sort().join());
  for(const h of HERO){ const [cx,cy,l,r,p]=N[h]; assert.ok(l<cx&&cx<r&&r-l<50,h); for(let i=0;i<p.length;i+=2){ assert.ok(p[i+1]<cy&&p[i+1]>280,h+' chin above the collar'); if(i)assert.ok(p[i]>p[i-2],h); } assert.ok(p[0]<l&&p[p.length-2]>r,h);
    for(const k in F){ const w=COS_WEAR_CARD[h].neck[2]*COS_WEAR[k].w*F[k][0]; const [iw,ih]=size((fs.existsSync(path.join(R,'assets/art/wear127/cos_'+k+'.webp'))?'assets/art/wear127/cos_':'assets/art/wardrobe136/cos_')+k+'.webp'),hh=w*ih/iw; assert.ok(cx-w/2>=290&&cx+w/2<=520&&cy+hh*(1-F[k][1])+12<=480,h+k+' fits the canvas'); } }
  const f=m('neckTex'); assert.ok(f.includes("'destination-out'")&&f.includes("'destination-in'")&&f.includes("if(T.exists(key))return key;")); assert.ok(m('plainLobby').includes("g.slot==='neck'?this.neckTex(h,g,hk):null"));
  vm.runInContext('this.H=class{'+f+'}',ctx); const s=Object.assign(new ctx.H(),{textures:{exists:()=>false}}); assert.strictEqual(s.neckTex('momo',{c:{id:'neck_bow'},w:1,k:'x'},'card'),null,'old look stays as fallback'); }
// v8.3.238: other outfits take hat/glasses/cheek (v8.3.248: neck too, and hats over outfits that have one) once their standing art (order 128) is in
{ const {COS_ANCHOR_OUT:A,SKINS}=ctx,shown=(k,sl)=>Cos.wearOk(Cos.skinItem(k),sl); let n=0,off=0;
  for(const k in COS_ANCHOR)for(const t of ['base',{momo:'sakura',mint:'snow',cocoa:'chef',taro:'star',yuzu:'summer',sesame:'moon'}[k.split('_')[1]]]){ const a=A[k+'__'+t]; n++; assert.strictEqual(a?.length,COS_ANCHOR[k].length,k+t); a.forEach((q,i)=>{ if(q===0){ off++; return; } assert.ok(q.length===4&&q[0]>20&&q[0]<115&&q[1]>5&&q[1]<115&&Math.abs(q[2])<=45&&q[3]>.4&&q[3]<1.7,k+t+i+' '+q); }); }
  assert.strictEqual(n,116); assert.strictEqual(Object.keys(A).length,116); assert.strictEqual(off,6,'only knock-out frames hide the items');
  for(const sl of ['hat','glasses','cheek','neck','shirt','shorts']){ assert.ok(shown('momo_plain',sl)); assert.ok(!shown('momo_battle',sl),'closed until the art lands'); }
  for(const k of SKINS)ctx.ASSET_IMAGES['stand_'+k.hero+(k.tag?'__'+k.tag:'')]='x';
  for(const k of SKINS){ if(k.tag==='plain')continue; for(const sl of ['shirt','shorts'])assert.ok(!shown(k.id,sl),k.id+sl); for(const sl of COS_WEAR_SLOTS)assert.ok(shown(k.id,sl),k.id+sl); }
  // v8.3.248: neck point of every outfit frame sits just below the head, inside the cell; Everyday keeps its measured points
  { const q=new ctx.G(); let c=0; for(const k in A){ const key=k.split('__')[0]; A[k].forEach((a,i)=>{ if(!a)return; const [x,y]=q.neckAt(key,i,a); c++; assert.ok(x>10&&x<122&&y>a[1]&&y<128&&Math.hypot(x-a[0],y-a[1])<50*a[3],k+i+' '+x+','+y); }); } assert.ok(c>1000); assert.deepStrictEqual([...q.neckAt('char_momo',0,COS_ANCHOR.char_momo[0])],[75.8,74.5]); }
  // in a stage the outfit's own sheet picks its own anchors; an outfit sheet that is not loaded yet uses the main sheet's
  const s=Object.assign(new ctx.G(),{_plainTag:'sakura',_skinSwapped:[['char_momo_run','q']]}); assert.strictEqual(s.plainAnchor('char_momo_run'),A.char_momo_run__sakura); assert.strictEqual(s.plainAnchor('char_momo'),A.char_momo__base); s._plainTag='plain'; assert.strictEqual(s.plainAnchor('char_momo_run'),COS_ANCHOR.char_momo_run); assert.strictEqual(s.plainAnchor('char_momo'),null);
  // buying or wearing something the outfit hides offers one tap back to Everyday
  Save.data={threads:500,character:'momo'}; Cos.buy('neck_bow'); Cos.setSkin('momo','momo_battle'); assert.ok(!Cos.wearHidden('momo','neck')); delete ctx.ASSET_IMAGES.stand_momo; assert.ok(Cos.wearHidden('momo','neck')&&!Cos.wearHidden('momo','wings')); ctx.Sfx={}; vm.runInContext('this.W=class{'+m('wardEveryday')+'}',ctx); const w=Object.assign(new ctx.W(),{buildWardrobe(){}}); w.wardEveryday(Cos.item('neck_bow')); assert.ok(!Cos.wearHidden('momo','neck')&&Cos.equipped('neck').id==='neck_bow'); assert.strictEqual((m('wardBar').match(/'ward_everyday'/g)||[]).length,2); }
// v8.3.248: the wardrobe model keeps the outfit you wear; Everyday only for a slot that outfit cannot show
assert.ok(m('buildWardrobePage').includes('plainK=isWear&&!Cos.wearOk(Cos.skinSel(wHero),tab)?')&&m('neckTex').includes("'neckfit_'+hk+'_'"));
console.log('wearables ok');
