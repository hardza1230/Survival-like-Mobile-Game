// v8.3.103 A30 (Ruby fog voice) + A32 (elite affix / Fog Wraith / gold thief SFX) — ElevenLabs via API, owner picked takes
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const src=fs.readFileSync('game.js','utf8');
const keys=['affix_spawn','volatile_warn','volatile_boom','warden_shield','toxic_pool','splitter_pop','wraith_appear','thief_caught'].map(k=>'sfx_a32_'+k);
for(const k of keys){assert(src.includes(`${k}: 'assets/audio/sfx/a32/${k}.mp3'`),k+' registered');assert(fs.existsSync(`assets/audio/sfx/a32/${k}.mp3`),k+' file');}
const pick=m=>Object.fromEntries(JSON.parse(fs.readFileSync(m,'utf8')).map(e=>[e.key,e.selectedTake]));
assert.deepEqual(pick('assets/incoming/audio_a32/MANIFEST.json'),{sfx_a32_affix_spawn:2,sfx_a32_splitter_pop:2,sfx_a32_thief_caught:2,sfx_a32_toxic_pool:3,sfx_a32_volatile_boom:1,sfx_a32_volatile_warn:1,sfx_a32_warden_shield:2,sfx_a32_wraith_appear:3},'A32 owner picks');
assert.deepEqual(pick('assets/incoming/audio_ruby_a30/MANIFEST.json'),{vo_ruby_short_cleanAir:2,vo_ruby_tip_cleanAir:2},'A30 owner picks');
for(const m of ['assets/incoming/audio_a32/MANIFEST.json','assets/incoming/audio_ruby_a30/MANIFEST.json'])for(const e of JSON.parse(fs.readFileSync(m,'utf8'))){const d=m.replace('MANIFEST.json','');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(d+e.file)).digest('hex'),e.sha256,e.key+' delivery hash');}
assert(src.includes('"text":"The fog makes monsters tougher! Hold on, and hunt the Fog Wraiths for more loot!","role":"ruby","duration":5904')&&src.includes('"text":"Survive the fog!","role":"ruby","duration":1593'),'A30 catalog text matches the Fog weather tip');
for(const k of ['vo_ruby_tip_cleanAir','vo_ruby_short_cleanAir'])assert(fs.existsSync('assets/audio/acting/'+k+'.mp3'),k);
assert(src.includes("a32(name,vol=.4,gap=.25){ if(this.muted||this.sv<=0)return true;if(!this._ok('a32_'+name,gap))return true;return this.playFile('sfx_a32_'+name,vol,1); }"),'Sfx.a32 helper, file only (no synth)');
for(const h of ["Sfx.a32?.('affix_spawn',.42,.6)","Sfx.a32?.('warden_shield',.36,.5)","Sfx.a32?.('toxic_pool',.22,.8)","Sfx.a32?.('volatile_warn',.42,.2)","Sfx.a32?.('volatile_boom',.5,.15)","Sfx.a32?.('splitter_pop',.36,.3)","Sfx.a32?.('wraith_appear',.4,1)","Sfx.a32?.('thief_caught',.48,.5)"])assert(src.includes(h),h);
assert(src.includes(",'sfx_a31_levelup','sfx_a31_levelup_alt',...Object.keys(ASSET_AUDIO).filter(k=>k.startsWith('sfx_a32_')));"),'A32 loaded with stage audio (not boot)');
console.log('Audio A30+A32 8.3.103: Ruby fog voice + 8 SFX, owner takes, hooks, stage-lazy passed');
