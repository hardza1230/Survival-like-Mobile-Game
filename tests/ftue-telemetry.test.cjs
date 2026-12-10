'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
test('anonymous first-session key and elapsed seconds agree across event and run rows',()=>{
  let now=10_000;
  const table=new Map();
  const scope={
    Date:{now:()=>now}, crypto:{randomUUID:()=>'synthetic-session'},
    window:{__qaBot:false}, BETA_BUILD:true, GAME_VERSION:'test',
    Save:{data:{tutorialDone:false,settings:{},unlockedStage:0,sugar:0}},
    localStorage:{getItem:k=>table.get(k)||null,setItem:(k,v)=>table.set(k,v)}
  };
  const src=read('src/09-save-stats-cloud-gm.js');
  const code=src.slice(src.indexOf('const Tele={'),src.indexOf('const CLOUD_URL='));
  vm.runInNewContext(code+'\nthis.Tele=Tele;',scope);
  const t=scope.Tele;
  t.ev('session');
  now=11_400;
  t.ev('stage_start',{tutorial:true,run_mode:'story'},'training');
  now=27_000;
  t.enqueue({mode:'story',result:'win',sec:7},'C1-1');
  now=37_100;
  scope.window.__qaBot=true;
  t.ev('stage_start',{tutorial:false,run_mode:'story'},'C1-2');
  const rows=t.load();
  assert.equal(rows.length,4);
  assert.equal(rows[0].data.tut,false);
  assert.ok(rows.every(e=>e.data.ftue_session===rows[0].data.ftue_session));
  assert.deepEqual(Array.from(rows,e=>e.data.ftue_sec),[0,1,17,27]);
  assert.equal(rows[2].sec,7,'Run duration is not elapsed session time');
  assert.equal(rows[3].data.qa_bot,true);
  t._ftueSession=null;
  t._t0=null;
  scope.crypto.randomUUID=()=> 'another-session';
  now=50_000;
  t.ev('session');
  assert.equal(t.load().at(-1).data.ftue_session,'another-session');
  assert.equal(t.load().at(-1).data.ftue_sec,0);
});

test('training classification precedes level setup; SQL separates training and non-story runs',()=>{
  const stage=read('src/22-game-menu-heroes-expedition-forge.js');
  assert.match(stage,/training=!!\(this\._inTutorial\|\|this\._forceCoachTutorial\|\|!Save\.data\.tutorialDone\)/);
  assert.match(stage,/tutorial:training\},training\?'training':Stats\.stageLab/);
  const core=read('src/20-game-core-hud.js');
  assert.ok(core.indexOf('Save.load()')<core.indexOf("Tele.ev('session'"),'Session must read the current save before reporting tutorial state');
  const sql=read('docs/telemetry/funnel.sql');
  assert.match(sql,/ftue_session'=c\.session_id/);
  assert.match(sql,/between 0 and 600/);
  assert.match(sql,/tutorial'='false'.*run_mode'='story'/);
  assert.match(sql,/support_first_call/);
  assert.match(sql,/qa_bot' is distinct from 'true'/);
});
