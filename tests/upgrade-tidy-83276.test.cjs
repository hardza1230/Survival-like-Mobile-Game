// v8.3.276 owner: Upgrade page with less text (Gumdrops, Enchant, Heart Seed, Equipment)
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),s=fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8');
const cut=(a,b)=>{const i=s.indexOf(a);assert(i>=0,a);return s.slice(i,s.indexOf(b,i));};
const C={}; vm.createContext(C);
vm.runInContext(cut('const MOD_EFFECT=','function modDesc(')+';this.E=MOD_EFFECT;this.M=MOD_SHORT;this.f=modShort;this.g=modLine;',C);
for(const [k,t] of Object.entries(C.M)){ assert(C.E[k],k+' is a real mod'); assert(t.length<=32,k+' short: '+t); assert.equal(t.includes('{v}'),C.E[k].includes('{v}'),k+' keeps its number'); }
for(const [k,t] of Object.entries(C.E))assert((C.M[k]||t).length<=32,k+' fits a row: '+(C.M[k]||t));
const d={id:'f_executioner',fmt:v=>'+'+v+'%'}; assert.equal(C.f(d,10),'+10% damage vs HP under 30%'); assert.equal(C.g(d,10),'+10% damage to enemies below 30% HP','full text stays');
assert.equal(C.f({id:'x',label:'Odd'},3),C.g({id:'x',label:'Odd'},3),'unknown mod falls back');
const pg=s.slice(s.indexOf('  buildSeedPage('),s.indexOf('  buildSideGates(')); assert(!pg.includes("'Empty'")); const cp=s.slice(s.indexOf('  buildCardPage('),s.indexOf('  cardPickPanel(')); assert.equal(pg.split('this.pageHelp(').length-1,2,'Enchant and Heart Seed with a ? popup'); assert.equal(cp.split('this.pageHelp(').length-1,1,'Cards with a ? popup');
for(const t of ['It is permanent','are spent, even if you lose','Taking a card out is free'])assert((pg+cp).includes(t),'rule kept: '+t);
console.log('upgrade tidy ok');
