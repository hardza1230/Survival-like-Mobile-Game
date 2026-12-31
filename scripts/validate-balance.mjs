// Guards the balance numbers the built game really uses (v8.3.284: it used to check a ten-stage, five-difficulty table the game never reads).
import {createRequire} from 'node:module';
const load=createRequire(import.meta.url)('./lib/game-vm.cjs');
const {src,get,foe}=load(),fail=m=>{ throw new Error(m); },near=(a,b)=>Math.abs(a-b)<=1e-6*Math.max(1,Math.abs(b));
const STAGES=get('STAGES'),POWER=get('STAGE_POWER'),DIFF_POWER=get('STAGE_POWER_DIFF'),DIFFS=get('DIFFS'),name=i=>`C${Math.floor(i/5)+1}-${i%5+1}`;
if(STAGES.length!==15||POWER.length!==15)fail(`expected 15 stages with a recommended Power, got ${STAGES.length} and ${POWER.length}`);
if(DIFFS.length!==3||DIFF_POWER.length!==3)fail('expected 3 difficulties');
/* 1) recommended Power always rises, never by more than half */
for(let i=1;i<15;i++){ const r=POWER[i]/POWER[i-1]; if(!(r>1.05&&r<1.5))fail(`${name(i)} recommended Power step is x${r.toFixed(2)}`); }
/* 2) harder pays better (owner rule): HP, damage, reward and recommended Power all rise, and reward keeps up with foe HP */
for(let d=1;d<3;d++){ const a=DIFFS[d-1],b=DIFFS[d]; if(!(b.hp>a.hp&&b.dmg>a.dmg&&b.reward>a.reward&&DIFF_POWER[d]>DIFF_POWER[d-1]))fail(`${b.name} must raise risk and reward`); if(b.reward/a.reward<b.hp/a.hp)fail(`${b.name} reward falls behind its foe HP`); }
/* 3) what a stage really spawns: every stage is tougher than the one before, with no sudden wall (same run level, so only the stage counts) */
const MAX_STEP={basic:2,tank:2,elite:2.3,mini:1.5,boss:1.5};   // C1-1 is a soft start (no extra Elite HP), so the step into C1-2 may be larger
for(const kind of Object.keys(MAX_STEP))for(const diff of [1,2,3]){ let p=null; for(let i=0;i<15;i++){ const f=foe(kind,{stage:i,diff,level:20,wave:STAGES[i].waves-1}); if(!(f.hp>0&&f.dmg>0))fail(`${name(i)} ${kind}: bad numbers`); if(p){ const r=f.hp/p.hp; if(!(r>1&&r<=(i===1?3.7:MAX_STEP[kind])))fail(`${name(i)} ${kind} HP step is x${r.toFixed(2)} at difficulty ${diff}`); if(f.dmg<p.dmg)fail(`${name(i)} ${kind} damage drops`); } p=f; } }
/* 4) owner decision 31 Dec: Hard bosses and minibosses are x4.48 of Easy */
for(const k of ['mini','boss'])for(const i of [0,7,14]){ const r=foe(k,{stage:i,diff:3}).hp/foe(k,{stage:i}).hp; if(!near(r,4.48))fail(`${name(i)} Hard ${k} is x${r.toFixed(2)} of Easy, expected x4.48`); }
/* every dream boss starts equally strong (docs/NIGHTMARE_DESIGN.md) */
{ const L=get('DREAM_LIST').map(def=>({id:def.id,...foe('boss',{stage:def.stage,dream:{def,lv:1,cards:[],fill:[]}})})); for(const q of L)if(Math.abs(q.dmg-L[0].dmg)>1||Math.abs(q.hp/L[0].hp-1)>.001)fail(`dream boss ${q.id} (${Math.round(q.hp)} HP, ${q.dmg} damage) differs from ${L[0].id} (${Math.round(L[0].hp)}, ${L[0].dmg})`); }
/* 5) the same stage curves are written in several files: all copies must match */
const copies=(re,n)=>{ const L=[...src.matchAll(re)].map(m=>m[1].replace(/\s/g,'')); if(L.length<n)fail(`found ${L.length} copies of ${re}, expected ${n} or more`); if(new Set(L).size!==1)fail(`copies of ${re} differ`); return JSON.parse(L[0]); };
const hp=copies(/storyHp=(\[[^\]]+\])/g,2),dmg=copies(/_sd=(\[[^\]]+\])/g,2),boss=copies(/_[bm]StoryC=(\[[^\]]+\])/g,2);
if(JSON.stringify(dmg)!==[...src.matchAll(/storyDmg=(\[[^\]]+\])/g)].map(m=>m[1])[0])fail('storyDmg and the boss damage floor differ');
for(const [n,L] of [['storyHp',hp],['storyDmg',dmg],['boss HP',boss]])if(L.length!==15)fail(`${n} curve needs 15 stages`);
console.log('validated 15 stages x 3 difficulties from the built game: recommended Power, foe HP and damage, Hard bosses x4.48, matching curve copies');
