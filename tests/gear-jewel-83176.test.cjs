// v8.3.176 A41 audio of the Rift gates (the permanent Gumdrops of the same release became monster cards in v8.3.292: monster-cards-83292)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');const R=__dirname+'/../',s=fs.readFileSync(R+'game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
// A41 audio
const M=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a41/MANIFEST.json','utf8')),P=JSON.parse(fs.readFileSync(R+'assets/incoming/audio_a41/PROMPTS.json','utf8'));assert.equal(M.length,6);assert.equal(P.length,18);assert(P.every(r=>/^ElevenLabs /.test(r.provider)));
for(const m of M){const b=fs.readFileSync(R+m.file);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),m.sha256,m.key);assert(s.includes(`${m.key}: '${m.file}'`),m.key);}
assert(method('gateSetupRun').includes("+'_open',.5,1)")&&method('gateBossSetup').includes("+'_boss',.55,2)"));
console.log('gear-jewel-83176: ok');
