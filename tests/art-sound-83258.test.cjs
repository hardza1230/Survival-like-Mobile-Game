/* v8.3.258: A46 sounds, orders 130 / 131 D / 132 C1-1 are packed, registered, lazy and used with the old look or sound as fallback */
const fs=require('fs'),crypto=require('crypto'),assert=require('assert');const src=fs.readdirSync('src').filter(f=>/^\d\d.*\.js$/.test(f)).sort().map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');
for(const r of JSON.parse(fs.readFileSync('assets/incoming/audio_a46/MANIFEST.json'))){ assert(fs.statSync(r.file).size>1000&&src.includes("'"+r.file+"'"),r.key); }
let n=0;for(const [d,out,only] of [['playstyle130','playstyle118'],['dream131','dream131',/^dr_(gate_frame|zone_gate)$/],['story_maps132','story_maps132']])for(const r of JSON.parse(fs.readFileSync(`assets/incoming/${d}/MANIFEST.json`))){ if(only&&!only.test(r.key))continue;
  const raw=fs.readFileSync(`assets/incoming/${d}/${r.key}.png`);assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),r.sha256,r.key);
  const f=`assets/art/${out}/${r.key}.webp`,b=fs.readFileSync(f);assert.equal(b.toString('latin1',0,4)+b.toString('latin1',8,12),'RIFFWEBP',f);assert(src.includes(`${r.key}:'${f}'`),r.key);n++; }
assert.equal(n,49);
const ids=[...src.matchAll(/ps118_[a-z_]+(?=:')/g)].map(m=>m[0]);assert.equal(new Set(ids).size,ids.length,'no duplicate keys');
assert(src.includes("if(k==='dr_gate_frame')return 'menu'; if(k.startsWith('bm_'))return 'menu'; if(/^(?:sm|dr)_/.test(k))return 'stage';"),'lazy class');
assert(/STORY_MAPS\[idx\]&&!this\._dreamRequested/.test(src),'wall art only for its own stage');
for(const s of ["'nest_eggs'","this.smapWallDetail(c,x0,y0,Z,P)","S(c,L.rim,8)","!Sfx.a46?.('door_'+kind","!Sfx.a45?.('door_break'","!Sfx.a46?.('box_open_'+tn","'chest_burst_'+tn","G.nodes.length"])assert(src.includes(s),s);
console.log('art-sound-83258: 30 images + 15 sounds PASS');
