// v8.3.91 owner: wheel buffs (30 s) + penalty slots with compensation (Dokapon-like) · Sugar ×1.5 · no penalties in Chapter 1
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes('const WHEEL_SUGAR_MUL=1.5, WHEEL_BUFF_SEC=30,'),'owner numbers');
for(const id of ['wRush','wSwift','wMagnet','wShell','wSticky','wAmbush','wSour'])assert(s.includes("{id:'"+id+"'"),id);
assert(s.includes('S=n=>Math.round(n*(1+si*0.3)*dr*WHEEL_SUGAR_MUL)'),'all sugar ×1.5');
assert(s.includes("filter(p=>!(p.bad&&(this.stageIndex||0)<"),'no penalties in Chapter 1');
assert(s.includes('this.wheelBuffTick?.();')&&s.includes('this.player.baseSpeed*(this._wheelSpd||1)'),'timed buffs tick + speed hook');
assert(s.includes('if(e&&e._wheelAmbush)this.wheelAmbushKill?.(e);'),'ambush reward on last elite');
// timed buff logic
const vm=require('node:vm');const a=s.indexOf('  wheelBuff(k,sec,apply){'),b=s.indexOf('  wheelAmbush(){');
const T=vm.runInNewContext('(class{'+s.slice(a,b)+'})');const t=new T();t.elapsed=0;let v=1;
t.wheelBuff('swift',30,()=>{v*=1.2;return()=>{v/=1.2;};});t.wheelBuff('swift',30,()=>{v*=1.2;return()=>{v/=1.2;};});assert.equal(v,1.2,'stacking refreshes, not doubles');
t.elapsed=29;t.wheelBuffTick();assert.equal(v,1.2);t.elapsed=30.1;t.wheelBuffTick();assert(Math.abs(v-1)<1e-9,'undone on expiry');
console.log('wheel 8391 ok');
