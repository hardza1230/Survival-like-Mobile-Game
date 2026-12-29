// v8.3.270 order 136: 72 wardrobe items (24 back, 12 hats, 6 glasses, 6 neck, 12 pets, 12 trails)
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),crypto=require('crypto'),R=path.join(__dirname,'..'),s=fs.readFileSync(path.join(R,'game.js'),'utf8'),D='assets/incoming/wardrobe136/',O='assets/art/wardrobe136/';
const M=JSON.parse(fs.readFileSync(path.join(R,D+'MANIFEST.json'),'utf8')).files; assert.strictEqual(M.length,6);
for(const r of M){ const b=fs.readFileSync(path.join(R,D+r.file)); assert.strictEqual(b.length,r.bytes); assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key); assert.strictEqual(r.cells.length,12); }
const ctx={Math,ASSET_IMAGES:{},Save:{data:{threads:900},save(){},spendThreads(n){if(this.data.threads<n)return false;this.data.threads-=n;return true;}}}; vm.createContext(ctx);
vm.runInContext(s.slice(s.indexOf('const COSMETICS='),s.indexOf('const COS_FIT={'))+';Object.assign(this,{Cos,COSMETICS,COS_WEAR,COS_NECK_FIT,COS_BACK_K,cosBack,cosFlap});',ctx);
const {Cos,COSMETICS,COS_WEAR,COS_NECK_FIT,cosBack,cosFlap}=ctx,PRICE={wings:450,pet:300,trail:150,hat:200,glasses:150,neck:150},keys=M.flatMap(r=>r.cells.map(c=>c.key)); assert.strictEqual(new Set(keys).size,72);
const riff=f=>assert.strictEqual(fs.readFileSync(path.join(R,f)).toString('latin1',0,4),'RIFF',f); let icons=[];
for(const id of keys){ const c=COSMETICS.find(q=>q.id===id); assert.ok(c,id); assert.strictEqual(c.price,PRICE[c.slot],id); assert.ok(c.emoji&&c.name&&!/[\u0E00-\u0E7F]/.test(c.name),id); assert.strictEqual(COSMETICS.filter(q=>q.name===c.name).length,1,c.name);
  if(COS_WEAR[id]){ for(const x of ['','_s']){ assert.ok(s.includes(`cos_${id}${x}:'${O}cos_${id}${x}.webp'`),id); riff(O+'cos_'+id+x+'.webp'); } if(c.slot==='neck')assert.ok(COS_NECK_FIT[id],id); }
  else { assert.ok(s.includes(`cos_${id}_motion:{url:'${O}cos_${id}_motion.webp'`),id); riff(O+'cos_'+id+'_motion.webp'); assert.strictEqual(c.icon[0],'cos_icons136'); icons.push(c.icon[1]); } }
assert.deepStrictEqual([...icons].sort((a,b)=>a-b),[...Array(48).keys()]); assert.ok(/cos_icons136:\{url:'assets\/art\/wardrobe136\/cos_icons136\.webp',fw:96,fh:96,frames:48/.test(s)); riff(O+'cos_icons136.webp');
// menu-lazy, never boot; one still per item
const re=eval(s.match(/const LAZY_MENU_ART_RE=(\/[^\n]*?\/);/)[1]); assert.ok(re.test(O+'cos_back_jar_motion.webp')&&re.test(O+'cos_icons136.webp')); assert.ok(fs.readdirSync(path.join(R,O)).reduce((n,f)=>n+fs.statSync(path.join(R,O,f)).size,0)<1.2e6);
// back items share the wings slot, sit smaller than wings, and only winged ones flap
const back=COSMETICS.filter(cosBack); assert.strictEqual(back.length,24); assert.ok(back.every(c=>c.slot==='wings')); assert.strictEqual(cosFlap({id:'wing_ruby'}),.06); assert.strictEqual(cosFlap({id:'back_fairy'}),.06); assert.strictEqual(cosFlap({id:'back_jar'}),.015);
assert.ok(s.includes('hh*fit.lw*(cosBack(wg)?COS_BACK_K[0]:1)')&&s.includes('cosFit(this.character).sw*(cosBack(wg)?COS_BACK_K[1]:1)')&&s.includes('this._cosFlap??.06'));
Save=ctx.Save; assert.ok(Cos.buy('back_jar')); assert.strictEqual(Cos.equipped('wings').id,'back_jar'); assert.strictEqual(Save.data.threads,450); assert.ok(Cos.buy('back_fairy')); assert.strictEqual(Cos.equipped('wings').id,'back_fairy','one item on the back');
console.log('wardrobe 136 ok');
