// v8.3.136 legacy voice refresh: 28 lines from A08/A11/A18/A20/A22/A25/A27 re-recorded with Eleven v4 at natural tempo
// (branch asset-delivery/legacy-voice-v4) replace their runtime files in place · same keys · 32k mono · catalog durations updated.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');const root=__dirname+'/..',s=fs.readFileSync(root+'/game.js','utf8');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),D='assets/incoming/audio_legacy_v4/';
const man=JSON.parse(fs.readFileSync(root+'/'+D+'MANIFEST.json','utf8')),packed=JSON.parse(fs.readFileSync(root+'/'+D+'PACKED.json','utf8'));assert.equal(man.length,28);
const row=k=>{const r=new RegExp('"'+k+'":\\{"url":"([^"]+)"[^}]*?"duration":(\\d+)').exec(s);return r&&{url:r[1],duration:+r[2]};};
for(const m of man){const src=fs.readFileSync(root+'/'+D+m.file);assert.equal(sha(src),m.sha256,m.key);assert.equal(m.postTempo,1,'natural tempo '+m.key);
  const rt=m.replaces.runtime,b=fs.readFileSync(root+'/'+rt),p=packed[rt];assert(p&&p.key===m.key,'packed row '+m.key);assert.equal(sha(b),p.packed_sha256,'runtime is the v4 pack '+m.key);
  assert(b.slice(0,3).toString()==='ID3'||(b[0]===0xff&&(b[1]&0xe0)===0xe0),'mp3 '+m.key);assert(b.length<m.bytes,'packed smaller than master '+m.key);
  assert(s.includes("'"+rt+"'")||s.includes('"'+rt+'"'),'runtime url still referenced '+m.key);
  const c=row(m.key);if(c&&c.url===rt)assert(Math.abs(c.duration-m.durationMs)<160,'catalog duration '+m.key+' '+c.duration+' vs '+m.durationMs);}
console.log('legacy-voice-v4 ok');
