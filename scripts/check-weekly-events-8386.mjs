// v8.3.86 owner (4 Dec): weekly rotating events · 3-step goal · Cookie shop · Boss of the Week · Invasion · winter festival
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const R=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const s09=R('09-save-stats-cloud-gm.js'),s08=R('08-economy-gear-shop.js'),s11=R('11-wave-objectives.js'),s21=R('21-game-menu-hub.js'),s22=R('22-game-menu-heroes-expedition-forge.js'),s23=R('23-game-run-waves.js'),s24=R('24-game-missions.js'),s28=R('28-game-combat-enemies.js');
const blk=s09.slice(s09.indexOf("const EVENT_EPOCH"));
const mk=(open=true,endgame=true)=>{ const c={Math,Date,DELVE_STREAK_STEP:.15,STAGES:[{boss:'A'},{boss:'B'},{boss:'C'}],isStageReady:()=>true,localDayKey:()=>'2026-12-04',dqWeekKey:()=>'2026-11-30',featureOpen:t=>t==='event'&&open,
  Save:{data:{stageMastery:{0:1,1:1}},save(){},endgameUnlocked:()=>endgame,addSugar(n){this.data.sugar=(this.data.sugar|0)+n;},addThreads(n){this.data.threads=(this.data.threads|0)+n;}}};
  vm.createContext(c); vm.runInContext(blk.replace(/^const /gm,'var ')+'\nthis.E=Events;',c); return c; };
const c=mk(),E=c.E;
assert.strictEqual(c.WEEK_EVENTS.map(e=>e.id).join(),'lucky,goldrush,bossrush,delve,botw,invasion');
assert.strictEqual(c.EVENT_GOAL.join(),'3,8,15');
// rotation: Monday-based, 6-week cycle
const day=s=>new Date(s+'T12:00').getTime();
assert.strictEqual(E.weekIndex(day('2026-01-05')),0); assert.strictEqual(E.weekIndex(day('2026-01-11')),0); assert.strictEqual(E.weekIndex(day('2026-01-12')),1);
assert.strictEqual(E.current(day('2026-01-12')).id,'goldrush'); assert.strictEqual(E.current(day('2026-02-16')).id,'lucky');
// festival Dec 15 – Jan 5 overrides
assert(E.festival(day('2026-12-15'))&&E.festival(day('2027-01-05'))&&!E.festival(day('2026-12-14'))&&!E.festival(day('2027-01-06')),'festival window');
assert.strictEqual(E.current(day('2026-12-25')).id,'winter');
// Delve week falls back to Lucky before Delve opens
const wD=[...Array(60).keys()].map(i=>day('2026-01-05')+i*7*864e5).find(t=>E.current(t).id==='delve'); assert(wD,'delve week exists');
assert.strictEqual(mk(true,false).E.current(wD).id,'lucky');
// closed before C1
assert.strictEqual(mk(false).E.id(),null); assert.strictEqual(mk(false).E.add(1),null);
// points, steps, claim, cookies
const r1=E.add(3); assert.strictEqual(r1.step,0); assert.strictEqual(E.data().pts,3); assert(E.claimable());
const ck0=E.cookies(); const cl=E.claim(0,{grantGear(t){c.got=t;}}); assert(cl&&c.got==='rare'&&c.Save.data.sugar===300,'step 1 reward'); assert(E.cookies()>ck0); assert.strictEqual(E.claim(0,{}),null,'claim once');
assert.strictEqual(E.claim(1,{}),null,'step 2 locked');
// shop limits
c.Save.data.eventCookies=1000; for(let i=0;i<7;i++)E.buy('sugar',{}); assert.strictEqual(E.data().buy.sugar,5,'sugar max 5/week');
assert(E.buy('title',{})&&!E.buy('title',{}),'title once'); assert(c.Save.data.titles.includes('Cookie Collector'));
// hooks numbers
{ const id0=E.id; E.id=()=>'lucky'; assert.strictEqual(E.luckyMul('epic'),3); assert.strictEqual(E.luckyMul('rare'),1); E.id=()=>'goldrush'; assert.strictEqual(E.goldChance(.05),.2); E.id=()=>'winter'; assert.strictEqual(E.goldChance(.05),.1); E.id=()=>'delve'; assert.strictEqual(E.delveStep(),.3); assert(E.delveSave()&&!E.delveSave(),'once per day'); E.id=()=>'lucky'; assert.strictEqual(E.delveStep(),.15); E.id=id0; }
// Boss of the Week tiers pay only the improvement
const b1=E.botwRecord(200),b2=E.botwRecord(80); assert.strictEqual(b1.tier,10); assert.strictEqual(b2.tier,30); assert(E.data().botwT===80);
// wiring
assert(s08.includes('const FEATURE_OPEN={event:5,'),'opens after C1');
assert(s24.includes("*(typeof Events!=='undefined'?Events.luckyMul(r):1)"),'lucky in story deck');
assert(s23.includes("*(typeof Events!=='undefined'?Events.luckyMul(r):1)*mul('sit:'+s.id)"),'lucky in Delve deck');
assert((s23.match(/Events\.goldChance\(GOLD_WAVE_CHANCE\)/g)||[]).length===2,'gold rush story + Delve');
assert(s11.includes("k*(typeof Events!=='undefined'?Events.delveStep():DELVE_STREAK_STEP)"),'deep delve step');
assert(s23.includes('Events.delveSave()'),'death keeps streak once a day');
assert(s21.includes("this.eventClearCue?.(1);"),'points on clear');
assert(s22.includes("this._rushList=(this._pinnacleRun||this._botwRun)?[idx]"),'botw single boss');
assert(s21.includes("Events.is('bossrush'))this.buildBossRush()"),'boss rush week opens hidden screen');
assert(s28.includes('e===this._thief)this.thiefCaught'),'thief reward'); assert(s24.includes('this.tickThief?.(dt);'),'thief tick');
assert(s21.includes('this.lobbyEventBtn?.(side,'),'lobby button');
console.log('weekly-events-8386 OK');
