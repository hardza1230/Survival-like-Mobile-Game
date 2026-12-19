// v8.3.170 audio order A40 (ElevenLabs): Greed / Cursed Oath / Fog Wraith / Golden Thief / Shadow Twin SFX + 2 Ruby first-time lines
const fs=require('fs'),assert=require('assert'),crypto=require('crypto');
const R=__dirname+'/../',g=fs.readFileSync(R+'game.js','utf8');
const M=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a40/MANIFEST.json','utf8')),P=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a40/PROMPTS.json','utf8'));
assert.strictEqual(M.length,12,'12 keys');
for(const m of M){ const b=fs.readFileSync(R+m.file); assert.strictEqual(b.length,m.bytes,m.key); assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),m.sha256,m.key); assert(g.includes(`'${m.file}'`)||g.includes(`"url":"${m.file}"`),'literal url '+m.key); }
for(const r of P){ assert(/^ElevenLabs /.test(r.provider),'ElevenLabs only'); assert(fs.statSync(R+'assets/incoming/audio_a40/'+r.file).size===r.bytes,r.file); }
assert.strictEqual(P.filter(r=>r.key.startsWith('sfx_a40_')).length,30,'3 takes per SFX');
for(const m of M.filter(m=>m.role==='voice'))assert(m.sttWordMatch>=.9&&m.model==='eleven_v4',m.key);
assert(g.includes("a40(name,vol=.45,gap=.25){")&&g.includes("this.playFile('sfx_a40_'+name,vol,1)"),'Sfx.a40');
const has=(s,m)=>assert(g.includes(s),m);
for(const k of ['greed_offer','greed_take','greed_payout','oath_appear','oath_swear','oath_refuse','wraith_die','thief_escape','twin_rise','twin_die'])has(`Sfx.a40?.('${k}'`,'hook '+k);
has("this.rubyFirstVo?.('greed_first');",'Ruby greed first'); has("this.rubyFirstVo?.('oath_first');",'Ruby oath first');
has('"vo_ruby_react_greed_first_1":{"url":"assets/audio/acting/vo_ruby_react_greed_first.mp3"','catalog greed'); has('"vo_ruby_react_oath_first_1":{"url":"assets/audio/acting/vo_ruby_react_oath_first.mp3"','catalog oath');
// rubyFirstVo: once per save, only counts when Ruby actually spoke
const i=g.indexOf('\n  rubyFirstVo(')+3,src=g.slice(i,g.indexOf('\n',i));
const Save={data:{},save(){}}; const proto=new Function('Save','return {'+src+'}')(Save); let spoke=0,on=false; const S=Object.assign(Object.create(proto),{rubyVoiceReact:()=>{ if(on)spoke++; return on; }});
assert.strictEqual(S.rubyFirstVo('greed_first'),false,'Ruby off'); on=true; assert.strictEqual(S.rubyFirstVo('greed_first'),true); assert.strictEqual(S.rubyFirstVo('greed_first'),false,'only once'); assert.strictEqual(spoke,1);
console.log('a40-audio: ok');
