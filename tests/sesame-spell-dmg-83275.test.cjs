// v8.3.275 owner: Sesame spells deal 25% less; basic attack and cooldowns unchanged
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),s=fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8');
const line=a=>{const i=s.indexOf(a);assert(i>=0,a);return s.slice(i,s.indexOf('\n',i));};
const C={sesRuneEnemyValid:()=>true}; vm.createContext(C);
vm.runInContext(s.slice(s.indexOf('const SES_RUNE_RECIPES={'),s.indexOf('const SES_RUNE_CARDS=['))+'\nclass K{'+line('  sesRuneDamage(e,d,key,orbDamage){')+'};this.K=K;this.R=SES_RUNE_RECIPES;',C);
const hit=(key,e={})=>{const k=new C.K();let out;Object.assign(k,{state:'play',_sesRune:{},player:{},damage(_,d){out=d;}});k.sesRuneDamage(e,100,key,1);return +out.toFixed(6);};
for(const k of Object.keys(C.R)){const r=C.R[k].role;assert.equal(hit(k),75,k);assert.equal(hit(k,{isBoss:true}),+(75*(r==='Boss'?1.65:r==='Clear'?.8:1)).toFixed(6),k+' boss');}
assert.equal(hit('orb_reprise'),75); assert.equal(hit('rainbow_flare'),100,'basic attack unchanged');
assert.deepEqual(Object.values(C.R).map(r=>r.cd),[14,10,18,12,14,12,12,12,18,16].map(v=>Math.round(v*14)/10),'cooldowns unchanged');
console.log('sesame spell damage ok');
