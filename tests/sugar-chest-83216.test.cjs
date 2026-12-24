// v8.3.216 owner: the Sugar Chest opens with the same smash scene as Silver and Gold; price, odds, iLv, refund unchanged
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const g=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const i=g.indexOf('\n  openGachaReveal(){'),m=g.slice(i,g.indexOf('\n  applyMeta(){',i)),cfg=g.match(/const SUGAR_CHEST_TINT=[^\n]+/)[0];
const spent=[],add=[],Save={data:{sugar:1000},spend(n){ if(this.data.sugar<n)return false; this.data.sugar-=n; spent.push(n); return true; },addSugar:n=>add.push(['s',n]),addThreads:n=>add.push(['t',n])};
const ctx=vm.createContext({Math,Save,Sfx:{error(){}},GACHA_LEVELS:[{lo:1,hi:10,cost:150},{lo:11,hi:20,cost:320}],sugarChestBand:v=>v??1});
const C=vm.runInContext(cfg+`(class{${m}})`,ctx),s=new C(),opened=[]; Object.assign(s,{setMenuScroll(){},showBanner(){ this.b=1; },openChest:(...a)=>opened.push(a)});
s.openGachaReveal(); assert.deepEqual(spent,[320]); const [c,how]=opened[0]; assert.equal(how,'sugar'); assert(c.ilv>=11&&c.ilv<=20);
assert.deepEqual(JSON.parse(JSON.stringify(c.odds)),[['common',.68],['rare',.29],['epic',.03]]); assert.equal(c.art,'silver'); c.refund(); assert.deepEqual(add,[['s',120],['t',6]]);
s._gachaBusy=true; s.openGachaReveal(); assert.equal(spent.length,1,'no charge while busy'); s._gachaBusy=false; Save.data.sugar=10; s.openGachaReveal(); assert.equal(opened.length,1); assert(s.b);
const o=g.slice(g.indexOf('\n  openChest('),g.indexOf('\n  chestPlan(')); assert(o.includes("if(isFree==='sugar'){}"),'openChest never charges the Sugar Chest twice'); assert(!g.includes('Flavor box'),'old scene removed');
console.log('sugar-chest-83216 ok');
