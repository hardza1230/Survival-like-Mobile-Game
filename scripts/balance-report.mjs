// Balance tables from the numbers the built game uses. Run: node scripts/balance-report.mjs [--json]
// Foe HP and damage come from the game's own spawn functions. Player damage is an ESTIMATE: a power-law fit through a small set of
// real runs (Power at start, damage per second on the boss), so read boss times as "about" and compare stages with each other.
import {createRequire} from 'node:module';
const load=createRequire(import.meta.url)('./lib/game-vm.cjs');
const {get,foe}=load();
/* [Power at start, boss DPS, max HP at end] · real Story runs v8.3.223–276, plus Dream Gate runs v8.3.246–255 for the top end (null = not recorded for HP) */
export const RUNS=[[153,87,118],[279,176,314],[148,111,106],[249,122,225],[462,190,366],[598,483,352],[587,839,431],[1151,987,454],[1158,3221,487],[1595,1682,502],
  [19962,35499,null],[19962,34461,null],[16138,23849,1428],[16138,18537,1178],[16138,35429,null],[18758,30709,null]];
const fit=(xs,ys)=>{ const n=xs.length,X=xs.map(Math.log),Y=ys.map(Math.log),mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n,b=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0)/X.reduce((s,x)=>s+(x-mx)**2,0),a=my-b*mx,sd=Math.sqrt(X.reduce((s,x,i)=>s+(Y[i]-a-b*x)**2,0)/Math.max(1,n-2)); return {at:p=>Math.exp(a)*p**b,b,spread:Math.exp(sd)}; };
const F=fit(RUNS.map(r=>r[0]),RUNS.map(r=>r[1])),hpRuns=RUNS.filter(r=>r[2]),H=fit(hpRuns.map(r=>r[0]),hpRuns.map(r=>r[2]));
/* run level when the boss appears: C1 from the runs above, C2 30–32 in the runs, C3 assumed 32 */
const LV=[19,17,17,25,24,32,32,30,31,31,32,32,32,32,32],WAVE_SEC=[319-53,382-68,382-63,344-40,420-47,457-46,429-20,462-55];
const name=i=>'C'+(Math.floor(i/5)+1)+'-'+(i%5+1),rec=get('stageRecommendedPower'),DIFFS=get('DIFFS'),waves=get('STAGES').map(s=>s.waves),area=get('storyAreaLevel');
const rows=[]; for(let i=0;i<15;i++)for(let d=1;d<=3;d++){ const o={stage:i,diff:d,level:LV[i]},P=rec(i,d),b0=foe('basic',{...o,wave:0}),b1=foe('basic',{...o,wave:waves[i]-1}),el=foe('elite',{...o,wave:3,level:Math.round(LV[i]*.6)}),mi=foe('mini',{...o,level:Math.round(LV[i]*.45)}),bo=foe('boss',o),hp=H.at(P);
  rows.push({stage:name(i),diff:d,power:P,mob1:b0.hp,mobN:b1.hp,mobDmg:b1.dmg,elite:el.hp,eliteDmg:el.dmg,mini:mi.hp,boss:bo.hp,bossDmg:bo.dmg,bossSec:bo.hp/F.at(P),bossSecUp:bo.hp/F.at(P*1.35),miniSec:mi.hp/F.at(P),hitsMob:hp/b1.dmg,hitsElite:hp/el.dmg,reward:DIFFS[d-1].reward,gear:area(i,d)}); }
if(process.argv.includes('--json'))console.log(JSON.stringify({fit:{exp:F.b,spread:F.spread,hpExp:H.b},rows},null,1));
else { const r=n=>Math.round(n).toLocaleString('en-US'),x=(a,b)=>b?'x'+(a/b).toFixed(2):'-',line=a=>console.log('| '+a.join(' | ')+' |');
  console.log(`Player boss DPS ~ Power^${F.b.toFixed(2)} (${RUNS.length} runs, one run is typically within x/÷${F.spread.toFixed(1)}) · max HP ~ Power^${H.b.toFixed(2)}`);
  for(let d=1;d<=3;d++){ console.log('\n### '+['Easy','Medium','Hard'][d-1]); line(['Stage','Power','step','Mob HP first→last wave','step','Boss HP','step','Boss s at Power','Boss s at Power x1.35','Hits to die: mob / elite','Gear Lv']); line(Array(11).fill('---')); let p=null;
    for(const q of rows.filter(q=>q.diff===d)){ line([q.stage,r(q.power),x(q.power,p?.power),r(q.mob1)+'→'+r(q.mobN),x(q.mobN,p?.mobN),r(q.boss),x(q.boss,p?.boss),r(q.bossSec),r(q.bossSecUp),q.hitsMob.toFixed(0)+' / '+q.hitsElite.toFixed(1),q.gear]); p=q; } }
  console.log('\n### Pay for effort (waves last a fixed time, so only the boss takes longer) · same hero, Power = the recommended Power of that difficulty'); line(['Stage','Easy','Medium','Hard']); line(Array(4).fill('---'));
  for(let i=0;i<15;i++){ const L=rows.filter(q=>q.stage===name(i)),w=WAVE_SEC[i]||400; line([name(i),...L.map(q=>'x'+((q.reward/(w+q.bossSec))/(1/(w+L[0].bossSec))).toFixed(2)+' Sugar/min · boss '+r(q.bossSec)+' s')]); } }
