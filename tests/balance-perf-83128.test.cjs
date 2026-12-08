// v8.3.128 owner picks: D1 smooth stage 3–5 wave HP (audit 3.1 option A) · D2 honest C2 comment (3.2) · E per-frame Sets (2.1)
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s00=rd('00-config.js'),s08=rd('08-economy-gear-shop.js'),s27=rd('27-game-hero-skills.js'),s29=rd('29-game-bosses-vfx-update.js');
const m=/^const C1_LATE_WAVE_HP=([\d.]+);/m.exec(s08);ok(!!m,'C1_LATE_WAVE_HP defined');
if(m){ const k=+m[1],base=[1,1.08,1.17,1.27,1.38],old=base.map((v,i)=>v*(i<=1?1.35:1)),neu=base.map(v=>v*k),sum=a=>a.reduce((x,y)=>x+y,0);
  ok(Math.abs(sum(neu)-sum(old))<0.01,'stage total HP unchanged: '+sum(neu).toFixed(3)+' vs '+sum(old).toFixed(3));
  ok(neu.every((v,i)=>!i||v>neu[i-1]),'every wave is harder than the one before');
  ok(Math.abs(neu[0]-1.1234)<1e-9&&Math.abs(neu[4]-1.5503)<1e-3,'1.12 → 1.55'); }
ok(s27.includes("(this.stageIndex>=2&&this.stageIndex<=4&&!this.recipeMode?(typeof C1_LATE_WAVE_HP==='number'?C1_LATE_WAVE_HP:1.1234):1)"),'applied to every wave of stages 3–5 (Story only)');
ok(!s27.includes('this.waveIndex<=1&&!this.recipeMode?1.35'),'old early-wave-only boost removed');
ok(s00.includes('c2*.hp/dmg/speed มีผลเฉพาะ recipe/endgame')&&!s00.includes('C2-2 benchmark เทียบ C2-1'),'C2 balance comment matches the code');
ok(/^const BOSS_POSE_FLIP=new Set\(\['wind','strike','attack'\]\), NECTAR_SEEK_ROLES=new Set\(\['drone','honeyBomb','dartwing'\]\);/m.test(s08),'Sets defined once');
ok(s29.includes('BOSS_POSE_FLIP.has(e._bossInk.pose.kind)')&&s29.includes('NECTAR_SEEK_ROLES.has(e.nectarRole)'),'enemy loop uses the Sets');
ok(!s29.includes("['wind','strike','attack'].includes")&&!s29.includes("['drone','honeyBomb','dartwing'].includes"),'no per-frame array literals left');
if(bad){console.error('balance-perf-83128: '+bad+' failed');process.exit(1);}console.log('balance-perf-83128: ok');
