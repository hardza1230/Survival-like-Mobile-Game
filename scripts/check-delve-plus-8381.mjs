// v8.3.81 owner (3 Dec): Delve as fun as Story — Situations/Twists/Gold Wave, 4 special nodes, Shrine, Pinnacle Guardian every 5 floors.
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const R=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const s11=R('11-wave-objectives.js'),s23=R('23-game-run-waves.js'),s24=R('24-game-missions.js'),s28=R('28-game-combat-enemies.js'),s29=R('29-game-bosses-vfx-update.js'),s21=R('21-game-menu-hub.js');

// data + numbers the owner gave
const ctx={Save:{data:{}}}; vm.createContext(ctx);
const blk=s11.slice(s11.indexOf('const DELVE_GUARD_EVERY'),s11.indexOf('// v6.22 Atlas Influence'));
vm.runInContext(blk.replace(/^const /gm,'var '),ctx);   // v8.3.242 Streak + Risk → deals on the doors (tests/delve-dive-83240.test.cjs)
assert.strictEqual(ctx.DELVE_DEALS.map(r=>r.id).join(),'frenzy,twin,glass'); assert(!/DELVE_STREAK|DELVE_RISKS|delveStreak\(/.test(s11),'Streak and Risk are gone');
assert.strictEqual(ctx.DELVE_SHRINE.map(r=>r.id).join(),'overdrive,chain,reach');
assert(ctx.delveGuardianFloor(5)&&ctx.delveGuardianFloor(10)&&ctx.delveGuardianFloor(15)&&!ctx.delveGuardianFloor(7),'guardian every 5 floors');
assert.strictEqual(ctx.DELVE_MYTHIC_DEPTH,10);

// nodes
for(const t of ['glaze','gauntlet','delirium','goldvault'])assert(new RegExp(t+":\\{emoji:").test(s11),'AMAP_TYPES '+t);
assert(s11.includes("(d>=3&&n.r<0.205)?'siege':(d>=3&&n.r<0.25)?'delirium':(d>=5&&n.r<0.295)?'glaze':(d>=5&&n.r<0.34)?'gauntlet':'normal'"),'node roll');
assert(s11.includes("if(type==='normal'&&d>=6&&n.r2<0.05)type='goldvault';"),'golden vault rare');
assert(s11.includes("if(n.type==='delirium')return 'cleanAir';"),'delirium = fog mission');

// run hooks
assert(s23.includes('this.delveRunSetup(nd);')&&s23.includes('this.delveRunStart(nd);'),'run setup/start');
assert(s23.includes('this.delveGauntletTick(dt); this.delveDeliriumTick(dt);'),'gauntlet + delirium tick');
assert(s23.includes('this.delveNodeRewards(nd,dr,mid);'),'node rewards');
assert(s23.includes("goldWaveRoll(w){ if(this.recipeMode&&this._amapNode&&!this._pinnacleRun)return false;"),'story roll skips Delve (Delve rolls once per node)');
assert(s23.includes("(this.recipeMode&&(!this._amapNode||this._pinnacleRun))"),'boss twists on in Delve');
assert(s24.includes('if(d.delve){ this.delveSitSchedule(d); return; }'),'situations on Hunger thresholds');
assert(s24.includes('if(this._v83Run||this._c1Combat?.delve)this.tickChapterCombat(dt);'),'tick in Delve');
assert(s24.includes("if(this._delveRun?.twin)this.eliteAffixRoll?.(this.spawnElite());"),'twin elites (v8.3.101 affix roll)');
assert(s24.includes('if(this.delveGuardianBoss?.(b))return;')&&s29.includes('delveGuardianBoss(b){')&&s29.includes("b.setTexture('boss_pinnacle',0)"),'guardian uses Pinnacle art');
assert(s29.includes("SUPPORT_CD*(this._delveShrine==='overdrive'?0.6:1)"),'overdrive -40%');
assert(s29.includes('if(this.recipeMode)this.delveRunFail?.();'),'death clears the bag');
assert(s28.includes("if(this._delveShrine==='chain'&&this.recipeMode")&&s28.includes("dv&&dv.gear>0&&up"),'chain + gear bump');
assert(!/delveStreak|DELVE_RISKS/.test(s21),'no Streak or Risk row in the Delve panel');

// mythic x2 at Floor 10+ in situation pick
const fn=s23.slice(s23.indexOf('  delveSitPick(d){'),s23.indexOf('  delveNodeRewards('));
const c2={SIT_POOL:[{id:'a',rarity:'common',goal:'pack'},{id:'m',rarity:'mythic',goal:'pack'}],CARD_RATE:{common:1,mythic:1},DELVE_MYTHIC_DEPTH:10,Math};
vm.createContext(c2); vm.runInContext('var K={'+fn+'};',c2);
const count=(d)=>{ let m=0; for(let i=0;i<4000;i++){ const o={_amapNode:{d,type:'normal'}}; const c=c2.K.delveSitPick.call(o,{}); if(c.id==='m')m++; } return m/4000; };
const sh=count(5),dp=count(12); assert(sh>0.4&&sh<0.6,'shallow 50/50 '+sh); assert(dp>0.6&&dp<0.73,'deep mythic x2 '+dp);
console.log('delve-plus-8381 OK');
