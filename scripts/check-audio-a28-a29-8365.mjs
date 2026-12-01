// v8.3.65: A28 (support moves, wheel, Escort, natural-speed Ruby) · A29 (A25–A27 SFX redo, same keys) · A27 part D wired.
import fs from 'node:fs'; import assert from 'node:assert';
const R=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const src=fs.readdirSync(new URL('../src',import.meta.url)).filter(f=>f.endsWith('.js')).sort().map(f=>R('src/'+f)).join('\n');
const dirOf=k=>k.startsWith('vo_')?'assets/audio/acting':'assets/audio/sfx/'+k.split('_')[1];
let n=0;
for(const b of ['audio_a28','audio_a29','audio_a27/support']){
  const rows=JSON.parse(R('assets/incoming/'+b+'/MANIFEST.json'));
  for(const r of rows){ const out=dirOf(r.key)+'/'+r.key+'.mp3'; assert(fs.existsSync(new URL('../'+out,import.meta.url)),'packed '+out); n++;
    if(r.key.startsWith('vo_')){ assert(src.includes('"'+r.key+'":{"url":"'+out+'"'),'catalog '+r.key); }
    else assert(new RegExp(r.key+"\\s*:\\s*'"+out.replace(/\//g,'\\/')+"'").test(src),'ASSET_AUDIO '+r.key); }
}
assert.equal(n,63);
const durs=[...src.matchAll(/"vo_story_s00_10":\{[^}]*"duration":(\d+)/g)].map(m=>+m[1]); assert(durs.at(-1)>9000,'s00_10 uses the natural-speed duration');
for(const k of ['jump_in','land','cast','jump_out'])assert(src.includes("s28('"+k+"'"),'support move '+k);
assert(src.includes("'sfx_a28_sup_cutin'"),'cut-in sfx');
assert(src.includes("'vo_a27_support_first'")&&src.includes('supFirstSaid'),'first support line once per save');
assert(src.includes('supportUnlockCue')&&src.includes('supUnlockSeen'),'unlock cue once per save');
assert(src.includes("'sfx_a28_escort_strike'"),'escort strike');
for(const k of ['tick','roll','win'])assert(src.includes("'sfx_a28_wheel_"+k+"'"),'wheel '+k);
console.log('audio-a28-a29-8365 OK ('+n+' files)');
