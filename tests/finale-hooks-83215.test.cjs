// v8.3.215: ฉากจบเฉพาะ + ฝูงช่วงท้ายของภารกิจรองที่เหลือ 9 แบบ
const fs=require('fs'),path=require('path'),assert=require('assert');
const g=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const T=['hunt','capture','cleanAir','seasonCycle','shakeTrees','mirrorPath','purge','defendNectar','vaultAltar'];
const fam=g.match(/const MISSION_TEX_FAM=\{[\s\S]*?\};/)[0];
for(const t of T){ assert(new RegExp("T==='"+t+"'\\)").test(g),'wind-up '+t); const row=fam.match(new RegExp('\\b'+t+':\\[([^\\]]*)\\]')); assert(row&&/msn71_crystal/.test(row[1]),'blast texture family '+t); }
const has=(s,m)=>assert(g.includes(s),m);
has("o.progress>=o.target-1&&e.hp<e.maxhp*.5)this.finaleHorde",'hunt: last target at half HP');
has("if(last){ this.finaleHorde?.(this.waveObjective,this.waveObjective,0);",'crack: last hole opens');
has("this.finaleHorde?.(o,o,o.target-c.t)",'fog: last seconds');
has("o.storm.passed.filter(Boolean).length>=3)this.finaleHorde",'harvest: last season');
has("Sfx.bossWarn?.(); this.finaleHorde?.(o,S,0); }\n  stGreatTick(",'trees: the Great Tree wakes');
has(`'Fight in the light!',0xffe08a);if(o.progress>=o.target-1)this.finaleHorde`,'wisp: last lantern');
has("this.finaleHorde?.(o,o,o.target-o.progress)",'nectar: last seconds');
has("if(S.r>=S.rounds)this.finaleHorde",'vault: last round only');
// v8.3.231 Mirror World: ฉากจบแทนระเบิดเดิม · นอกภารกิจรองยังใช้ระเบิดเดิม
has("this.finaleHorde?.(o,S,o.target-S.on)",'mirror world: last seconds'); has("if(this.finSide?.(o))o._finPts=",'mirror world finale'); has("this.artFx?.('msn71_crystal_blast',P.x,P.y,1040)",'old blast stays elsewhere');
assert(/FIN_XP=\.5\b/.test(g),'half EXP');
console.log('Finale hooks (v8.3.215): 9 missions wired passed');
