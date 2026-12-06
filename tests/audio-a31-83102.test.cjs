// v8.3.102 A31 (ElevenLabs via API, owner picked takes): Strawberry shot 3 + bounce 2 + cute level-up 2
const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('game.js','utf8');
const keys=['momo_shot_1','momo_shot_2','momo_shot_3','momo_hit_1','momo_hit_2','levelup','levelup_alt'].map(k=>'sfx_a31_'+k);
for(const k of keys){assert(src.includes(`${k}: 'assets/audio/sfx/a31/${k}.mp3'`),k+' registered');assert(fs.existsSync(`assets/audio/sfx/a31/${k}.mp3`),k+' file');}
const man=JSON.parse(fs.readFileSync('assets/incoming/audio_a31/MANIFEST.json','utf8'));const sel=Object.fromEntries(man.map(e=>[e.key.replace('sfx_a31_',''),e.selectedTake]));
assert.deepEqual(sel,{levelup:1,levelup_alt:1,momo_hit_1:2,momo_hit_2:2,momo_shot_1:1,momo_shot_2:1,momo_shot_3:3},'owner take picks');
assert(src.includes('"momo_shot":3,"momo_hit":2,')&&src.includes("A21_PRE={momo_shot:'sfx_a31_',momo_hit:'sfx_a31_'}")&&src.includes("A21_HERO={momo:['momo_shot','momo_hit','momo_ricochet',"),'families + lazy per hero');
assert(src.includes("const pre=(typeof A21_PRE!=='undefined'&&A21_PRE[fam])||'sfx_a21_'"),'picker prefix');
assert(src.includes("this.hero==='momo'?'momo_shot':null")&&src.includes("(fam==='momo_shot'?this.a21Pick('momo_ricochet'):null)"),'shot uses A31, falls back to A21');
assert(src.includes("this.playFile(this._lvAlt?'sfx_a31_levelup':'sfx_a31_levelup_alt',0.46,1)&&!this.playFile('sfx_levelup',0.46,1)"),'level-up alternates, old file fallback');
assert(/clear\(\)\{[^\n]*playFile\('sfx_levelup',0\.42\)/.test(src),'stage clear keeps old file');
assert(src.includes("(Sfx.a21?.('momo_hit',.3,.06)||Sfx.bp?.('strawberry_ricochet_bounce'")&&src.includes("if(this.character==='momo')Sfx.a21?.('momo_hit',.3,.06);"),'bounce sound, 60 ms gap');
assert(src.includes(",'sfx_a31_levelup','sfx_a31_levelup_alt');"),'level-up loaded with stage audio');
console.log('Audio A31 8.3.102: 7 sounds, owner takes, shot/bounce/level-up hooks with fallbacks passed');
