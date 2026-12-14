// v8.3.156 owner: Story difficulty Easy/Medium/Hard again (DIFFS values) · first clear = Easy, cleared stages ask in a popup
// stars = difficulty cleared (1/2/3, lower stars included, old stars kept) · Hard: 15% of normal monsters get 1 mod (no Horde, cap), every Elite gets mods
// side deck 3 cards with repeats; deal shows them as a second row.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
assert(src.includes("const STORY_DIFF_ON=true,STORY_DIFF_NAMES=['Easy','Medium','Hard'],STORY_DIFF_STARS=[1,3,7],HARD_MOB_AFX=.15,HARD_MOB_AFX_MAX=24,HARD_MOB_AFX_SKIP=['splitter','warden'],HARD_BOSS_AFX_SKIP=['swift','splitter'],BOSS_HP_PER_CARD=.02;"));
assert(src.includes("const FP_HUD_TAG=true,SIDE_ONE_PER_WAVE=true,SIDE_DEAL_N=3,SIDE_DEAL_N_FIRST=2,SIT_STORY_REPEAT=true;"));
assert(/\{lv:2,name:'Hard',\s*emoji:'🟡',color:0xffd24d,hp:1\.75,dmg:1\.18, reward:1\.85\}/.test(src),'DIFFS values kept');
// popup only for cleared stages
let cleared=0;const A=vm.runInNewContext('(class{'+method('storyDiffAsk')+'\n})',{STORY_DIFF_ON:true,storyCleared:()=>cleared});const a=new A();a.state='menu';
assert(!a.storyDiffAsk(0),'first time = Easy, no popup');cleared=3;assert(a.storyDiffAsk(0)&&a.storyDiffAsk(2)&&!a.storyDiffAsk(3));
const ss=method('startStoryStage');assert(ss.includes('if(this.storyDiffAsk?.(idx)){ this.storyDiffPopup(idx,go); return; } go(1);')&&ss.includes('this.stageDiff=df||1;this.startRun(idx);'));
const pop=method('storyDiffPopup');assert(pop.includes("go(k+1)")&&pop.includes("z.back=true")&&pop.includes("'diff_'+(k+1)"));
// stars by difficulty, old stars kept
const S={data:{stageStars:{0:2}},save(){}},E=vm.runInNewContext('(class{'+method('evalStageStars')+'\n})',{Save:S,STORY_DIFF_ON:true,STORY_DIFF_STARS:[1,3,7],DIFFS:[{reward:1},{reward:1.85},{reward:3}],STAGE_STAR_SUGAR:10,DailyQ:{tick(){}},Math});
const e=new E();Object.assign(e,{player:{hp:1,maxhp:100},stageIndex:0,stageDiff:1});let r=e.evalStageStars();assert.equal(r.mask,1);assert.equal(S.data.stageStars[0],3,'old 2nd star kept');
e.stageDiff=3;r=e.evalStageStars();assert.equal(r.mask,7);assert.equal(S.data.stageStars[0],7);assert(r.bonus>0);
e.stageDiff=2;e.stageIndex=1;r=e.evalStageStars();assert.equal(S.data.stageStars[1],3);
// Hard mods
const H=vm.runInNewContext('(class{'+['storyHard','hardMobAffix','eliteAffixChance'].map(method).join('\n')+'\n})',{STORY_DIFF_ON:true,HARD_MOB_AFX:.15,HARD_MOB_AFX_MAX:24,HARD_MOB_AFX_SKIP:['splitter','warden'],ELITE_AFFIXES:[{id:'swift'},{id:'splitter'},{id:'warden'},{id:'toxic'}],ELITE_AFX_CHANCE:{c3:.25,c4:.4,delve:.5},Math});
const h=new H();Object.assign(h,{stageIndex:4,stageDiff:3,_afxList:[]});const got=[];h.eliteAffixApply=(en,ids,lite)=>{assert(lite);en._afx=ids;got.push(ids[0]);h._afxList.push({lite:true});};
let n=0;const N=4000;for(let i=0;i<N;i++){if(h._afxList.length>=24)h._afxList=[];if(h.hardMobAffix({active:true}))n++;}assert(Math.abs(n/N-.15)<.02,n/N);assert(got.every(x=>x==='swift'||x==='toxic'),'no splitter/warden on normals');
h._afxList=Array(24).fill({lite:true});assert.equal(h.hardMobAffix({active:true}),null,'cap');h._afxList=[];
h._hordeSpawn=true;for(let i=0;i<200;i++)assert.equal(h.hardMobAffix({active:true}),null,'no horde mods');h._hordeSpawn=false;
for(let i=0;i<200;i++)assert.equal(h.hardMobAffix({active:true,isElite:true}),null);
assert.equal(h.eliteAffixChance(),1,'every elite on Hard');h.stageDiff=2;assert.equal(h.eliteAffixChance(),0);for(let i=0;i<200;i++)assert.equal(h.hardMobAffix({active:true}),null,'Medium: no mods');
h.stageDiff=3;h.recipeMode=true;assert(!h.storyHard(),'Delve untouched');
assert(src.includes("this.enemyAudio?.(e,'spawn');this.hardMobAffix?.(e);return e;"));
assert(method('eliteAffixApply').includes('tag=lite?null:')&&src.includes('F.tag?.setPosition?.('));
// deal: side row + Ruby text
const deal=method('missionDealShow');assert(deal.includes("'Side missions'")&&deal.includes('cards.concat(sideCards)')&&!deal.includes("Side events: "));
assert(method('c1PreviewDeal').includes('sideDefs};'));
assert(src.includes("'Each floor has three stars: clear it on Easy, Medium and Hard.'"));
console.log('story-diff-83156 ok');
