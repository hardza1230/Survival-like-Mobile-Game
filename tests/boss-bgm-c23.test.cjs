// v8.3.249 owner: one pool of new + old themes, random for bosses and minibosses, no repeat in a stage or right after
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'game.js'),'utf8');
const i=src.indexOf('const BOSS_BGM='),j=src.indexOf('\n}\n',src.indexOf('function bgmKeyFor(',i));
const mk=store=>{ const A={bgm_c11_stage:'x',bgm_s06:'x'}; const c={ASSET_AUDIO:A,BGM_MODE:null,window:{},Math,JSON,Save:{data:{tutorialDone:true}},String,Array,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v;}}}; vm.runInNewContext(src.slice(i,j+2)+';this.B=BossBgm;this.L=BOSS_BGM;this.f=bgmKeyFor;',c); for(const k of c.L)A[k]=src.match(new RegExp('\\b'+k+": *'(assets/[^']+)'"))?.[1]; return c; };
const store={},c=mk(store); assert.equal(c.L.length,36); assert.equal(new Set(c.L).size,36);
// every track ships; the 15 new ones are 75-100 s at 128k and their masters are kept
for(const k of c.L){ const f=path.join(root,c.ASSET_AUDIO[k]||'-'); assert(fs.existsSync(f),k); if(f.includes('boss_pool')){ const n=fs.statSync(f).size/16000; assert(n>72&&n<102,k+' '+n); assert(fs.existsSync(path.join(root,'assets/incoming/boss_pool_dec28',path.basename(f)))); } }
assert.equal(c.L.filter(k=>c.ASSET_AUDIO[k].includes('boss_pool')).length,15);
// 400 stages: miniboss and boss differ, the last 12 picks never repeat, every track gets played
const seen=new Set(),last=[]; for(let n=0;n<400;n++){ c.B.roll(); const m=c.f('mini',1+n%15),b=c.f('boss',1+n%15); assert.notEqual(m,b); for(const k of [m,b]){ assert(!last.includes(k),k); last.push(k); if(last.length>12)last.shift(); seen.add(k); } assert.equal(c.f('mini',1),m); assert.equal(c.f('boss',9),b); } assert.equal(seen.size,36);
assert.equal(JSON.parse(store.mochi_boss_bgm).length,12); const d=mk(store); assert(!last.includes(d.f('boss',3)),'remembered after a restart');
// one fight keeps its track (also while it is still loading); a second miniboss in the stage gets a new one
c.B.roll(); const a=c.B.fight('mini','bgm_s06',null); assert.equal(c.B.fight('mini','bgm_s06',a),a); assert.equal(c.B.fight('mini',a,null),a); assert.notEqual(c.B.fight('mini','bgm_s06',null),a);
// a track that failed to load is replaced; no tracks = silent fallback, stage music untouched
const b=c.f('boss',1); delete c.ASSET_AUDIO[b]; assert.notEqual(c.f('boss',1),b); c.BGM_MODE='endgame'; assert(c.L.includes(c.f('boss',8))); c.BGM_MODE=null; assert.equal(c.f('stage',1),'bgm_c11_stage'); assert.equal(c.f('stage',6),'bgm_s06'); for(const k of c.L)delete c.ASSET_AUDIO[k]; assert.equal(c.f('mini',2),null);
// wiring: new roll per stage, pool stays out of the background loader, stage music returns after a fight, quieter old tracks are lifted
assert(src.includes('BossBgm.roll(); const stage=')&&src.includes('if(BOSS_BGM.includes(k))continue;')&&src.includes("/^bgm_m|^bgm_b\\d|_boss$/.test(String(Sfx._currentBgmKey||''))")); assert(c.B.g('bgm_m03')>1&&c.B.g('bgm_b25')===1&&c.B.g('bgm_c11_boss')<1);
console.log('Boss music pool: 36 tracks, no quick repeats, shared by bosses and minibosses passed');
