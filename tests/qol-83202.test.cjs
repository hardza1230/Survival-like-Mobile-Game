// v8.3.202 owner 24 Dec: speed x2, bag slots, saved outfits (quality of life) + per-hero size of wings and pets
const fs=require('fs'),vm=require('vm'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  [A-Za-z_$][\w$]*\(/g;r.lastIndex=i+4;const x=r.exec(src);return src.slice(i,x?x.index:undefined).trim().replace(/,\s*$/,'');};
const line=re=>re.exec(src)[0];
const code=line(/const SPEED2_PRICE=[^\n]+/)+line(/const COS_SLOTS=[^\n]+/)+';const COS_RETIRED=["halo","aura"],COS_DYES=[1,2,3,4],COSMETICS=[{id:"w1",slot:"wings"},{id:"w2",slot:"wings"},{id:"p1",slot:"pet"}],SKINS=[{id:"k",hero:"momo",tag:"t"}],ASSET_IMAGES={card_momo__t:1};'
 +src.slice(src.indexOf('const Cos={'),src.indexOf('function cosFit('))+line(/function cosFit\([^\n]+/)
 +';globalThis.Save=({data:{lollipops:0,gearInventoryCap:100},save(){},lollipops(){return this.data.lollipops;},spendLollipops(n){if(this.data.lollipops<n)return false;this.data.lollipops-=n;return true;},'+['speed2Buy','gearBagFull','gearBagBuy'].map(m).join(',')+'});({Save,Cos,COS_FIT,cosFit})';
const {Save,Cos,COS_FIT,cosFit}=vm.runInNewContext(code,{Math,Object,Array});const d=Save.data;
assert(!Save.speed2Buy()&&!Save.gearBagBuy()&&!Cos.cosSetBuy(),'needs Lollipops');
d.lollipops=1000;assert(Save.speed2Buy());assert.equal(d.lollipops,880);assert(!Save.speed2Buy(),'once');
assert(Save.gearBagBuy());assert.equal(d.gearInventoryCap,150);assert(Save.gearBagBuy());assert.equal(d.gearInventoryCap,200);assert(!Save.gearBagBuy(),'max 200');assert.equal(d.lollipops,760);
// outfits
const c=Cos.data();assert.equal(Cos.setSlots(),1,'1 free');assert(!Cos.setSave(0,'momo'),'nothing worn');
c.own={w1:1,w2:1,p1:1};c.eq={wings:'w1',pet:'p1'};c.dye={w1:2};c.sown={k:1};c.skin={momo:'k'};assert(Cos.setSave(0,'momo')&&Cos.setWorn(0));assert(!Cos.setSave(1,'momo'),'locked slot');
c.eq={wings:'w2'};c.dye.w1=0;c.skin.momo=null;assert(!Cos.setWorn(0));assert(Cos.setWear(0)&&Cos.setWorn(0));assert.equal(c.eq.wings,'w1');assert.equal(c.eq.pet,'p1');assert.equal(c.dye.w1,2);assert.equal(c.skin.momo,'k');
delete c.own.p1;assert(Cos.setWear(0));assert.equal(c.eq.pet,null,'item no longer owned is skipped');
for(let i=0;i<4;i++)assert(Cos.cosSetBuy());assert(!Cos.cosSetBuy(),'max 5');assert.equal(d.lollipops,600);
// fit: every hero has its own size, wings stay behind the hero even at depth 0
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame'])for(const k of ['lw','ly','lp','sw','sy','sp'])assert(COS_FIT[h][k]!=null,h+k);assert.equal(cosFit('x'),COS_FIT.momo);
const p={x:0,y:0,depth:0,displayHeight:65,active:true},W={active:true,setPosition(x,y){this.x=x;this.y=y;},setDepth(z){this.z=z;},setScale(a,b){this.s=b;},setFrame(){},_cosB:.74};
const G=vm.runInNewContext('(new (class{'+m('tickCos')+'})())',{Math,cosFit});Object.assign(G,{player:p,character:'momo',_cosW:W});G.tickCos(.01);assert(W.z<p.depth,'wings behind the hero at the stage start');
p.displayHeight=90;const y=W.y;G.tickCos(.01);assert.equal(W.y,y,'wings do not jump when the pose changes size');
console.log('qol 8.3.202 ok');
