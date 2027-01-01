// v8.3.133 A37 Hunger Rift audio (owner 9 Dec, ElevenLabs): 9 SFX + Rift music loop + 5 Ruby lines (eleven_v4)
// wired into the gate run; files are play-only (no code-made fallback), music is lazy (bgm_), Rift keeps its track after missions
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const root=__dirname+'/..',s=fs.readFileSync(root+'/game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
const SFX=['gate_open','layer_up','honey_pool','lava_burst','ice_shard','root_grab','boss_rise','rift_clear','stone_form'];
for(const k of SFX){const u='assets/audio/sfx/a37/sfx_a37_'+k+'.mp3';assert(s.includes("sfx_a37_"+k+": '"+u+"'"),'registered '+k);assert(fs.statSync(root+'/'+u).size>2000,'file '+k);}
assert(s.includes("bgm_hr_rift: 'assets/audio/bgm/hr_a37/bgm_hr_rift.mp3'"),'music registered');const mb=fs.statSync(root+'/assets/audio/bgm/hr_a37/bgm_hr_rift.mp3').size;assert(mb>300000&&mb<1200000,'music size '+mb);
// Ruby lines in the catalog, files present, eleven_v4 recorded in the ledger
for(const k of ['open','layer','boss','clear','stone']){const m=new RegExp('"vo_ruby_react_hr_'+k+'_1":\\{"url":"(assets/audio/acting/vo_ruby_react_hr_'+k+'\\.mp3)"').exec(s);assert(m,'catalog '+k);assert(fs.statSync(root+'/'+m[1]).size>4000,'voice file '+k);}
const led=JSON.parse(fs.readFileSync(root+'/assets/incoming/audio_a37/PROMPTS.json','utf8'));assert(led.filter(r=>r.key.startsWith('vo_')).every(r=>r.parameters.model_id==='eleven_v4'),'voices are eleven_v4');
assert.equal(led.filter(r=>r.key.startsWith('sfx_a37_')).length,27,'3 takes per SFX');assert(!JSON.stringify(led).match(/xi-api-key|sk_[a-z0-9]{20}/i),'no key in ledger');
// Sfx.a37 plays the file only
const a37=/\n  a37\(name,vol=\.4,gap=\.25\)\{[^\n]*/.exec(s)[0];assert(a37.includes("playFile('sfx_a37_'+name"),'a37 plays file');assert(!/tone\(|startBgm/.test(a37),'no synth fallback');
// gate run plays the cues: open + music + Ruby, layer, first hazard of a batch only, root grab, boss, payout
const calls=[],ruby=[];const ctx={Math,Save:{data:{},save(){}},GATE_LEN:3,GATE_BOSS_HP:1.5,GATE_REWARD:{cur:3,box:1,sugar:2},
  GATE_RULE:{lava:{every:6,n:3,r:80,txt:'Lava'}},gateCur:()=>2,hrDef:()=>({em:'🔴',name:'Chili',map:'Chili Furnace',boss:'The Chili Furnace Giant',tint:0xff7a5a,rule:'lava'}),delveMul:()=>({dmg:1}),delveLoot:()=>({tier:'epic'}),
  Sfx:{a37:(n)=>{calls.push(n);return true;},playMissionBgm:(k)=>{calls.push(k);return true;},playStageBgm:()=>calls.push('stage'),orderCue(){}}};
const G=vm.runInNewContext('(class G{'+['gateSetupRun','gateTick','gateBossSetup','gatePayout','gateTele','missionMusicEnd'].map(method).join('\n')+'})',ctx);
const g=new G(),later=[];g.time={delayedCall:(ms,f)=>later.push(f)};g.player={x:0,y:0};g.state='play';g.showBanner=()=>{};g.spawnHazard=()=>{};g.rubyVoiceReact=(e)=>ruby.push(e);
g._gateRun={k:'r',rule:'lava',d:5,layer:1,t:0,pools:[]};g.gateSetupRun();later.splice(0).forEach(f=>f());assert.deepEqual(calls.splice(0),['gate_open','bgm_hr_rift'],'open cue + Rift music');assert.deepEqual(ruby.splice(0),['hr_open']);
g.gateTick(.1,.1);assert.equal(later.length>=1,true);later.splice(0).forEach(f=>f());assert.deepEqual(calls.splice(0),['lava_burst'],'one lava sound per batch of 3');
g._gateRun.t=0;g.gateTick(.1,.5);later.splice(0).forEach(f=>f());assert.deepEqual(calls.splice(0),['layer_up','lava_burst']);assert.deepEqual(ruby.splice(0),['hr_layer']);
const b={hp:100,setTint(){}};g.gateBossSetup(b);assert.deepEqual(calls.splice(0),['boss_rise']);assert.deepEqual(ruby.splice(0),['hr_boss']);
g.sugarStage=10;g.grantCurrencyReward=()=>{};g.grantGear=()=>true;g.gatePayout();assert.deepEqual(calls.splice(0),['rift_clear']);
// a side mission ending inside the Rift goes back to the Rift track, not the stage track
g._missionBgm='bgm_m_breach';g.missionMusicEnd(true);assert.deepEqual(calls.splice(0),['bgm_hr_rift']);g._gateRun=null;g._missionBgm='x';g.missionMusicEnd(false);assert.deepEqual(calls.splice(0),['stage']);
// Ruby: hr_clear replaces bossdown in a Rift and counts as a big moment · stone voice only outside a Rift
assert(method('onBossDown').includes("if(this._gateRun)this.rubyVoiceReact?.('hr_clear',1800); else this.rubyVoiceReact?.('bossdown',1800);"));assert(method('rubyVoiceReact').includes("ev==='hr_clear'"));
const hm=method('hmSplinters');assert(hm.includes("Sfx.a37?.('stone_form'")&&hm.includes("this.a12?.('lg_hunger_stone'")&&hm.includes("if(!this._gateRun)this.rubyVoiceReact?.('hr_stone'"),'stone cue + Ruby');
console.log('hunger-rift-audio-83133 ok');
