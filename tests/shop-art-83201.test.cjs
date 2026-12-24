// v8.3.201 art orders 118 (Playstyle) + 119 (Wardrobe collections) + 120 (Unique / shrine icons)
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');
const s=fs.readFileSync('game.js','utf8'),rows=b=>JSON.parse(fs.readFileSync('assets/incoming/'+b+'/MANIFEST.json','utf8'));
const out=k=>k==='cos_icons119'?'assets/art/cosmetics/':k.startsWith('cos_')?'assets/art/wardrobe_motion/':k.startsWith('gear_uq_')?'assets/gear/unique/':k.startsWith('ps118_')?'assets/art/playstyle118/':'assets/art/icons120/';
let n=0;
for(const b of ['icons120','playstyle118','wardrobe119'])for(const r of rows(b)){ n++;
  const raw=fs.readFileSync('assets/incoming/'+b+'/'+r.file);assert.equal(raw.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),r.sha256,r.key);
  const f=out(r.key)+r.key+'.webp',w=fs.readFileSync(f);assert.equal(w.toString('latin1',0,4)+w.toString('latin1',8,12),'RIFFWEBP',f);assert(s.includes("'"+f+"'"),r.key+' registered'); }
assert.equal(n,49);
// loading class: never boot
const menuRe=eval(s.match(/const LAZY_MENU_ART_RE=(\/[^\n]*?\/);/)[1]);for(const f of ['assets/art/wardrobe_motion/cos_wing_soda_motion.webp','assets/art/cosmetics/cos_icons119.webp'])assert(menuRe.test(f),f);
const cls=s.slice(s.indexOf('function artClass('),s.indexOf('\n',s.indexOf('function artClass(')));
assert(/ps118\|dv_shrine\|gear_uq\)_\/\.test\(k\)\|\|\(typeof UNIQUE_ICON_KEYS!=='undefined'&&UNIQUE_ICON_KEYS\.has\(k\)\)\)return 'stage'/.test(cls),'118/120 art is stage art');
// unique button map: every hero path with its own Unique has an icon
const ctx={};vm.createContext(ctx);vm.runInContext(s.match(/const UNIQUE_ICONS=[^\n]*/)[0].replace('const ','var '),ctx);
for(const p of ['citrusGuardian','zestSwarm','juiceWorkshop'])assert(ctx.UNIQUE_ICONS.yuzu[p],p);for(const p of ['brawler','titan','dashboxer'])assert(ctx.UNIQUE_ICONS.cocoa[p],p);
for(const m of Object.values(ctx.UNIQUE_ICONS))for(const k of Object.values(m))assert(s.includes("  "+k+":'assets/art/icons120/"),k);
const mth=k=>{const a=s.indexOf('\n  '+k+'(')+1;let e=s.indexOf('\n  }',a),l=s.indexOf('\n',a);const line=s.slice(a,l),o=(line.match(/{/g)||[]).length,c=(line.match(/}/g)||[]).length;return o===c?line:s.slice(a,e+4);};
const mk=()=>{const o={visible:true,active:true,a:1};o.setVisible=v=>(o.visible=v,o);o.setPosition=()=>o;o.setDisplaySize=()=>o;o.setAlpha=a=>(o.a=a,o);o.setScrollFactor=()=>o;o.setDepth=()=>o;o.setTexture=k=>(o.texture={key:k},o);o.setOrigin=()=>o;return o;};
const c2={UNIQUE_ICONS:ctx.UNIQUE_ICONS};vm.createContext(c2);vm.runInContext('class G{'+mth('syncUniqueIcon')+'\n'+mth('uqAlpha')+'\n'+mth('psProp')+'}globalThis.G=G;',c2);
const g=new c2.G(),has=new Set();Object.assign(g,{character:'cocoa',basicAttack:{path:'titan'},uniqueTxt:Object.assign(mk(),{x:0,y:0,scaleX:1,scaleY:1}),textures:{exists:k=>has.has(k)},camUI:o=>o,camWorld:o=>o,realTex:k=>has.has(k),add:{image:(x,y,k)=>Object.assign(mk(),{texture:{key:k},scaleX:.4}),text:()=>Object.assign(mk(),{emoji:true})}});
g.syncUniqueIcon();g.uqAlpha(.48);assert.equal(g.uniqueTxt.a,.48,'no art: emoji dims');
has.add('ic_uq_colossus_fist');g.syncUniqueIcon();g.uqAlpha(.48);assert.equal(g.uniqueImg.texture.key,'ic_uq_colossus_fist');assert.equal(g.uniqueTxt.a,0,'emoji hidden under the art');assert.equal(g.uniqueImg.a,.48,'art dims on cooldown');
// field props keep the emoji fallback and their own base scale
assert.equal(g.psProp('ps118_field_bomb',0,0,28,'x',26,5)._b,1);has.add('ps118_field_bomb');assert.equal(g.psProp('ps118_field_bomb',0,0,28,'x',26,5)._b,.4);
// shop rows: 3 sets x 5 pieces at the same prices as their type
const shop=s.slice(s.indexOf('const COSMETICS=['),s.indexOf('];',s.indexOf('const COSMETICS=[')));let i=0;
for(const [t,pet] of [['snowcake','penguin'],['soda','whale'],['lukchup','chick']])for(const [sl,p] of [['wing',450],['pet',300],['trail',150],['dash',250],['pop',300]]){const id=sl+'_'+(sl==='pet'?pet:t);assert(new RegExp("id:'"+id+"'[^}]*price:"+p+"[^}]*icon:\\['cos_icons119',"+i+"\\]").test(shop),id);assert(s.includes('  cos_'+id+'_motion:{'),id);i++;}
assert(s.includes("iconKey:'dv_shrine_'+s.id"));
// Wardrobe grid: every piece reachable, no row under the buy bar
const wf=vm.runInNewContext('('+s.match(/function wardFit\([^\n]*/)[0]+')');
for(const H of [180,230,263,300,420,600])for(const k of [6,9,10,11]){const f=wf(k,H),r=Math.ceil(Math.min(f.per,k)/3),used=r*(f.ch+8)+(f.pages>1?44:0);assert(f.per*f.pages>=k);assert(used<=H+.01,'fits '+H+'/'+k+' '+used);assert(f.ch>=92);}
console.log('Orders 118+119+120: 49 files, lazy, hooks + fallbacks, 15 shop pieces passed');
