const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const a=src.indexOf('const COS_ACCESSORY_ART='),b=src.indexOf('function pickWeighted(list){');
const ctx={};ctx.Save={data:{threads:500,cos:{own:{wing_ruby:1,halo_crown:1,pet_bird:1},eq:{wings:'wing_ruby',halo:'halo_crown',pet:'pet_bird'}}},save(){},spendThreads(n){if(this.data.threads<n)return false;this.data.threads-=n;return true;}};
vm.createContext(ctx);vm.runInContext(src.slice(a,b)+';this.Cos=Cos;this.COSMETICS=COSMETICS;',ctx);
const {Cos,Save,COSMETICS}=ctx;
assert.strictEqual(COSMETICS.length,35);vm.runInContext('this.COS_SLOTS=COS_SLOTS;this.COS_DYES=COS_DYES;this.SKINS=SKINS;this.SKIN_PRICE=SKIN_PRICE;this.COS_RETIRED=COS_RETIRED;',ctx);assert.strictEqual(ctx.COS_SLOTS.length,6);assert.strictEqual(ctx.COS_SLOTS[0][0],'skin');assert.strictEqual(ctx.COS_SLOTS[1][0],'wings','v8.2.2 wings back');
for(const [sl] of ctx.COS_SLOTS)if(sl!=='skin')assert.ok(Cos.shop(sl).length>=3,sl);
// v8.1.70 ของติดตัวเลิกขาย: คืนด้ายครั้งเดียว ของที่ไม่ติดตัวยังอยู่
const refund=COSMETICS.find(c=>c.id==='halo_crown').price;Cos.data();assert.strictEqual(Save.data.threads,500+refund);assert.strictEqual(Save.data.cos.refund69,refund);assert.ok(Cos.owns('wing_ruby')&&!Cos.owns('halo_crown')&&Cos.owns('pet_bird'));assert.strictEqual(Cos.equipped('wings').id,'wing_ruby','v8.2.2 owned wings stay');assert.strictEqual(Cos.equipped('pet').id,'pet_bird');Cos.data();assert.strictEqual(Save.data.threads,500+refund,'refund once');
assert.ok(!Cos.buy('halo_cloud'),'retired not for sale');assert.ok(Cos.shop('halo').length===0);assert.strictEqual(Cos.shop('wings').length,8);
Save.data.threads=500;Save.data.cos.own={};Save.data.cos.eq={};
assert.ok(Cos.buy('pet_mochi'));assert.strictEqual(Save.data.threads,200);assert.strictEqual(Cos.equipped('pet').id,'pet_mochi');
assert.ok(!Cos.buy('pet_mochi'));assert.ok(!Cos.buy('pet_turtle'));assert.strictEqual(Cos.equipped('trail'),null);
assert.strictEqual(Cos.col(Cos.item('pet_mochi')),0xffd6e8);Cos.nextDye('pet_mochi');assert.strictEqual(Cos.col(Cos.item('pet_mochi')),0xffb6d9);for(let i=0;i<4;i++)Cos.nextDye('pet_mochi');assert.strictEqual(Cos.dye('pet_mochi'),0);assert.ok(!Cos.nextDye('pet_turtle'));Cos.toggle('pet_mochi');assert.strictEqual(Cos.equipped('pet'),null);assert.ok(!Cos.toggle('pet_turtle'));
// สกิน: ยังไม่มีอาร์ต = ขายไม่ได้ · มีอาร์ต = ซื้อ/ใส่/ถอดรายฮีโร่
assert.strictEqual(ctx.SKINS.length,6);assert.ok(!Cos.buySkin('momo_sakura'),'no art no sale');
ctx.ASSET_IMAGES={card_momo__sakura:'assets/x.webp'};Save.data.threads=1300;assert.ok(Cos.buySkin('momo_sakura'));assert.strictEqual(Save.data.threads,100);assert.strictEqual(Cos.skin('momo').id,'momo_sakura');assert.strictEqual(Cos.skin('mint'),null);
assert.ok(!Cos.setSkin('mint','momo_sakura'),'skin belongs to its hero');assert.ok(Cos.setSkin('momo',null));assert.strictEqual(Cos.skin('momo'),null);assert.ok(Cos.setSkin('momo','momo_sakura'));assert.ok(!Cos.buySkin('momo_sakura'));
for(const m of ['lobbyCosHalo','cosDashFx','lobbyCos','buildWardrobe','wardBar','wardHero','cosAnchor','cosAttach','cosFollow','cosEnsurePrev','wardSkins','wardSkinBar','skinKey','skinLoad','skinSwap','skinFixAnims','cosTap','cosSetup','tickCos'])assert.ok(src.includes('\n  '+m+'('),m);
assert.ok(src.includes("s==='wardrobe')this.buildWardrobe()")&&src.includes('this.tickCos?.(dt)')&&src.includes('this.cosSetup?.()')&&src.includes('this.skinSwap?.(true)'));
{ const nw=src.match(/const NAV_WRAP=\[([^\]]*)\]/)[1]; for(const m of ['buildWardrobe','buildPatrol','buildRanking','buildGm','buildHeroes'])assert.ok(nw.includes("'"+m+"'"),'nav bar wrap '+m); }
console.log('Wardrobe: Skins + 4 shop slots, halo/ring refund once, wings back on sale, skins need art and belong to one hero, free dyes, Thread purchase, auto-equip, toggle, no-afford guard and hooks passed');
{ const path=require('path');const m=src.match(/  (cos_[a-z0-9_]+):\{url:'(assets\/art\/cosmetics\/[^']+)',fw:(\d+),fh:(\d+),frames:(\d+)/g)||[];assert.strictEqual(m.length,32,'26 cosmetic FX sheets + 5 HD pets + accessory atlas');
  for(const row of m){const [,k,u]=row.match(/(cos_[a-z0-9_]+):\{url:'([^']+)'/);assert.ok(fs.existsSync(path.join(__dirname,'..',u)),u);}
  for(const c of COSMETICS){const k=c.tk||('cos_'+c.id);assert.ok(src.includes('  '+k+':{url:'),k);assert.ok(src.includes('  '+c.icon[0]+':{url:'),c.icon[0]);}
  assert.ok(/art\\\/\(\?:menu_orders\|login30\|cosmetics\|/.test(src),'cosmetics lazy');console.log('Wardrobe art 66+67: 26 lazy FX sheets present, every cosmetic and icon sheet registered'); }
{
  const path=require('node:path'),crypto=require('node:crypto');
  const root=path.join(__dirname,'..');
  const art=require('../assets/incoming/wardrobe_wings/MANIFEST.json');
  const wings=Cos.shop('wings');
  const lazy=vm.runInNewContext(src.match(/const LAZY_MENU_ART_RE=(.*);/)[1]);
  assert.strictEqual(art.length,wings.length);
  for(const [i,item] of wings.entries()){
    const {key,file,sha256,width,height,bytes,pivot}=art[i];
    assert.strictEqual(item.tk,key);
    assert.strictEqual(item.icon[0],key,'shop and animation share the painted texture');
    assert.ok(lazy.test(file),'wing art is deferred');
    assert.ok(src.includes(`${key}:{url:'${file}',fw:${width},fh:${height},frames:1`));
    assert.deepStrictEqual(pivot,[144,154]);
    const data=fs.readFileSync(path.join(root,file));
    assert.strictEqual(bytes,data.length);
    assert.strictEqual(sha256,crypto.createHash('sha256').update(data).digest('hex'));
    if(i<5)assert.ok(item.oldIcon,'legacy wings keep their fallback icons');
  }
  const method=src.slice(src.indexOf('  cosPaintedWing('),src.indexOf('  lobbyCos('));
  const runtime=vm.runInContext('({'+method.replace('  cosWingPose(', ',  cosWingPose(')+'})',ctx);
  const frames=new Map();
  runtime.realTex=()=>true;
  runtime.textures={get:()=>({
    get:()=>({sourceIndex:0,cutX:0,cutY:0,cutWidth:288,cutHeight:256}),
    has:name=>frames.has(name),
    add:(name,...cut)=>frames.set(name,cut)
  })};
  runtime.add={
    image:()=>({
      setOrigin(x,y){this.origin=[x,y];return this;},
      setScale(x,y){this.scaleX=x;this.scaleY=y;return this;}
    }),
    container:(x,y,children)=>({x,y,children,setScale(scale){this.scale=scale;return this;}})
  };
  const rig=runtime.cosPaintedWing(wings[0],50,60,144);
  assert.deepStrictEqual(frames.get('wingLeft'),[0,0,0,144,256]);
  assert.deepStrictEqual(frames.get('wingRight'),[0,144,0,144,256]);
  assert.strictEqual(rig.scale,.5);
  const [left,right]=rig.children;
  assert.deepStrictEqual(left.origin,[1,154/256]);
  assert.deepStrictEqual(right.origin,[0,154/256]);
  runtime.cosWingPose(rig,Math.PI);
  assert.ok(left.rotation>0&&left.rotation===-right.rotation&&left.scaleX<1);
  runtime.cosWingPose(rig,2*Math.PI);
  assert.ok(left.rotation===0&&right.rotation===0&&left.scaleX===1&&right.scaleX===1,'loop closes in neutral pose');
  const tick=src.slice(src.indexOf('  tickCos('),src.indexOf('  cosDashFx('));
  runtime.tickCos=vm.runInContext('({'+tick+'}).tickCos',ctx);
  runtime.player={x:15,y:-21,depth:0,displayHeight:60,active:true,visible:true};
  runtime._cosW=Object.assign(rig,{
    active:true,
    setPosition(x,y){this.x=x;this.y=y;return this;},
    setDepth(depth){this.depth=depth;return this;},
    setVisible(visible){this.visible=visible;return this;}
  });
  runtime.tickCos(.016);
  assert.strictEqual(rig.depth,-2,'zero is a valid player depth');
  runtime.iso=true;
  runtime.tickCos(.016);
  assert.strictEqual(rig.depth,-23,'wings follow current player Y before depth sorting');
  console.log('Wardrobe wings: 8 verified assets, shared shop art, deferred loading and hinged flap passed');
}
{
  const path=require('node:path'),crypto=require('node:crypto');
  const art=require('../assets/incoming/wardrobe_accessories/MANIFEST.json');
  const data=fs.readFileSync(path.join(__dirname,'..',art.file));
  assert.strictEqual(data.length,art.bytes);
  assert.strictEqual(crypto.createHash('sha256').update(data).digest('hex'),art.sha256);
  assert.strictEqual(art.frames.length,16);
  for(const [frame,id] of art.frames.entries()){
    assert.deepStrictEqual(Array.from(Cos.item(id).icon),[art.key,frame],id);
  }
  assert.strictEqual(Cos.shop('pet').length,6);
  assert.strictEqual(Cos.shop('trail').length,7);
  assert.strictEqual(Cos.shop('dash').length,4);
  assert.strictEqual(Cos.shop('pop').length,4);
  assert.ok(Cos.shop('pet').filter(c=>c.id!=='pet_fox').every(c=>c.tk.endsWith('_hd')&&c.icon[0]===c.tk));
  const part=(name,next)=>src.slice(src.indexOf('\n  '+name+'('),src.indexOf('\n  '+next+'('));
  const methods=[part('cosPaintedEffect','cosPetSprite'),part('cosWornKeys','cosNeedKeys'),
    part('tickCos','cosDashFx')].join(',');
  const runtime=vm.runInContext('({'+methods+'})',ctx);
  Save.data.cos.own={pet_fox:1,trail_mint:1,dash_caramel:1,pop_berry:1};
  Save.data.cos.eq={pet:'pet_fox',trail:'trail_mint',dash:'dash_caramel',pop:'pop_berry'};
  assert.deepStrictEqual(Array.from(runtime.cosWornKeys()),[art.key],'one atlas for all four equipped cosmetics');
  const obj={width:144,setScale(){return this;},setAlpha(){return this;},setRotation(){return this;},once(){return this;}};
  const holder={add(o){assert.strictEqual(o,obj);}};
  let config;
  runtime.realTex=()=>true;
  runtime.add={image:(x,y,key,frame)=>{assert.strictEqual(art.key,key);assert.ok(Number.isInteger(frame));return obj;}};
  runtime.tweens={add:c=>{config=c;return {remove(){}};}};
  assert.ok(runtime.cosPaintedEffect(Cos.item('dash_caramel'),0,0,60,{holder,angle:Math.PI/2}));
  assert.ok(Math.abs(config.x)<1e-8&&config.y===20&&config.scaleX>config.scaleY);
  assert.ok(runtime.cosPaintedEffect(Cos.item('pop_berry'),0,0,44,{holder}));
  assert.ok(config.scale>44/144&&config.alpha===0);
  assert.ok(runtime.cosPaintedEffect(Cos.item('trail_mint'),0,0,27,{holder}));
  assert.ok(config.y<0&&config.scale<27/144);
  Save.data.settings={reducedMotion:true};
  runtime.cosPaintedEffect(Cos.item('dash_caramel'),0,0,60,{holder});
  assert.strictEqual(config.x,undefined,'reduced motion uses a fade without travel');
  assert.strictEqual(config.alpha,0);
  let dashes=0;
  runtime.player={active:true};
  runtime._lastDashAt=0;
  runtime.cosDashFx=()=>dashes++;
  runtime.tickCos(.016);runtime.tickCos(.016);
  assert.strictEqual(dashes,1,'first dash at elapsed zero produces exactly one visual');
  console.log('Wardrobe accessories: 16 exact frames, shop inventory, HD pets, deferred atlas dedup, motion and first dash passed');
}
