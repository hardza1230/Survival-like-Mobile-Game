// v8.3.114 owner 6 Dec: power score counts the newer systems (Unique cooldown, Support, boss damage, dash, speed, heal, revive)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('const POWER_SCALES_ENEMY=false;'),'power never scales enemies');
const a=s.indexOf('const POWER_UQ_SHARE='),b=s.indexOf('return {o,d}; }',a)+16;assert(a>0&&b>a);
const mk=(save)=>vm.runInNewContext(s.slice(a,b)+';powerExtras',{Math,Save:save,BALANCE:{moveSpeed:200}});
const f=mk({data:{character:'strawberry'},supportHero:()=>'mint',rankHas:()=>false});
const base={baseSpeed:200};const r0=f(base);
assert(Math.abs(r0.o-1)<1e-9&&Math.abs(r0.d-1)<1e-9,'base hero with a support scores 1');
assert(mk({data:{},supportHero:()=>null,rankHas:()=>false})(base).o<1,'no support lowers offense');
assert(f({baseSpeed:200,uniqueCdMul:.75}).o>1,'faster Unique raises offense');
assert(f({baseSpeed:200,supportCdMul:.75}).o>1,'faster support raises offense');
assert(f({baseSpeed:200,bossDmg:.3}).o>1,'boss damage counts');
assert(f({baseSpeed:200,dashCdMul:.75}).d>1,'dash counts');
assert(f({baseSpeed:230}).d>1,'speed counts');
assert(f({baseSpeed:200,lowHpGuard:.15}).d>1,'guard counts');
assert(mk({data:{},supportHero:()=>'mint',rankHas:k=>k==='revive'})(base).d>1.29,'revive counts');
console.log('power-extras-83114 ok');
