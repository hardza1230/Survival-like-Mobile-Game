const fs=require('fs'),vm=require('vm'),assert=require('assert');
const R=p=>fs.readFileSync(p,'utf8'),s8=R('src/08-economy-gear-shop.js'),hub=R('src/21-game-menu-hub.js'),foe=R('src/28-game-combat-enemies.js');
/* curse: 35%, replaces one row, never a single-row item */
const cut=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a))),c={Math};vm.createContext(c);
vm.runInContext("const FORGE_BAD_DEFS=[{id:'b_x',slots:['ring'],tiers:[[2,4]]}];"+cut(s8,'const CURSE_DROP','function allAffixDefs')+';this.f=curseAffixes;this.g=gearCursed;this.p=CURSE_DROP',c);
assert.equal(c.p,.35);
const mk=n=>Array.from({length:n},(_,i)=>({id:'f_'+i,t:1,v:5,line:i}));
let a=mk(3);assert(c.f(a,'ring',()=>.34));assert.equal(a.length,3);assert.equal(a.filter(x=>x.id==='b_x').length,1);const b=a.find(x=>x.id==='b_x');assert(b.v>=2&&b.v<=4&&b.line===a.indexOf(b)&&b.t===0);assert(c.g({affixes:a}));
a=mk(3);assert(!c.f(a,'ring',()=>.35));assert(!c.g({affixes:a}));assert(!c.f(mk(1),'ring',()=>0));
assert(foe.includes("!opts.gacha&&!opts.tradeLv&&!opts.shop&&this.state!=='menu'&&!extra.affixes&&Save.modRerollOpen?.()"));
/* upgrade tabs: hidden until owned, then kept */
const m=cut(hub,'  upgradeTabs(){','  drawUpgradeTabs(active){'),W={marks:{},gems:{},seedBoard:[]},d={W,open:false,Save:{data:{gearItems:[]}}};vm.createContext(d);
vm.runInContext("const RIFT_HUNTERS=[{k:'h'}],SEED_GEMS=[{name:'r'}];function sideWallet(){return W}function jewelOpen(){return open}const o={"+m+"};this.t=()=>o.upgradeTabs().map(x=>x[0]).join()",d);
assert.equal(d.t(),'');d.open=true;W.marks.h=1;W.gems.r=2;assert.equal(d.t(),'jewel,ench,seed');W.marks.h=0;W.gems.r=0;assert.equal(d.t(),'jewel,ench,seed');
assert(!/this\._seedPage='(seed|jewel)';this\.buildGate/.test(hub),'moved out of the Rift page');
/* gates cover the real opening on every map, both mirrors */
const g={Math,TAU:Math.PI*2};vm.createContext(g);const dr=R('src/12-dream.js');
vm.runInContext(dr.split('\n').filter(l=>l.startsWith('function dreamNear')).join('\n')+'\n'+R('src/13-story-map.js')+';this.B=smapBuild;this.N=dreamNear',g);
for(let i=0;i<10;i++)for(const mir of [false,true])for(const alt of [0,1]){const M=g.B(i,mir,[alt,alt,alt,alt]),U={parts:M.parts};
  for(const q of [...M.gates.filter(Boolean),M.seal])for(const s of [-1,1]){const e=q.hw+26;assert(g.N(U,q.x-Math.sin(q.a)*s*e,q.y+Math.cos(q.a)*s*e),'C1-'+(i+1)+' gate end is inside the wall');assert(q.hw<=260);}}
console.log('curse-upgrade-83259 ok');
