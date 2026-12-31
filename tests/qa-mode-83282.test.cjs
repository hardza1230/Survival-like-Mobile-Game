// v8.3.282: ?qa=1 mirrors canvas buttons by name, off by default · Delve bag is half when the app closes mid-room · dream bosses keep their own HP
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');const root=path.join(__dirname,'..'),qa=fs.readFileSync(root+'/src/31-qa-mode.js','utf8'),src=fs.readFileSync(root+'/game.js','utf8');
const mk=search=>{const w={},c=vm.createContext({window:w,location:{search},URLSearchParams,RENDER_DPR:2,setTimeout(f){f();},console});c.document={get body(){throw new Error('DOM touched');}};vm.runInContext(qa,c);return {c,w};};
const {c,w}=mk('');assert.equal(w.qa,undefined);assert.equal(w.__qaBot,undefined,'normal play is untouched');assert.equal(mk('?qa=0').w.qa,undefined);assert.throws(()=>mk('?qa=1'));
const hits=[],T=(x,y,text)=>({type:'Text',x,y,text}),z=(x,tag,o={})=>({x,y:0,w:50,h:50,tag,fn:()=>hits.push(tag||'x'+x),...o});
const g={state:'menu',W:360,H:780,menu:{list:[{x:100,y:0,list:[T(20,20,'Buy\nnow')]}]},tapZones:[z(0,'play'),z(100),z(200,'play'),z(300,null,{back:true})],input:{emit:(e,p)=>hits.push(e+p.x)}};
const L=c.qaButtons(g);assert.deepEqual([...L].map(b=>b.name),['play','Buy now','play #2','back','tap screen']);L[0].press();L[1].press();L[4].press();assert.deepEqual(hits,['play','x100','pointerdown360','pointerup360']);
Object.assign(g,{state:'play',dashBtn:{visible:true,x:10,y:10},supBtn:{visible:false}});assert.deepEqual([...c.qaButtons(g)].map(b=>b.name),['dash','tap screen']);
let picks=0;Object.assign(g,{state:'levelup',lvlCards:[{left:0,right:10,top:0,bottom:10,title:'Twin Seed'}],pickCardAt(){ if(++picks===1)this._pendingCardConfirm=this.lvlCards[0];else this.state='play'; }});c.qaButtons(g)[0].press();assert.equal(picks,2,'one press picks the card');
assert(!/addSugar|\.hp=|grantGear|Save\./.test(qa),'no cheats');
{ const i=src.indexOf('  storyCardBossHp(b){'),m=src.slice(i,src.indexOf('\n',i)),G=vm.runInNewContext('const BOSS_HP_PER_CARD=.02;(class{'+m+'})',{Math}),o=new G(),b=()=>({active:true,isBoss:true,hp:100,maxhp:100});o.level=11;o.stageIndex=4;assert(o.storyCardBossHp(b())>1);o._dream={};assert.equal(o.storyCardBossHp(b()),1); }
console.log('qa-mode-83282 ok');
