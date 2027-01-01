// v8.3.85 owner (4 Dec, Duolingo-style): Daily Streak with weekly Freeze + milestones, local notifications planned with Ruby's cheeky lines.
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const src=fs.readFileSync(new URL('../game.js',import.meta.url),'utf8');
const blk=src.slice(src.indexOf('const STREAK_FREEZE_WEEK'),src.indexOf('try{ if(typeof window!==\'undefined\')setTimeout(()=>Notify.init()'));
let today=new Date('2026-12-07T10:00:00');   // a Monday
class FD extends Date{ constructor(...a){ super(...(a.length?a:[today.getTime()])); } static now(){ return today.getTime(); } }
const fnSrc=n=>{const i=src.indexOf('function '+n+'(');let d=0,j=src.indexOf('{',src.indexOf(')',i));for(;j<src.length;j++){if(src[j]==='{')d++;else if(src[j]==='}'&&!--d)break;}return src.slice(i,j+1);};
const lk=['dateKey','gameDate','localDayKey'].map(fnSrc).join('\n');
const wk=src.slice(src.indexOf('function dqWeekKey('),src.indexOf('\n',src.indexOf('function dqWeekKey(')));
const data={sugar:0,threads:0,tutorialDone:true,settings:{}};
const Save={data,save(){},addSugar(n){data.sugar+=n;},threads(){return data.threads;},garden(){return {town:{}};}};
const ctx={Date:FD,Math,Save,GARDEN_ON:true,townNotifyAt:(g,now)=>now+3600e3,window:{}}; vm.createContext(ctx);
vm.runInContext(lk+'\n'+wk+'\n'+blk.replace(/^const /gm,'var ')+'\nthis.S=Streak;this.N=Notify;',ctx);
const S=ctx.S,day=n=>{ today=new Date(today.getTime()+n*864e5); };
assert.equal(S.current(),0); assert.equal(S.tick().n,1); assert.equal(S.tick(),null,'once a day');
day(1); assert.equal(S.tick().n,2); day(1); assert.equal(S.tick().n,3);
day(2); const f=S.tick(); assert(f.froze&&f.n===4,'one missed day uses the Freeze'); assert.equal(S.data().frz,0);
day(2); assert.equal(S.current(),0,'second miss in the same week breaks it'); assert.equal(S.tick().n,1);
// freeze refills on Monday
while(today.getDay()!==1)day(1); S.data(); assert.equal(S.data().frz,1,'Freeze refills each week');
// milestone 7 pays once
S.data().n=6; S.data().last=ctx.localDayKey(-1); const m=S.tick(); assert(m.ms&&m.ms.n===7&&data.sugar===500&&data.threads===10,'7-day milestone'); day(1); S.tick(); assert.equal(data.sugar,500,'paid once');
// notification plan
const N=ctx.N; const L=N.plan(today.getTime()); const ids=L.map(x=>x.id).join();
assert.equal(ids,'7100,7110,7111,7112','garden basket + daily + 48h + 7d');
const daily=L.find(x=>x.id===7110),dd=new FD(daily.at); assert.equal(dd.getHours(),19); assert.equal(Math.round((daily.at-today.getTime())/36e5)>12,true,'tomorrow evening');
assert.equal(L.find(x=>x.id===7111).at-today.getTime(),48*3600e3); assert.equal(L.find(x=>x.id===7112).at-today.getTime(),7*24*3600e3);
assert(/🔥/.test(daily.body),'daily reminder mentions a live streak');
for(const k of Object.keys(ctx.NOTIFY_LINES))for(const t of ctx.NOTIFY_LINES[k])assert(!/[฀-๿]/.test(t),'English only');
data.tutorialDone=false; assert.equal(N.plan().length,0,'nothing before the tutorial');
assert.equal(N.on(),false,'off until permission granted');
const hub=fs.readFileSync(new URL('../src/21-game-menu-hub.js',import.meta.url),'utf8');
assert(hub.includes("!(d.stageMastery||{})[1]")&&hub.includes('this.lobbyStreakChip?.(side,top+ph+3); this.lobbyRubyReturn?.(); this.lobbyNotifyAsk?.();'),'ask after C1-2 + lobby hooks');
assert(JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url))).dependencies['@capacitor/local-notifications'],'plugin dependency');
console.log('notify-streak-8385 OK');
