// v8.3.284: the defeat tip names Chapter 1 stages like the rest of the game
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const label=src.match(/const STAGE_LABEL=[^;]+;/)[0],st=Array(8).fill({}),S={threads:()=>0,talCanBuy:()=>false},G=new Function('Save','UPG_ORDER','STAGES',label+'return class{'+m('powerAdvice')+'}')(S,[],st),g=new G();
assert(g.powerAdvice(1).text.includes('Replay C1-1 '));assert(g.powerAdvice(5).text.includes('Replay C1-5 '));assert(g.powerAdvice(6).text.includes('Replay C2-1 '));
/* every Save.x() call in the game must exist on the real Save (a stub hid Save.stageLab, which froze the defeat page) */
{const i=src.indexOf('const Save = {'),b=src.slice(i,src.indexOf('\n};',i)),have=new Set([...b.matchAll(/(?:^|[,{]\s*|\n\s*)(?:async\s+)?([A-Za-z_]\w*)\s*(?:\(|:)/g)].map(x=>x[1]));for(const x of src.matchAll(/\bSave\.([A-Za-z_]\w*)\s*=[^=]/g))have.add(x[1]);
assert.deepEqual([...new Set([...src.matchAll(/\bSave\.([A-Za-z_]\w*)\(/g)].map(x=>x[1]))].filter(x=>!have.has(x)),[],'missing on Save');}
console.log('advice-label-83284 ok');
