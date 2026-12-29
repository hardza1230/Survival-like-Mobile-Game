// v8.3.63 owner: support jumps in (dust), cut-in band (short slow), ~1 s cast, releases the chosen Unique look at the same 40% power, jumps out; Unique picked on the Heroes tab
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('SUPPORT_JUMP_MS=350,SUPPORT_CAST_MS=1500,SUPPORT_CUTIN_SLOW_MS=950;'),'timings');
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame'])assert(new RegExp('\\b'+h+":\\[\\{id:'").test(s.slice(s.indexOf('const SUPPORT_UQ='),s.indexOf('SUPPORT_JUMP_MS'))),'uniques '+h);
assert(s.includes('  supportCutin(id,uq,col,o={}){')&&s.includes('  supportBuff(id,kit,ax,ay){')&&!s.includes('  supportRelease('),'v8.3.90 pieces: cut-in + buff (Unique release removed)');
assert(!s.includes("z2.tag='hero_support_uq_'+u.id"),'v8.3.90 Unique picker removed from Heroes');
assert(s.includes("if(this._supBusy)return false; this._supBusy=true;"),'one assist at a time');
console.log('support v2 ok');
