// v8.3.81 owner (3 Dec): Delve as fun as Story — Situations/Twists/Gold Wave, Streak, 4 special nodes, Risk Modifiers, Shrine, Pinnacle Guardian every 5 floors.
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const R=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const s11=R('11-wave-objectives.js'),s23=R('23-game-run-waves.js'),s24=R('24-game-missions.js'),s28=R('28-game-combat-enemies.js'),s29=R('29-game-bosses-vfx-update.js'),s21=R('21-game-menu-hub.js');

// data + numbers the owner gave
const ctx={Save:{data:{}}}; vm.createContext(ctx);
const blk=s11.slice(s11.indexOf('const DELVE_STREAK_MAX'),s11.indexOf('// v6.22 Atlas Influence'));
vm.runInContext(blk.replace(/^const /gm,'var ')+'\nthis.B=delveRunBonus;',ctx);
assert.strictEqual(ctx.DELVE_STREAK_MAX,5); assert.strictEqual(ctx.DELVE_STREAK_STEP,0.15);
const b5=ctx.B(5,{}); assert(Math.abs(b5.sugar-0.75)<1e-9&&Math.abs(b5.glaze-0.75)<1e-9&&Math.abs(b5.gear-0.75)<1e-9,'streak max +75%');
const bf=ctx.B(0,{frenzy:1,twin:1,glass:1}); assert(Math.abs(bf.sugar-0.3)<1e-9&&Math.abs(bf.glaze-0.3)<1e-9&&Math.abs(bf.gear-0.4)<1e-9&&Math.abs(bf.thread-0.35)<1e-9&&Math.abs(bf.xp-0.35)<1e-9,'risk rewards');
assert.strictEqual(ctx.DELVE_RISKS.map(r=>r.id).join(),'frenzy,twin,glass');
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
assert(s23.includes('this.delveNodeRewards(nd,dr);'),'node rewards');
assert(s23.includes("goldWaveRoll(w){ if(this.recipeMode&&this._amapNode&&!this._pinnacleRun)return false;"),'story roll skips Delve (Delve rolls once per node)');
assert(s23.includes("(this.recipeMode&&(!this._amapNode||this._pinnacleRun))"),'boss twists on in Delve');
assert(s24.includes('if(d.delve){ this.delveSitSchedule(d); return; }'),'situations on Hunger thresholds');
assert(s24.includes('if(this._v83Run||this._c1Combat?.delve)this.tickChapterCombat(dt);'),'tick in Delve');
assert(s24.includes("if(this._delveRun?.twin)this.eliteAffixRoll?.(this.spawnElite());"),'twin elites (v8.3.101 affix roll)');
assert(s24.includes('if(this.delveGuardianBoss?.(b))return;')&&s29.includes('delveGuardianBoss(b){')&&s29.includes("b.setTexture('boss_pinnacle',0)"),'guardian uses Pinnacle art');
assert(s29.includes("SUPPORT_CD*(this._delveShrine==='overdrive'?0.6:1)"),'overdrive -40%');
assert(s29.includes('if(this.recipeMode)this.delveRunFail?.();'),'death resets streak');
assert(s28.includes("if(this._delveShrine==='chain'&&this.recipeMode")&&s28.includes("dv&&dv.gear>0&&up"),'chain + gear bump');
assert(s21.includes('DELVE_RISKS.forEach((q,i)=>'),'risk chips in Delve panel');

// mythic x2 at Floor 10+ in situation pick
const fn=s23.slice(s23.indexOf('  delveSitPick(d){'),s23.indexOf('  delveNodeRewards('));
const c2={SIT_POOL:[{id:'a',rarity:'common',goal:'pack'},{id:'m',rarity:'mythic',goal:'pack'},{id:'l',rarity:'common',goal:'lure'}],SIT_RARITY_WEIGHT:{common:50,mythic:50},DELVE_MYTHIC_DEPTH:10,Math};
vm.createContext(c2); vm.runInContext('var K={'+fn+'};',c2);
const count=(d)=>{ let m=0; for(let i=0;i<4000;i++){ const o={_amapNode:{d,type:'normal'}}; const c=c2.K.delveSitPick.call(o,{}); assert(c.id!=='l','no lure in Delve'); if(c.id==='m')m++; } return m/4000; };
const sh=count(5),dp=count(12); assert(sh>0.4&&sh<0.6,'shallow 50/50 '+sh); assert(dp>0.6&&dp<0.73,'deep mythic x2 '+dp);
console.log('delve-plus-8381 OK');
