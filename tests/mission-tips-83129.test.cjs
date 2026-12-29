// v8.3.129 Fun Audit: planned early-wave tips replace the mission text (src/23 setupWaveObjective), so they must match the real rules
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s11=rd('11-wave-objectives.js'),s05=rd('05-assets-audio-loading.js'),s24=rd('24-game-missions.js');
const plan=(s11.match(/const CH1_EARLY_WAVE_PLAN=\{[\s\S]*?\n\};/)||[''])[0];ok(!!plan,'CH1_EARLY_WAVE_PLAN found');
ok(!plan.includes('slam its gates')&&!plan.includes('Hunt the Herald'),'Herald tip no longer tells players to attack it');
ok(plan.includes("type:'hungerHerald',tip:'The Herald can’t be hurt — beat the glowing monsters it powers up.'"),'Herald tip says it cannot be hurt');
ok(s24.includes('The 📯 Herald can’t be hurt'),'Herald really cannot be hurt (tip agrees with the mission)');
ok(!plan.includes('glowing ring to charge the furnace seal'),'Capture tip no longer describes the old ring');
ok(/const CAPTURE_CRACK=true/.test(s05)&&plan.includes("type:'capture',tip:'The crack spreads on its own. Clear each hole and seal the last one.'"),'Capture tip matches Hunger Crack mode');
ok(!/[฀-๿]/.test(plan),'no Thai letters in player-facing tips');
if(bad){console.error('mission-tips-83129: '+bad+' failed');process.exit(1);}console.log('mission-tips-83129: ok');
