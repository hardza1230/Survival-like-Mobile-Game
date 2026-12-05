// v8.3.90 owner: Support buffs (8 s) instead of a Unique · boss zoom +10% · Overflow Cream ignores regen · Taro Ball Lightning 40% slower
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
const cfg=s.slice(s.indexOf('const SUPPORT_BUFF_SEC=8'),s.indexOf('sesame:{name:\'Rune Focus\'')+200).split('}};')[0]+'}};';
const ctx={};vm.runInNewContext(cfg.replace('const SUPPORT_BUFF_SEC','this.SUPPORT_BUFF_SEC').replace('const SUPPORT_BUFF=','this.SUPPORT_BUFF='),ctx);
assert.equal(ctx.SUPPORT_BUFF_SEC,8);const B=ctx.SUPPORT_BUFF;
assert.equal(B.momo.atkSpd,.25);assert.equal(B.momo.crit,.15);
assert.equal(B.mint.shield,.20);assert.equal(B.mint.slow,.30);
assert.equal(B.cocoa.taken,.35);assert(B.cocoa.knock>0);
assert.equal(B.taro.area,.30);assert.equal(B.taro.dmg,.15);
assert.equal(B.yuzu.heal,.15);assert.equal(B.yuzu.regen,.02);
assert.equal(B.sesame.uqCut,.5);assert.equal(B.sesame.cd,.30);
assert(s.includes("this.supportBuff(id,kit,gx,gy-(sp.displayHeight||70)*.55);"),'cast applies the buff');
assert(s.includes('  supportBuffEnd(){')&&s.includes("for(const f of b.undo||[])"),'every stat is undone at the end');
assert(s.includes("if(this._supShield>0&&this._supBuff){"),'Mint shield absorbs damage');
assert(s.includes("*(this._supMint?this.supMintSlow(e):1)"),'Mint slows nearby foes');
assert(s.includes('const BOSS_ZOOM_IN=1.10;')&&s.includes('0.58*1.2/1.08*BOSS_ZOOM_IN'),'boss zoom +10%');
assert(s.includes('forgeHeal(this,regenPerSec*dt,false)'),'regen never feeds Overflow Cream');
assert(s.includes('const TARO_SENTRY_SLOW=1.4;')&&s.includes('pulse:Math.max(.65*TARO_SENTRY_SLOW,base.unitC*1.15*TARO_SENTRY_SLOW/fire)'),'Taro sentry 40% slower');
console.log('support buff 8390 ok');
