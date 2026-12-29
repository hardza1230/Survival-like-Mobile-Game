// v8.3.276 owner: Upgrade page with less text (Gumdrops, Enchant, Heart Seed, Equipment)
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),s=fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8');
const cut=(a,b)=>{const i=s.indexOf(a);assert(i>=0,a);return s.slice(i,s.indexOf(b,i));};
const C={}; vm.createContext(C);
vm.runInContext(cut('const MOD_EFFECT=','function modDesc(')+';this.E=MOD_EFFECT;this.M=MOD_SHORT;this.f=modShort;this.g=modLine;',C);
for(const [k,t] of Object.entries(C.M)){ assert(C.E[k],k+' is a real mod'); assert(t.length<=32,k+' short: '+t); assert.equal(t.includes('{v}'),C.E[k].includes('{v}'),k+' keeps its number'); }
for(const [k,t] of Object.entries(C.E))assert((C.M[k]||t).length<=32,k+' fits a row: '+(C.M[k]||t));
const d={id:'f_executioner',fmt:v=>'+'+v+'%'}; assert.equal(C.f(d,10),'+10% damage vs HP under 30%'); assert.equal(C.g(d,10),'+10% damage to enemies below 30% HP','full text stays');
assert.equal(C.f({id:'x',label:'Odd'},3),C.g({id:'x',label:'Odd'},3),'unknown mod falls back');
// only owned Gumdrops are listed, every kind has a color
const J={}; vm.createContext(J); vm.runInContext(cut('const GRUDGE_MODS=','function grudgeMod(')+cut('const JEWEL_LV=','function jewelOpen(')+';this.o=jewelOwned;this.K=CRACK_JEWELS;this.L=JEWEL_COL;',J);
const w={jewels:Object.fromEntries(J.K.map(m=>[m[1],[0,0,0]]))}; assert.equal(J.o(w).length,0); w.jewels.armor=[2,0,1];
assert.deepEqual(JSON.parse(JSON.stringify(J.o(w))),[{k:'armor',l:3,n:1},{k:'armor',l:1,n:2}]); for(const m of J.K)assert(J.L[m[1]],m[1]);
const pg=s.slice(s.indexOf('  buildSeedPage('),s.indexOf('  buildSideGates(')); assert(!pg.includes("'Empty'")); assert.equal(pg.split('this.pageHelp(').length-1,3,'three pages with a ? popup');
for(const t of ['It is permanent','are spent, even if you lose','Swapping is free'])assert(pg.includes(t),'rule kept: '+t);
console.log('upgrade tidy ok');
