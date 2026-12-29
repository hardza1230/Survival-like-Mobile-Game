// v8.3.213 เศษ + เครื่องรางประจำภารกิจรอง 8 แบบ
const fs=require('fs'),vm=require('vm'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(n){const at=src.indexOf('\n  '+n+'(')+1;assert(at>0,n);const tail=src.slice(at+1),nx=/\n  (?:\/\*|[A-Za-z_]\w*\([^\n]*\)\s*\{)/.exec(tail);return src.slice(at,at+1+nx.index);}
const cut=(a,b)=>{const i=src.indexOf(a);assert(i>=0,a);return src.slice(i,src.indexOf(b,i));};
const C=vm.createContext({Math,Object,Number,Array,storyCleared:()=>5,Save:{data:{},save(){}},G2_MAX_INV:18,G2_KINDS:['a','b','c','d','e'].map(k=>({k})),GOLEM_PARTS:['head','arms','legs','body','back','heart'].map(k=>({k})),rollFieldGearTier:()=>'common',STORY_HARD_LEGEND:0});
vm.runInContext(cut('const CHARM_PER','const CHEST_HITS')+cut('function charmData()','function hrColorOf')+';class S{'+['charmGain','charmApply','charmClear','charmTick','earlyLootMul','rpMul','g2Inv'].map(method).join('\n')+'};this.S=S;this.CHARMS=CHARMS;this.charmData=charmData;const RP_FX={};',C);
const mk=o=>Object.assign(new C.S(),{stageIndex:3,stageDiff:1,rpIds:()=>[],kmPart:(t,f,s)=>({s,f:'a',t}),gpDishFx(k){this.dish=k;},storyLegendTake:()=>true},o),D=()=>C.charmData();
assert.equal(C.CHARMS.length,8);for(const q of C.CHARMS)assert(src.includes('\n  '+q.m+':{'),'mission exists '+q.m);
{const s=mk();assert.equal(s.charmGain('hungerHerald'),5);s.stageDiff=2;assert.equal(s.charmGain('hungerHerald'),7);s.stageDiff=3;assert.equal(s.charmGain('hungerHerald'),10);assert.equal(D().n.herald,1);assert.equal(D().frag.herald,2);assert.equal(s.charmGain('hunt'),0);s._inTutorial=true;assert.equal(s.charmGain('hungerHerald'),0);}
const use=(k,o)=>{C.Save.data.charms={frag:{},n:{[k]:1},pick:k};const s=mk(o);s.charmApply();return s;};
{const s=use('herald');assert.equal(s._charm,'herald');assert.equal(D().n.herald,0);assert.equal(D().pick,null);assert.equal(s.rpMul('eliteRate'),1.5);assert.equal(s.rpMul('foeSpd'),1);s.charmApply();assert.equal(s._charm,null,'one stage only');}
for(const o of [{recipeMode:true},{riftMode:true},{bossRush:true},{stageIndex:15},{_inTutorial:true}]){const s=use('herald',o);assert.equal(s._charm,null);assert.equal(D().n.herald,1,'not spent outside Story');}
{C.storyCleared=()=>4;const s=use('herald');assert.equal(s._charm,null,'opens after C1-5');C.storyCleared=()=>5;}
{const s=use('pot');assert(['tea','loot','stew'].includes(s.dish),'no damage dish');}
{const s=use('golem');const v=C.Save.data.g2parts;assert.equal(v.length,2);assert(v.every(p=>p.t===2)&&v[0].s!==v[1].s);C.Save.data.g2parts=Array(17).fill({s:'head',f:'a',t:1});const f=use('golem');assert.equal(f._charm,null);assert.equal(D().n.golem,1,'full bag keeps the charm');}
{const s=use('fog',{sugarStage:200,sugarRun:200});assert.equal(s.charmClear(),60);assert.equal(s.sugarStage,260);}
{const s=use('trees');assert.equal(s.earlyLootMul(),.25*1.5);}
{const s=use('mirror');s.charmClear();assert.deepEqual([...s._runBoxes],['common']);const v=use('vault');v.charmClear();assert.deepEqual([...v._runBoxes],['epic']);}
{const s=use('nectar',{player:{hp:26,maxhp:100}});s.charmTick();assert.equal(s.player.hp,26);s.player.hp=20;s.charmTick();assert.equal(s.player.hp,50);s.player.hp=10;s.charmTick();assert.equal(s.player.hp,10,'once');}
{C.Save.data.charms={frag:{pot:-3,fog:'x',golem:45},n:{pot:1.5},pick:'pot'};const d=D();assert.equal(d.n.golem,2);assert.equal(d.frag.golem,5);assert.equal(d.n.pot,0);assert.equal(d.pick,null);}
assert.equal((src.match(/this\.charmGain\?\.\(/g)||[]).length,3,'main, side and golem wins');assert(/sugarStage-_cs-/.test(src),'charm Sugar not saved for Sweep');
console.log('Mission charms (v8.3.213): 8 missions, 5/7/10 pieces, 20 = 1 charm, one Story stage, every effect passed');
