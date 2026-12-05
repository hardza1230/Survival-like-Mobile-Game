// v8.3.54 owner: Lead + Support system (support slot after C1-2, assist every 25 s at 40% Unique, +5% passive by style, scales with the support hero's level)
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('const SUPPORT_ON=true, SUPPORT_UNLOCK_STAGE=1, SUPPORT_CD=25, SUPPORT_POWER=.4, SUPPORT_PASSIVE=.05, SUPPORT_LV_STEP=.04;'),'owner numbers');
for(const h of ['momo','mint','cocoa','taro','yuzu','sesame'])assert(new RegExp('\\b'+h+':\\{name:').test(s.slice(s.indexOf('const SUPPORT_KIT='),s.indexOf('const SUPPORT_KIT=')+2000)),'kit '+h);
assert(s.includes('  supportOpen(){')&&s.includes('  supportHero(main){'),'save helpers');
assert(s.includes("id===m"),'support cannot be the hero you play');
assert(s.includes('  supportAssist(){')&&s.includes('mul=SUPPORT_POWER*(1+SUPPORT_LV_STEP*(lv-1))'),'assist scales with support level');
assert(s.includes("if(this._supId&&!this._inTutorial){ if(SUPPORT_MANUAL)this.supportChargeTick?.(dt); else { this._supT=(this._supT||0)+dt; if(this._supT>=SUPPORT_CD*(this._delveShrine==='overdrive'?0.6:1))"),'assist timer, not in tutorial (v8.3.88 manual charge)');
assert(s.includes("Save.data.support=on?null:id;")&&s.includes("z.tag='hero_support'"),'support picker on the Heroes tab (v8.3.58)');
assert(s.includes("Support hero unlocks after clearing C1-2"),'locked hint');
assert(s.includes("if(p._supHpMul>1)p.maxhp=Math.round(p.maxhp*p._supHpMul);"),'cocoa passive');
console.log('support ok');
