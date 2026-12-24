// v8.3.211: ดาเมจจากการ์ด/Relic ไม่โตตามด่านเอง (พลังอาวุธคูณใน damage() แล้ว)
const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const line=src.split('\n').find(l=>/^  relicDmg\(mul\)\{/.test(l));assert(line);
const body=line.slice(line.indexOf('{')+1,line.indexOf('}'));
const f=new Function('mul',body);
const at=(stageIndex,o={})=>f.call({level:35,player:{dmgMul:1.98},stageIndex,...o},6);
assert.strictEqual(at(0),at(10));assert.strictEqual(at(4),at(14));
assert(Math.abs(at(10)-62.5*1.98*6)<1e-9);
assert(at(10,{level:10})<at(10));
assert(/condDmgMul\(e\)\*\(this\._frDmg\?1:\(this\.player\.powerMul\|\|1\)\)/.test(src));
console.log('card-damage-83211 ok');
