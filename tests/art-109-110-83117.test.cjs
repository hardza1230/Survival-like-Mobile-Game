// v8.3.117 art orders 109 (opening panel 3 redraw, same keys) + 110 (support fight shots + Cocoa hit)
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const s=fs.readFileSync('game.js','utf8');
const chk=(dir,n)=>{ const rows=JSON.parse(fs.readFileSync(`assets/incoming/${dir}/MANIFEST.json`,'utf8')); assert.equal(rows.length,n,dir);
  for(const r of rows){ const b=fs.readFileSync(`assets/incoming/${dir}/${r.file}`); assert.equal(b.length,r.bytes,r.key); assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key); } return rows; };
// 109: same WebP paths, new trim boxes
chk('scrollstory109',2);
for(const k of ['ss_p03_people','ss_p03_mochi']){ const w=fs.readFileSync(`assets/art/scrollstory99/${k}.webp`); assert(w.slice(8,12).toString()==='WEBP',k); }
assert(s.includes('"ss_p03_people":[76,347,571,344],"ss_p03_mochi":[50,346,619,345]'),'SS99_BOX synced to order 109');
// 110: 7 sheets packed, registered, stage-lazy only for the chosen support
for(const r of chk('support110',7)){ const w=fs.readFileSync(`assets/art/support110/${r.key}.webp`); assert(w.slice(8,12).toString()==='WEBP',r.key);
  assert(s.includes(`${r.key}:{url:'assets/art/support110/${r.key}.webp',`),r.key+' registered'); }
assert(s.includes("(k.startsWith('sup100_')||k.startsWith('sup110_'))&&k.endsWith('_'+su)"),'stage-lazy per support');
assert(s.includes("sk='sup110_shot_'+F.id,art=this.realTex?.(sk)&&this.bpAnim?.(sk)"),'shot art with circle fallback');
assert(s.includes(":this.add.circle(sx,sy,7,F.col,1).setStrokeStyle(2,0xffffff,.9).setDepth(99000));"),'fallback kept');
assert(s.includes("const hk=F.id==='cocoa'?'sup110_hit_cocoa':'sup100_hit_'+F.id;")&&s.includes('else this.vfxHitRing?.(e.x,e.y,F.col,false);'),'hit art with ring fallback');
console.log('art-109-110-83117 ok');
