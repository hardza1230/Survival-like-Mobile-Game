// v8.3.59 wire A24 / A26 / A27 audio + art 97 / 101 / 102 / 103
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');const s=fs.readFileSync('game.js','utf8');
const chk=(b,n)=>{ const m=JSON.parse(fs.readFileSync('assets/incoming/'+b+'/MANIFEST.json','utf8')); assert.equal(m.length,n,b); for(const r of m){ const d=fs.readFileSync('assets/incoming/'+b+'/'+r.file); assert.equal(d.length,r.bytes,r.key); assert.equal(crypto.createHash('sha256').update(d).digest('hex'),r.sha256,r.key); } return m; };
for(const r of chk('audio_story4',26))if(r.key!=='vo_story_s17_2')/* v8.3.243 A44 */assert(s.includes('"'+r.key+'":{"url":"assets/audio/acting/'+r.key+'.mp3","text":'+JSON.stringify(r.text)),'A24 '+r.key);
for(const r of chk('audio_a27',24)){ const u=r.key.startsWith('vo_')?'assets/audio/acting/':'assets/audio/sfx/a27/'; assert(fs.existsSync(u+r.key+'.mp3'),r.key); assert(s.includes(u+r.key+'.mp3'),r.key); }
for(const r of chk('audio_a26',6))assert(s.includes("'assets/audio/sfx/a26/"+r.key+".mp3'"),r.key);
for(const r of chk('cinestory101',40).concat(chk('cinestory102',48))){ const b=r.key.startsWith('cf_s0')||r.key.startsWith('cf_s11')||['cfx_ember_sparks','cfx_ice_glint','cfx_jar_pop'].includes(r.key)?'cinestory101':'cinestory102',u='assets/art/'+b+'/'+r.key+'.webp'; assert(fs.existsSync(u),u); assert(s.includes("'"+u+"'"),u); }
chk('covers103',4); chk('mochi_garden97',4);
assert(s.includes('|garden97|cinestory101|cinestory102|events107'),'menu-lazy');
for(const k of ['s02','s03','s04','s05','s11','s12','s13','s14','s15','s16','s17'])assert(new RegExp('\\n  '+k+":\\{title:'[^']*',cineFull:true,scrollLayers:true,").test(s),'cinematic '+k);
assert(s.includes("cap:'That night, the whole kingdom ate together — and every flavor was home.'"),'feast panel');
assert(s.includes("vo:'vo_story_s00_2',")&&s.includes("this.voicePlay?.(vo,()=>this._mc===mc&&!mc.done&&cs.i===i,mc)"),'cinematic voice');
assert(s.includes("Sfx.playFile?.('sfx_a27_cine_whoosh_'+(1+i%2),.55,1)")&&s.includes("cineHoldSnd(cs,on)"),'A27 cinematic sounds');
assert(s.includes("const vk='vo_a27_pick_'+id;"),'Ruby names the first hero');
assert(s.includes("this.taroZap?.(.5)||Sfx.bp?.('taro_chain'")&&s.includes("  taroHop(){"),'A26 Taro zap');
assert(s.includes("'HUNGER’S MOUTH'")&&!s.includes("playStoryPanel('story_intro_fall'"),'C1-5 panel title, old fall scene gone');
assert(s.includes("this.tuImg('gd97_helpers',i,0,0,44,44)")&&s.includes('  gardenAlbum(){'),'garden art');
assert(s.includes("'Tofu','Sakura','Nori','Yomo','Ume','Kuri'"),'helper names follow the delivered atlas');
console.log('deliveries 8359 ok');
