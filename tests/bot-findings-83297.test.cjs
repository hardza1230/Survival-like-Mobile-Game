// bot QA findings on modes outside Story: card slots after merge, clock rollback, farm guests and broken farm saves, run-end routes
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),s=fs.readFileSync('game.js','utf8'),J=x=>JSON.parse(JSON.stringify(x));
const fn=n=>{const i=s.indexOf('function '+n+'(');assert(i>0,n);let d=0,j=s.indexOf(')',i);for(j=s.indexOf('{',j);j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'&&!--d)break;}return s.slice(i,j+1);};
const line=p=>s.split('\n').find(l=>l.startsWith(p));
// 1) card slots use the merged grade
{const c=vm.createContext({Save:{equippedGearItem:k=>c.it[k]},GEAR_ALL:[{id:'C',tier:'common'},{id:'R',tier:'rare'},{id:'E',tier:'epic'}],it:{}});
vm.runInContext(line('const RAR_LINES')||s.match(/const RAR_LINES=[^\n]*/)[0],c);vm.runInContext('const MCARD_HOLES='+s.match(/MCARD_HOLES=(\{[^}]*\})/)[1]+';'+fn('gearGrade')+fn('mcardCap'),c);
const cap=(b,g)=>{c.it={w:{baseId:b,grade:g}};return c.mcardCap('w');};assert.equal(cap('C','rare'),1);assert.equal(cap('R','legend'),2);assert.equal(cap('E','mythic'),2);assert.equal(cap('C'),0);assert.equal(cap('R'),1);assert.equal(c.mcardCap('none'),0);}
// 5) days: switching the clock back and forth opens nothing twice
{let now='2027-01-05T10:00';class D extends Date{constructor(...a){a.length?super(...a):super(now);}}
const c=vm.createContext({Date:D,Save:{data:{}},bazaarDaySeed:()=>20270105});vm.runInContext(['dateKey','gameDate','dayPullBack','localDayKey','dqWeekKey'].map(fn).join('\n'),c);const k=()=>c.localDayKey();
assert.equal(k(),'2027-01-05');assert.equal(c.localDayKey(-1),'2027-01-04');now='2027-01-06T10:00';assert.equal(k(),'2027-01-06');now='2027-01-05T10:00';assert.equal(k(),'2027-01-06','one day back: still the later day');
now='2027-01-06T10:00';assert.equal(k(),'2027-01-06');assert.equal(c.dqWeekKey(),'2027-01-04');now='2027-01-11T10:00';assert.equal(c.dqWeekKey(),'2027-01-11');now='2027-01-10T10:00';assert.equal(c.dqWeekKey(),'2027-01-11','the week does not reopen');
now='2028-03-01T10:00';Object.assign(c.Save.data,{chestFreeDay:k(),dailyQ:{day:k()},weekEvent:{wk:c.dqWeekKey()}});now='2027-01-12T10:00';assert.equal(k(),'2027-01-12','a wrong clock heals');assert.deepEqual(J([c.Save.data.chestFreeDay,c.Save.data.dailyQ.day,c.Save.data.weekEvent.wk]),['2027-01-12','2027-01-12','2027-01-11'],'and today counts as claimed');
now='2028-03-01T10:00';k();now='2027-01-12T10:00';assert.equal(k(),'2028-03-01','healing works once a day');now='2027-01-13T10:00';assert.equal(k(),'2027-01-13');c.Save.data.daySeen='x';assert.equal(k(),'2027-01-13');}
// 4, 5, 9) farm
{const town=fs.readFileSync('src/29-game-town.js','utf8'),cfg=fs.readFileSync('src/00-config.js','utf8');let cleared=15;const c=vm.createContext({Math,JSON,Object,Date,storyCleared:()=>cleared,Save:{data:{}}}),H=36e5;
vm.runInContext([...cfg.split('\n').filter(l=>/^const GARDEN_/.test(l)),town.slice(0,town.indexOf('Object.assign(Game.prototype'))].join('\n').replace(/^const /gm,'var '),c);
let T=1e12,t=c.townNew(T);t.jobs={6:'field',8:'field',1:'kit',13:'kit',3:'shop'};t.built=['bean'];t.sinceGift=0;assert.equal(c.townGift(t),null);let n=c.townTick(t,T+13*H,true);assert(n>10);assert.equal(t.n.serve,n);assert.equal(c.townGift(t).id,'well','guests served by helpers bring the next building');
let sum=0;for(let i=0;i<6;i++){sum+=c.townTick(t,T,true);sum+=c.townTick(t,T+13*H,true);}assert.equal(sum,0,'back and forth sells nothing');assert(c.townTick(t,T+25*H,true)>0,'real time goes on');
t.at=T+400*24*H;assert.equal(c.townTick(t,T,true),0);assert.equal(t.at,T,'a clock that was a year ahead heals');c.townTick(t,T+50*H,true);assert.equal(c.townTick(t,T,true),0);assert.equal(t.at,T+50*H,'only once a day');
for(const bad of [{},{tiles:{}},{tiles:null,have:{rice:7},open:9,built:['bean','well'],n:{serve:4}},{tiles:[{c:'rice'},{c:'zzz',left:1},5],cust:[{},{want:{zzz:1}}],q:{kit:'x'},done:null,line:'a',at:'b'}]){const f=c.townFix(J(bad),T);assert.equal(f.tiles.length,12);assert.equal(f.cust.length,3);c.townTick(f,T+H,true);c.townReady({town:f},T+2*H);assert(f.line>=0);if(bad.have){assert.equal(f.have.rice,7);assert.equal(f.open,9);assert.deepEqual(J(f.built),['bean','well']);assert.equal(f.n.serve,4);}}
const ok=c.townNew(T);ok.cust[0]=c.townGuest(ok);ok.cust[1]={wait:5};c.townSow(ok,4,'berry');c.townCook(ok,'dango');ok.done.kit.push('tea');assert.deepEqual(J(c.townFix(J(ok),T)),J(ok),'a healthy farm is untouched');assert.equal(c.townFix([],T).tiles.length,12);
assert(s.includes('g.town=townFix(g.town)'));assert(s.includes("this.townTray('seed',null,x,T.base-55)"),'the seed tray sits above the field');assert(s.includes('t.n.auto=1;'));}
// 3) the button and the payout share one number
{const c=vm.createContext({Math,GATE_REWARD:{cur:3}});vm.runInContext(line('const HUNT_CUR')+'\n'+fn('gateCur'),c);assert.deepEqual([1,2,3,4].map(k=>c.gateCur({hunt:true,cost:k})),[3,6,10,14]);assert.equal(c.gateCur({}),2,'other rifts pay as before');assert(s.includes('const cur=gateCur(C,bonus),paid='));assert(s.includes('Math.round(gateCur(C)*delveLoot(gateDepth()).mul)'));}
// 2, 7, 8) routes and text
{const i=s.indexOf('  buildMenuScreen(){ if(this._bossRushRequested'),body=s.slice(s.indexOf('{',i)+1,s.indexOf('}',i)+1);assert(i>0);const run=o=>{new Function(body).call(o);return o;};
let g=run({state:'menu',_bossRushRequested:true,_farmFocusRequested:'all'});assert.equal(g._bossRushRequested,false);assert.equal(g._farmFocusRequested,null);g=run({state:'menu',_bossRushRequested:true,_enteringStageArt:true});assert.equal(g._bossRushRequested,true,'loading into the run keeps it');
assert(s.includes("if(wasGate){this._seedPage=null;this._sideGatePage=false;this.menuScreen='gate';}"));assert(s.includes("window.__pendingMenu='gate'"));assert(!s.includes('Back to the Rift'));assert(!/FEAT_LINE=\{dig:'[^']*garden trips/.test(s));}
console.log('bot findings ok');
