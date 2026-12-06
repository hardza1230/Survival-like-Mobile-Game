// v8.3.111 A34: the last post-boss shot (sprout + where next) is voiced by Ruby (was typing blips only) · First Planter recast as an old man.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8'),cat=Object.assign({},...[...src.matchAll(/(?:const A07_CATALOG = |Object\.assign\(A07_CATALOG,)(\{"vo_[^\n]*?\})\)?;/g)].map(m=>JSON.parse(m[1])));
const ctx={window:{},navigator:{deviceMemory:8},localStorage:{getItem(){return null;}},STAGE_DECOR:{}};vm.createContext(ctx);
vm.runInContext(src.slice(src.indexOf('const ASSET_IMAGES ='),src.indexOf('class Boot extends'))+';this.r={ASSET_IMAGES,ASSET_FX};',ctx);
const sc=vm.createContext({STAGES:Array.from({length:15},(_,i)=>({chapter:Math.floor(i/5),chapterStage:i%5+1,name:'Stage '+i})),MC_GALLERY:[],ASSET_IMAGES:ctx.r.ASSET_IMAGES,ASSET_FX:ctx.r.ASSET_FX});
const ep=src.indexOf('const STAGE_EPILOGUE =');vm.runInContext(src.slice(src.indexOf('const BOSS_STORIES ='),src.indexOf('function bossStoryLayout('))+';\n'+src.slice(ep,src.indexOf('];',ep)+2),sc);
vm.runInContext(src.slice(src.indexOf('const BOSS_MOTION_BEATS='),src.indexOf('const STAGE_TAGLINES='))+';this.api={bossMotionScene,E:STAGE_EPILOGUE};',sc);
for(let i=0;i<14;i++){const n=String(i+1).padStart(2,'0'),k='vo_ruby_onward_'+n,row=cat[k],s=sc.api.bossMotionScene(i),sh=s.shots[3];
  assert(row,k+' in catalog');assert.equal(row.role,'ruby');assert.equal(row.url,'assets/audio/acting/'+k+'.mp3');assert(fs.existsSync(row.url),row.url);
  assert.equal(sh.voiceKey,k,'onward shot voiced');assert(row.text.includes(sc.api.E[i].why),k+' says the shot’s where-next line');assert(/Heart Seed/.test(row.text));
  assert(row.duration>5000&&row.duration<14000,k+' duration');assert(src.includes("'"+row.url+"'")||src.includes('"'+row.url+'"'));}
assert(!sc.api.bossMotionScene(14).shots.some(sh=>sh.voiceKey),'C3-5 goes straight to the ending comic');
const pr=JSON.parse(fs.readFileSync('assets/incoming/audio_a34/PROMPTS.json','utf8'));
for(const k of ['intro','fight_1','fight_2','fight_3','release','slip_1','slip_2']){const r=pr.find(x=>x.key==='vo_b15_'+k);assert(r&&r.voice_id==='pqHfZKP75CvOlQylNhV4','Planter recast (old male voice) '+k);assert(fs.existsSync('assets/incoming/audio_a34/originals/vo_b15_'+k+'.mp3'));assert.equal(cat['vo_b15_'+k].role,'boss15');}
// v8.3.112: boss-scene voice role comes from the scene id (b00–b14), not the current stageIndex (bestiary replay lost the boss release line)
assert(src.includes("bossRole='boss'+((/^b\\d\\d$/.test(mc.id)?+mc.id.slice(1):(this.stageIndex||0))+1)"),'boss role from scene id');
for(let i=0;i<14;i++){const sh=sc.api.bossMotionScene(i).shots[2],k='vo_b'+String(i+1).padStart(2,'0')+'_release';assert.equal(cat[k].role,'boss'+(i+1));assert(sh.cap.includes(cat[k].text),k);}
console.log('onward-voice-83111 ok');
