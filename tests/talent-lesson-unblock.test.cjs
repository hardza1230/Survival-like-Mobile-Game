const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const names=['buildTalents','talentLessonActive','prepareTalentLesson','talentLessonPurchased','applyTalentLesson','focusTalentLesson','applyGearTut','setupMenuScroll','setMenuScroll','menuPointerDown','menuPointerUp','handleTap','_markTap','_tapLocked'];
const method=n=>{const t=src.split('\n  '+n+'(')[1];assert.ok(t,n);return n+'('+t.split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0];};
const talentDefs=[{id:'root',name:'Root',max:3,per:'+1 power'},{id:'branch',name:'Branch',max:3,per:'+1 HP'}];
function harness({tp=0,gift=false,unlocked=true,spent=false}={}){
  const cp={lvl:1,tp,tal:{},exp:0};if(spent)cp.tal.root=1;
  const save={data:{gearTut:4,_talTutGift:gift,stageMastery:unlocked?{2:1}:{},character:'momo',charProg:{momo:cp}},writes:[],cp:()=>cp,save(){this.writes.push([cp.tp,this.data.gearTut]);}};
  let tick=0;
  const C=vm.runInNewContext('class Tests{'+names.map(method).join('\n')+'};Tests',{
    Save:save,FIGHTER_PLAYTEST_ALL:false,NAV_H:62,CHARACTERS:{momo:{name:'Momo'}},CHAR_PASSIVES:{},CHAR_ORDER:['momo'],GEAR_SIMPLE:true,
    charTalents:()=>talentDefs,charPassiveScale:()=>1,charExpNeed:()=>100,sesTalentPaths:()=>[],talSpent:()=>0,talCost:r=>r+1,
    performance:{now:()=>tick},Sfx:{select(){},uiAction(_,f){f();},progress(){}},
  });

  const gen=(x,y)=>{let o;const target={x:x||0,y:y||0,visible:true,width:24,getBounds:()=>({bottom:y||0})};o=new Proxy(target,{get:(p,k)=>p[k]??(()=>o)});return o;};
  const s=new C(),menu={list:[],y:0,add(x){this.list.push(...(Array.isArray(x)?x:[x]));return this;},removeAll(){this.list=[];},setVisible(){return this;}};
  Object.assign(s,{W:320,H:450,_navOn:true,state:'menu',menuScreen:'char',_heroesTab:'talents',menu,tapZones:[],
    add:{graphics:()=>gen(),text:(x,y)=>gen(x,y)},camUI:o=>o,
    _zone(x,y,w,h,fn){const z={x,y,w,h,fn};this.tapZones.push(z);return z;},
    _tapFeedback(){},_darken:c=>c,heroesContentTop:()=>132,talentIcon(){},drawHeroesTabs(){this._zone(8,80,88,32,()=>{}).tag='tab_talents';},rosterChrome:()=>gen(),
    _screenBg(){this._zone(0,0,82,48,()=>{this.back=true;}).back=true;},menuToast(t){this.toast=t;},heroButton(x,y,w,h,t,fn){this._zone(x,y,w,h,fn);},
    buildMenuScreen(){this.buildTalents();this.applyGearTut();this.setupMenuScroll(this.menuScreen);}});
  const press=z=>{tick+=600;const p={x:z.x+z.w/2,y:z.y+z.h/2-(s._mScroll||0),id:1};s.menuPointerDown(p);s.menuPointerUp(p);};
  return {s,cp,save,press};
}
test('fresh zero-TP lesson builds a live button before paint and a real touch completes it on short portrait',()=>{
  const {s,cp,save,press}=harness();s.buildMenuScreen();
  let z=s.tapZones.find(q=>q.tag==='talent_upgrade');
  assert.equal(cp.tp,1);assert.equal(z.talentCan,true);assert.ok(s._mScroll>0,'auto reveal on short viewport');
  assert.ok(z.y+z.h-s._mScroll<=388);assert.ok(s.tapZones.find(q=>q.back),'no modal tap trap');
  press(z);assert.equal(cp.tp,0);assert.equal(cp.tal.root,1);assert.equal(save.data.gearTut,-1);assert.match(s.toast,/lesson complete/);
  const writes=save.writes.length;z.fn();assert.equal(cp.tal.root,1);assert.equal(save.writes.length,writes);
});
test('previous talent purchase completes the lesson without another charge or gift',()=>{
  const {s,cp,save}=harness({spent:true});s.buildMenuScreen();assert.equal(cp.tal.root,1);assert.equal(cp.tp,0);
  assert.equal(save.data.gearTut,-1);assert.equal(save.data._talTutGift,false);assert.ok(s.tapZones.find(q=>q.back));
});
test('used gift with no points and no matching zone never locks navigation or gives a second point',()=>{
  const {s,cp,save,press}=harness({gift:true});s.buildMenuScreen();assert.equal(cp.tp,0);assert.equal(save.data.gearTut,4);
  assert.equal(s.tapZones.find(q=>q.tag==='talent_upgrade').talentCan,false);assert.equal(s._talLessonTarget,null);
  s.setMenuScroll(0);press(s.tapZones.find(q=>q.back));assert.equal(s.back,true);
});
test('does not teach or grant a point until the stage is unlocked, and does not reopen for a skipped save',()=>{
  const {s,cp,save}=harness({unlocked:false});s.buildMenuScreen();assert.equal(save.writes.length,0);assert.equal(cp.tp,0);
  save.data.stageMastery[2]=1;save.data.gearTut=-1;s.buildMenuScreen();assert.equal(save.writes.length,0);assert.equal(s._talLessonTarget,null);
});
