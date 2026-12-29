// v8.3.165 owner batch: Trade-in in Bazaar, Greed chance by level, field item drops, Power counts conditional mods
const fs=require('fs'),assert=require('assert');
const g=fs.readFileSync(__dirname+'/../game.js','utf8');
assert(/const GEAR_TRADE_IN_BAZAAR=true/.test(g),'Trade-in lives in Bazaar');
assert(g.includes("bTabs.splice(1,0,['tradein','Trade-in'])")&&g.includes("if(id==='tradein'){"),'Bazaar Trade-in tab opens the Trade-in screen');
assert(g.includes("(typeof GEAR_TRADE_IN_BAZAAR==='undefined'||GEAR_TRADE_IN_BAZAAR)?'bazaar':'gear'"),'Trade-in back goes to Bazaar');
assert(/const GREED_P_LV=\.02,GREED_SURE_LV=15/.test(g),'Greed curve numbers');
assert(g.includes('Math.min(1,GREED_P+(typeof GREED_P_LV!==\'undefined\'?GREED_P_LV:0)*Math.max(0,lv-2))')&&g.includes('this._greedSeen=true;'),'Greed chance grows with level, Lv15 guarantee once per stage');
assert(/const FIELD_ITEM_DROP=\{crate:\.1,elite:\.3,gap:25\}/.test(g),'field item drop 10% / 30% / 25 s');
assert(/const POWER_COND_MODS=\[2,6,7,10,11,12,17,18,21,29,31,32,33,41,42,45,48,49,64,97,100,115,117,118,122,139\],POWER_COND_W=\{o:\.4,d:\.4,u:\.1,revive:\.15\}/.test(g),'conditional mod weights');
// powerExtras values conditional mods
const vm=require('vm');const i=g.indexOf('function powerExtras('),j=g.indexOf('\n',g.indexOf('return {o,d}; }',i));
const ctx={POWER_UQ_SHARE:.25,POWER_SUP_SHARE:.12,POWER_COND_MODS:[10,117,115],POWER_COND_W:{o:.4,d:.4,u:.1,revive:.15},FORGE_DEFS:[{number:10,category:'offense'},{number:117,category:'utility'},{number:115,category:'defense'}],Math};
vm.runInNewContext(g.slice(i,j)+';this.pe=powerExtras;',ctx);
const base=ctx.pe({},'momo'),m=ctx.pe({forgeMods:{10:12,117:10,115:1}},'momo');
assert(Math.abs(m.o/base.o-(1+.4*.12)*(1+.1*.1))<1e-9,'offense + utility weighted');
assert(Math.abs(m.d/base.d-1.15)<1e-9,'Last Crumb revive');
console.log('owner batch 8.3.165 passed');
// v8.3.166: Creeping Roots cut, in-run texture budget
assert(g.includes("MISSION_CUT=['lastLight','creepingRoots','breakRoots','defendNectar','seasonCycle']")&&!/MISSION_HOME=\{[^}]*creepingRoots/.test(g)&&!/LEAGUE_MISSIONS=\[[^\]]*creepingRoots/.test(g)&&!g.includes("{mission:'creepingRoots',home:7"),'Creeping Roots removed from every pool');
assert(g.includes("objectives:['hunt','purge','capture'],lead:null,"),'C2-3 without Creeping Roots');
assert(/const TEX_RUN_EVERY=10,TEX_RUN_TARGET=\.9/.test(g)&&g.includes('this.texRunTick?.(dt);')&&g.includes("this.texEvict(k=>!bootKeep(k),TEX_BUDGET_MB*"),'in-run texture budget');
console.log('owner batch 8.3.166 passed');
