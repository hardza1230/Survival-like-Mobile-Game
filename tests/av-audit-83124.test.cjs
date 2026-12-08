// v8.3.124 visual/audio audit: opening + stage-entry sounds are warmed on the title screen; post-boss story does not bring back boss music
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s23=rd('23-game-run-waves.js'),s21=rd('21-game-menu-hub.js');
const m=s23.match(/  warmEntryAudio\(\)\{[^\n]*\n/);ok(!!m,'warmEntryAudio exists');
if(m){ const loaded=[];let started=0;const sc={cache:{audio:{exists:k=>k==='sfx_a20_steps'}},load:{audio:(k,u)=>loaded.push(k),isLoading:()=>false,start:()=>started++}};
  const ASSET_AUDIO={sfx_a20_curtain_in:'a',sfx_a20_steps:'b',sfx_a27_cine_reveal:'c',sfx_story_title:'d',sfx_stage_title:'e',sfx_login_open:'h',sfx_hit:'f',bgm_main:'g'};
  const f=new Function('ASSET_AUDIO','verUrl','return {'+m[0].trim()+'}.warmEntryAudio;')(ASSET_AUDIO,u=>u);f.call(sc);
  ok(loaded.sort().join()==='sfx_a20_curtain_in,sfx_a27_cine_reveal,sfx_login_open,sfx_stage_title,sfx_story_title','loads only missing entry/opening sfx: '+loaded); ok(started===1,'starts loader'); f.call(sc); ok(started===1,'only once'); }
ok(/buildTitle\(\)[\s\S]{0,4000}this\.time\?\.delayedCall\?\.\(600,\(\)=>this\.warmEntryAudio\?\.\(\)\);/.test(s21),'title screen warms entry audio');
ok(s23.includes("if(pm&&this.mode==='reward'&&!this.boss&&typeof bgmKeyFor==='function'&&/_boss|^bgm_boss|^bgm_[mb]\\d/.test(pm)){pm=bgmKeyFor('stage',(this.stageIndex||0)+1)||pm;Sfx._bgmIntense=false;}"),'post-boss comic restores stage music, not boss music');
const re=/_boss|^bgm_boss|^bgm_[mb]\d/;ok(re.test('bgm_c11_boss')&&re.test('bgm_c2_boss')&&re.test('bgm_m01')&&!re.test('bgm_s06')&&!re.test('bgm_c11_stage')&&!re.test('bgm_main'),'boss-track pattern');
if(bad)process.exit(1);console.log('av-audit-83124: ok');
