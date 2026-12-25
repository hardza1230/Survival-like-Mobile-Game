// v8.3.167 owner: GPU memory phase 2 — free lobby art in stages, don't pin unrelated art, free mission art once it can't start again
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const g=fs.readFileSync(__dirname+'/../game.js','utf8');
const fn=n=>{ const i=g.indexOf('function '+n+'('); assert(i>=0,n); return g.slice(i,g.indexOf('\n',i)); };
const ctx={};vm.runInNewContext([g.match(/const TR_DEAD_RE=[^;]+;/)[0],g.match(/const STAGE5_ONLY_ART=[^;]+;/)[0],fn('bootKeep'),fn('lobbyArt'),fn('stageRunSkip'),'this.lobbyArt=lobbyArt;this.stageRunSkip=stageRunSkip;'].join('\n'),ctx);
// lobby art
assert(ctx.lobbyArt('hub_ui_background',9)&&ctx.lobbyArt('menu_hub_v3',9)&&ctx.lobbyArt('chapter1_cover',9),'hub + other chapter covers are lobby art');
assert(!ctx.lobbyArt('chapter2_cover',5)&&!ctx.lobbyArt('chapter2_cover',9),'cover of the chapter being played stays');
assert(!ctx.lobbyArt('vfx_poof',3)&&!ctx.lobbyArt('tile___tutorial',3),'in-run boot art stays');
assert(ctx.lobbyArt('tr_curtain',3)&&ctx.lobbyArt('painted_nav_button',3)&&!ctx.lobbyArt('prize_wheel_bg',3),'unused transition + nav art freed, prize wheel kept');
// unrelated art not pinned
assert(ctx.stageRunSkip('e_crown_ripper',9,false,false)&&!ctx.stageRunSkip('e_crown_ripper',4,false,false),'C1-5 enemies only in C1-5');
assert(ctx.stageRunSkip('story_final_hunger',2,false,false)&&ctx.stageRunSkip('fx_hunger_metamorph',9,false,false),'C1-5 boss/story art only in C1-5');
assert(ctx.stageRunSkip('bg1',3,false,false)&&!ctx.stageRunSkip('bg1',0,false,false),'bg1 only in C1-1');
assert(ctx.stageRunSkip('vfx_recipe_meteor',3,false,false)&&!ctx.stageRunSkip('vfx_recipe_meteor',3,false,true),'recipe VFX only with recipes');
assert(!ctx.stageRunSkip('e_crown_ripper',9,true,false)&&!ctx.stageRunSkip('vfx_recipe_meteor',3,true,false),'endgame keeps everything');
assert(ctx.stageRunSkip('tr_curtain',3,true,true),'dead transition art never pinned');
assert(g.includes("&&!(late&&(TEX_LATE_RESULT.includes(k)||(k==='result_victory'&&ASSET_IMAGES.sc44_background)||bre.test(k))));"),'stageRequiredKeys filters');
// boss art: loaded near the boss, boss waits for it
{ const i=g.indexOf('  bossLateRe(idx){')+2,b=g.slice(i,g.indexOf('\n',i)); const B=vm.runInNewContext('({'+b.replace(/\s*\/\/.*$/,'')+'})',{});
  const r9=B.bossLateRe(9),r0=B.bossLateRe(0),r10=B.bossLateRe(10);
  assert(r9.test('boss10_true_rootmother')&&r9.test('boss_ink816_boss10_true_rootmother')&&!r9.test('vfx_b10_warn')&&!r9.test('vfx814_b10_crown_cage'),'C2-5 boss body only (boss VFX shared with the miniboss)');
  assert(!r9.test('mb10_ancient_root_knight')&&!r9.test('vfx813_body_sweep')&&!r9.test('boss1')&&!r0.test('boss10_true_rootmother')&&r0.test('boss1')&&r0.test('boss_ink816_boss1'),'only this boss');
  assert(r10.test('c3_boss1')&&!r10.test('c3_boss2')&&!r10.test('c3_mini1'),'C3 boss sheet'); }
assert(g.includes("spawnFinalBoss(){ if(this.texBossGate?.(()=>this.spawnFinalBoss()))return;")&&/TEX_BOSS_WAIT_MS=5000/.test(g),'boss spawn waits for its art (5 s max)');
assert(g.includes("if(!this._busy?.()){ this.time?.delayedCall?.(400,go); return; }"),'boss gate retries while paused, never drops the boss');
assert(/const TEX_LOBBY_FREE=true,TEX_MISSION_FREE=true,TEX_MISSION_FREE_DELAY=8000,TEX_BOSS_WAIT_MS=5000,TEX_LATE_RESULT=\['sc44_background','sc44_frame'\]/.test(g),'flags');
// v8.3.226: whatever stage entry frees for good must come back with the lobby (Bazaar tabs were black boxes after a run)
{ const i=g.indexOf('\n  lobbyMissing(){')+3,b=g.slice(i,g.indexOf('\n',i)); const T=vm.runInNewContext('({'+b+'})',{ASSET_IMAGES:{painted_nav_button:1,hub_ui_background:1,bg3:1},ASSET_SHEETS:{},ASSET_FX:{},bootKeep:k=>k.startsWith('hub_ui_')}); T.realTex=()=>false; assert.strictEqual(T.lobbyMissing().join(),'painted_nav_button,hub_ui_background'); }
{ const i=g.indexOf('\n  paintedNavButton(')+3,b=g.slice(i,g.indexOf('\n  }',i)+4); let asked='',img=0; const G=new Proxy({},{get:(t,k)=>()=>G}); const T=vm.runInNewContext('({'+b+'})',{Math,Sfx:{}}); Object.assign(T,{textures:{exists:()=>false,get(){throw new Error('missing texture used');}},skinLoad(k){asked=k;},add:{graphics:()=>G,image(){img++;return G;},text:()=>({width:10,setOrigin(){return this;}})},_zone(){}}); T.paintedNavButton({add(){}},50,50,90,38,'Chests',true,()=>{}); assert(asked==='painted_nav_button'&&img===0,'plain button while the art loads'); }
// wiring
assert(g.includes("const c=artClass(k)||(opts&&opts.core?'core':null);"),'texEvict can free core (class-less) art when asked');
assert(g.includes('this.texFreeForRun(idx); this.texFreeLobby?.(idx); this._texLateWant=this._texLateOn=!!this.texLateSkip?.(); this._texBossWaited=false;'),'stage entry frees lobby');
assert(g.includes("if(this._texLateWant&&(this.mode==='boss'||this.mode==='bossWarning'||(this.waveIndex|0)>=((STAGES[this.stageIndex|0]?.waves||5)-1)))this.texLateLoad();"),'victory + boss art loads from the last wave');
assert(g.includes("  victory(){\n    this.texLobbyBack?.();")&&g.includes("  showStageSummary(last){\n    this.texLobbyBack?.();")&&g.includes('buildOver(){this.texLobbyBack?.();'),'lobby art reloads at the end of a run');
assert(g.includes("if(s==='hub'&&this._menuNoWait!=='hub'&&Date.now()-(this._lobbyTry||0)>15000&&this.lobbyMissing?.().length)"),'hub reloads missing lobby art');
assert(g.includes('this.texMissionFree?.(false);')&&g.includes('missionTele(o,outcome){ this.texMissionDone?.(o);')&&g.includes('stackStart(type,opt){ if(this._stack||!type)return null; this.missionTexNeed?.([type]);')&&g.includes("this.missionTexNeed?.([type]);const o=this.waveObjective={type,"),'mission art freed/loaded');
// missionTexLive / texMissionFree behaviour
const m=n=>{ const i=g.indexOf('\n  '+n+'(')+3,re=/\n  [a-zA-Z0-9_]+\([^)]*\)\{/g; re.lastIndex=i+5; const e=re.exec(g); return g.slice(i,e.index); };
const MT=g.match(/const MISSION_TEX_FAM=\{[^\n]+\};/)[0];
const S={};vm.runInNewContext(MT+';this.F=MISSION_TEX_FAM;',S);
const ASSET_IMAGES={hh_gate:1,ult_altar:1,gp_pot:1,gg_golem:1,bg9:1},ASSET_SHEETS={fp_jar:1},ASSET_FX={vfx78_trial_take:1,st87_bee:1};
const proto=vm.runInNewContext('({'+[m('missionTexKeys'),m('missionTexLive'),m('texMissionFree')].join(',\n')+'})',{MISSION_TEX_FAM:S.F,ASSET_IMAGES,ASSET_SHEETS,ASSET_FX,STAGES:[{objectives:['hunt'],lead:null}],STACK_ON:true,STACK_FROM:5,STACK_POOL:['shakeTrees','grandmasGolem'],WAVE_OBJECTIVES:{shakeTrees:{},grandmasGolem:{}},TEX_MISSION_FREE:true});
const freed=[],sc=Object.assign(Object.create(proto),{stageIndex:0,waveIndex:1,_stagePinned:new Set(['hh_gate','ult_altar','gp_pot']),_missionDeal:{waves:{0:'hungerHerald',2:'grandmasPot'}},_c1Combat:null,texEvict(pred){ for(const k of [...Object.keys(ASSET_IMAGES),...Object.keys(ASSET_SHEETS),...Object.keys(ASSET_FX)])if(pred(k))freed.push(k); return freed.length; }});
sc.texMissionFree(true);
assert(freed.includes('hh_gate')&&freed.includes('ult_altar')&&freed.includes('vfx78_trial_take')&&freed.includes('fp_jar'),'finished/unused families freed: '+freed);
assert(!freed.includes('gp_pot')&&!freed.includes('bg9')&&freed.includes('gg_golem'),'upcoming wave + unrelated art kept · no stacks in C1');
assert(!sc._stagePinned.has('hh_gate')&&sc._stagePinned.has('gp_pot'),'unpinned only what was freed');
freed.length=0; sc.stageIndex=6; sc.texMissionFree(true); assert(!freed.includes('gg_golem')&&!freed.includes('st87_bee'),'stack pool missions stay in Ch2+');
freed.length=0; sc.recipeMode=true; assert(sc.texMissionFree(true)===0&&!freed.length,'endgame modes free nothing');
assert(g.includes("WAVE_OBJECTIVES[t]&&!(typeof MISSION_CUT!=='undefined'&&MISSION_CUT.includes(t)));   /* v8.3.167"),'cut missions never stack');
console.log('GPU phase 2 8.3.167 passed');
