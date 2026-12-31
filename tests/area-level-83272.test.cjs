// v8.3.272 Area Level: one number per place, item level follows it
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),s=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const cut=(a,b)=>{const i=s.indexOf(a);assert.ok(i>=0,a);return s.slice(i,s.indexOf(b,i));},m=n=>{const i=s.indexOf('\n  '+n+'('),r=/\n  (?:\/\*|\/\/|[A-Za-z_$][\w$]*\()/g;assert.ok(i>0,n);r.lastIndex=i+4;return s.slice(i,r.exec(s).index);};
const ctx={Math,STAGES:Array(15).fill({}),isStageReady:()=>true,Save:{data:{}}};vm.createContext(ctx);
vm.runInContext(cut('function clampItemChapter','\n')+'\n'+cut('const SHOP_ILVL_MAX','function gearBaseStats')+cut('function gachaMaxBand','\n')+'\n'+cut('const DELVE_AREA_DEEP','\n')+'\n'+cut('const GACHA_LEVELS','\n')+'\nthis.X={storyAreaLevel,rollAreaItem,areaGearText,itemChapterForStage,endgameArea,clearedArea,shopLvRange,gachaMaxBand,currentRewardItemLevel,rollItemLevel};this.G=class{'+m('endgameDropActive')+m('endgameDepth')+m('areaLevel')+m('areaChapter')+m('tradeInPreview')+'};',ctx);
const X=ctx.X,D=d=>ctx.Save.data=d,arr=x=>[...x];
// the approved table
assert.deepStrictEqual([0,4,5,9,10,14].map(i=>X.storyAreaLevel(i)),[4,20,24,40,44,60]);assert.deepStrictEqual([1,2,3].map(d=>X.storyAreaLevel(14,d)),[60,63,66]);
assert.deepStrictEqual([...Array(15).keys()].map(i=>X.itemChapterForStage(i)),[1,1,1,1,1,2,2,2,2,2,3,3,3,3,3]);
const span=(a,u)=>{const r=Array.from({length:400},()=>X.rollAreaItem(a,u));return[Math.min(...r),Math.max(...r)];};
assert.deepStrictEqual(span(24,0),[22,24]);assert.deepStrictEqual(span(24,1),[25,25]);assert.deepStrictEqual(span(24,3),[27,27]);assert.deepStrictEqual(span(99,3),[100,100]);assert.strictEqual(X.areaGearText(24),'Gear Lv 22–27');
// dreams
const mk=o=>Object.assign(new ctx.G(),{stageDiff:1,stageIndex:7},o);D({stageMastery:{14:true}});
for(let lv=1;lv<=8;lv++){const g=mk({_dream:{lv,cards:[]}});assert.strictEqual(g.areaLevel(),62+4*lv);assert.strictEqual(g.areaChapter(),lv<=4?4:5);}
assert.strictEqual(mk({_dream:{lv:1,cards:['tyrant']}}).areaLevel(),71);for(const[d,l]of[[12,90],[13,91],[20,98],[30,98]])assert.strictEqual(mk({recipeMode:true,_amapNode:{d}}).areaLevel(),l,'Delve climbs to depth 20, then stops');
assert.strictEqual(mk({stageIndex:14,stageDiff:3}).areaLevel(),66);assert.strictEqual(mk({stageIndex:14,stageDiff:3}).areaChapter(),3);
// shop and trade-in follow cleared places
D({});assert.strictEqual(X.clearedArea(),4);assert.deepStrictEqual({...X.shopLvRange()},{lo:1,hi:4});
D({unlockedStage:3,stageMastery:{0:true,1:true,2:true}});assert.deepStrictEqual({...X.shopLvRange()},{lo:8,hi:12});assert.strictEqual(X.gachaMaxBand(),1);assert.deepStrictEqual({...X.shopLvRange(0)},{lo:1,hi:10});
D({unlockedStage:5,stageMastery:{4:true},stageStars:{4:7}});assert.strictEqual(X.clearedArea(),26);
D({unlockedStage:14,stageMastery:{14:true},stageStars:{14:7},dream:{first:{1:1,2:1}}});assert.strictEqual(X.clearedArea(),70);assert.deepStrictEqual({...X.shopLvRange()},{lo:56,hi:60});
for(let k=0;k<200;k++){const v=X.currentRewardItemLevel();assert.ok(v>=56&&v<=60);}
const g=new ctx.G(),tr=l=>({...g.tradeInPreview(l.map(itemLevel=>({itemLevel})))});assert.deepStrictEqual(tr([30,30,30]),{lo:32,hi:35});assert.deepStrictEqual(tr([69,69,69]),{lo:70,hi:70});assert.deepStrictEqual(tr([90,92,94]),{lo:90,hi:90},'never below the weakest piece');
// boxes remember their source
const B=vm.runInNewContext('(class{'+m('openOneBox')+m('openRunBoxes')+m('gearOpenNow')+'})',{GEAR_SLOTS:[{slot:'ring',emoji:'o'}],Save:{addThreads(){}},LOOT_SLAM_MS:{},FIELD_DROP_TABLE:{}}),b=new B(),log=[];
b.grantGear=(t,o)=>{log.push(t+(o?o.up:0));return{slot:'ring',name:t,id:t,instance:{itemLevel:9}};};b._runBoxes=['rare','epic+3'];const r=b.openRunBoxes();b.player={x:0,y:0};b.gearOpenNow('rare+1',0,0);assert.deepStrictEqual(log,['rare0','epic3','rare1']);assert.deepStrictEqual(arr(r).map(x=>x.tier),['rare','epic']);
const gg=m('grantGear');assert.ok(gg.includes('rollAreaItem(this.areaLevel(),opts.up||0)')&&gg.includes('inPlay?this.areaChapter()'));
assert.ok(m('bigFoeLoot').includes("this._runBoxes[k]+='+3'")&&m('bigFoeLoot').includes('this._lootUp=1;'));assert.ok(m('spawnLoot').includes('g._up=this._lootUp||(this._lootMinRare?1:0)'));
assert.ok(m('storyDiffPopup').includes('areaGearText(storyAreaLevel(idx,k+1))')&&m('uiStageCard').includes('areaGearText(storyAreaLevel(index))')&&m('buildDream').includes('areaGearText(endgameArea('));
console.log('area level ok');
