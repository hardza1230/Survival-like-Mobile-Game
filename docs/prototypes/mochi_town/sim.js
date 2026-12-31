// Town rules. Pure state changes, no drawing. One step = one game minute.
const NAMES = ['Pip','Bun','Dango','Kiki','Puff','Momi','Tofu','Sakura','Nori','Yomo','Ume','Kuri','Hana','Kinako','Mame'];
// skill 1–3 for [farm, kitchen, cart]
const SKILL = [[3,1,1],[1,3,1],[2,1,2],[1,1,3],[2,2,1],[1,2,3],[3,1,2],[1,3,2],[3,2,1],[2,3,1],[1,2,3],[2,1,3],[3,2,2],[2,3,2],[3,3,1]];
const POWER = [0,1,1.35,1.75], SLOTS = [2,2,3,3,4], LOAD = [50,65,80,100,120], UPCOST = [600,1200,2500,5000], REST_H = 12, UNIT = 6.2;
// Best friends: together in one place, that place works 15% faster. The quick-fill button ignores this.
const PAIRS = [[0,2],[1,4],[3,5],[6,14],[7,9],[8,13],[10,11]], PAIR_UP = .15;
const ZONES = [
  {name:'Pantry Path', give:'น้ำตาล', open:5, hours:1, risk:0, prem:1},
  {name:'Ferment Garden', give:'ครีม และ EXP ฮีโร่', open:10, hours:3, risk:.2, prem:1.1},
  {name:'Seed Grove', give:'กล่อง Gear และโปสการ์ด', open:15, hours:6, risk:.4, prem:1.2}];
const newGame = () => ({min:480, stage:5, sugar:300, cream:0, exp:0, box:0, cards:[], job:[1,0,1,0,2].concat(Array(10).fill(-1)), lv:[1,1,1],
  crop:20, snack:30, carts:[{z:0,auto:true,left:0,total:0,load:0},{z:0,auto:true,left:0,total:0,load:0}], idle:0,
  chest:{sugar:0,cream:0,exp:0,box:0,cards:[],trips:0,hits:0}, log:[]});
const crew = (s,j) => s.job.map((q,i)=>q===j?i:-1).filter(i=>i>=0);
const power = (s,j) => crew(s,j).reduce((a,i)=>a+POWER[SKILL[i][j]],0)*(1+PAIR_UP*pairs(s,j).length);
const pairs = (s,j) => PAIRS.filter(p=>s.job[p[0]]===j&&s.job[p[1]]===j);
const slots = (s,j) => SLOTS[s.lv[j]-1];
const rate = (s,j) => power(s,j)*6*(1+.05*(s.lv[j]-1));
const cap = (s,j) => 60+40*s.lv[j];
const cartsOpen = s => s.lv[2]>=3?2:1;
const tripMin = (s,z) => Math.round(ZONES[z].hours*60/(1+.12*power(s,2)));
const tripRisk = (s,z) => Math.max(0,ZONES[z].risk-.04*power(s,2)-.03*(s.lv[2]-1));
const stageSugar = s => s.stage>=15?1700:s.stage>=10?1300:1000;
const cartRate = s => crew(s,2).length?s.carts.slice(0,cartsOpen(s)).reduce((a,c)=>a+LOAD[s.lv[2]-1]*60/tripMin(s,c.z),0):0;
function forecast(s){            // value of 12 hours, counted in story stages
  const flow=Math.min(rate(s,0),rate(s,1),cartRate(s)); let w=0,t=0;
  for(const c of s.carts.slice(0,cartsOpen(s))){ const r=1/tripMin(s,c.z); t+=r; w+=r*ZONES[c.z].prem*(1-tripRisk(s,c.z)/2); }
  return flow*12*UNIT*w/t/stageSugar(s);
}
function send(s,k){ const c=s.carts[k]; if(c.left||!crew(s,2).length||s.snack<10)return false; c.load=Math.min(LOAD[s.lv[2]-1],Math.floor(s.snack)); s.snack-=c.load; c.left=c.total=tripMin(s,c.z); c.risk=tripRisk(s,c.z); c.gone=c.z; return true; }
function arrive(s,c,rnd){
  const z=c.gone, hit=rnd()<c.risk, w=c.load*UNIT*ZONES[z].prem*(hit?.5:1), h=s.chest; h.trips++; if(hit)h.hits++;
  if(z===0)h.sugar+=w; if(z===1){h.sugar+=w*.3;h.cream+=w*.35/80;h.exp+=w*.35*.4;} if(z===2){h.sugar+=w*.3;h.box+=w*.5/700;
    const left=[...Array(12).keys()].filter(i=>!s.cards.includes(i)&&!h.cards.includes(i)); if(left.length&&rnd()<w/2400)h.cards.push(left[Math.floor(rnd()*left.length)]); }
  s.log.unshift({t:s.min,z,load:c.load,hit}); s.log.length=Math.min(s.log.length,5); c.load=0;
}
function step(s,rnd=Math.random){
  s.min++; for(const c of s.carts)if(c.left&&--c.left===0)arrive(s,c,rnd);
  if(s.idle>=REST_H*60)return; s.idle++;
  s.crop=Math.min(cap(s,0),s.crop+rate(s,0)/60);
  const k=Math.min(s.crop,rate(s,1)/60,Math.max(0,cap(s,1)-s.snack)); s.crop-=k; s.snack+=k;
  s.carts.slice(0,cartsOpen(s)).forEach((c,i)=>{ if(c.auto&&!c.left&&s.snack>=LOAD[s.lv[2]-1])send(s,i); });
}
function collect(s){
  const h=s.chest, got={sugar:Math.floor(h.sugar),cream:Math.floor(h.cream),exp:Math.floor(h.exp),box:Math.floor(h.box),cards:h.cards,trips:h.trips,hits:h.hits};
  for(const k of ['sugar','cream','exp','box'])s[k]+=got[k]; s.cards=s.cards.concat(h.cards);
  s.chest={sugar:h.sugar-got.sugar,cream:h.cream-got.cream,exp:h.exp-got.exp,box:h.box-got.box,cards:[],trips:0,hits:0}; s.idle=0; return got;
}
function autoAssign(s){          // decent, not perfect: a careful player can beat it
  s.job=s.job.map(()=>-1); const n=s.stage;
  for(let g=0;g<n;g++){ const need=[0,1,2].filter(j=>crew(s,j).length<slots(s,j)); if(!need.length)break;
    const free=[...Array(n).keys()].filter(i=>s.job[i]<0), v=j=>j===2?(crew(s,2).length?cartRate(s):0):rate(s,j), j=need.sort((a,b)=>v(a)-v(b))[0];
    s.job[free.sort((a,b)=>SKILL[b][j]-SKILL[a][j])[0]]=j; }
}
