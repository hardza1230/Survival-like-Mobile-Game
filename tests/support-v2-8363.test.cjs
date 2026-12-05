// v8.3.63 owner: support jumps in (dust), cut-in band (short slow), ~1 s cast, releases the chosen Unique look at the same 40% power, jumps out; Unique picked on the Heroes tab
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('SUPPORT_JUMP_MS=350,SUPPORT_CAST_MS=1500,SUPPORT_CUTIN_SLOW_MS=950;'),'timings');
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame'])assert(new RegExp('\\b'+h+":\\[\\{id:'").test(s.slice(s.indexOf('const SUPPORT_UQ='),s.indexOf('SUPPORT_JUMP_MS'))),'uniques '+h);
assert(s.includes('  supportUq(id){')&&s.includes('  supportCutin(id,uq,col){')&&s.includes('  supportRelease(id,kit,uq,ax,ay){'),'pieces');
assert(s.includes('mul=SUPPORT_POWER*(1+SUPPORT_LV_STEP*(lv-1))'),'same power');
assert(s.includes("z2.tag='hero_support_uq_'+u.id")&&s.includes('(Save.data.supportUq||(Save.data.supportUq={}))[id]=u.id'),'picker on Heroes');
assert(s.includes("if(this._supBusy)return false; this._supBusy=true;"),'one assist at a time');
console.log('support v2 ok');
