// Art order 112 (side missions theme redo): 19 painted files packed over the old SVG files, keys/paths unchanged.
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),src=fs.readFileSync(root+'/game.js','utf8');
const rows=JSON.parse(fs.readFileSync(root+'/assets/incoming/side112/MANIFEST.json','utf8'));
assert.equal(rows.length,19);
const dir=k=>k.startsWith('side_a_')?'side_a':k.startsWith('sb_')?'side_b':'side_c';
let total=0;
for(const r of rows){
  const raw=fs.readFileSync(root+'/assets/incoming/side112/'+path.basename(r.file));
  assert.equal(raw.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),r.sha256,r.key);
  const url='assets/art/'+dir(r.key)+'/'+r.key+'.webp',b=fs.readFileSync(root+'/'+url);
  assert.equal(b.toString('ascii',0,4)+b.toString('ascii',8,12),'RIFFWEBP',r.key);
  assert(src.includes("'"+url+"'"),url);
  total+=b.length;
}
assert(total<=1500000,'order 112 budget '+total);
// icon sheet keeps 40 px cells (frame:40) · VFX grids unchanged
assert(src.includes("side_a_icons:{url:'assets/art/side_a/side_a_icons.webp',frame:40}"));
assert(src.includes("side_c_purify:{url:'assets/art/side_c/sc_purify.webp',frame:192,count:12,"));
assert(src.includes("side_c_portal:{url:'assets/art/side_c/sc_portal.webp',frame:192,count:12,"));
// old SVG generators retired; group F script no longer writes painted files
assert(!fs.existsSync(root+'/scripts/pack-side-a.cjs')&&!fs.existsSync(root+'/scripts/pack-side-b.cjs'));
const c=fs.readFileSync(root+'/scripts/pack-side-c.cjs','utf8');
assert(!/pack\('plate'|await pack\(k,384/.test(c)&&c.includes("key==='purify'||key==='portal'"));
assert(!/oval\(-15,8,6,11/.test(c),'soul has no eyes');
console.log('side112-art ok');
