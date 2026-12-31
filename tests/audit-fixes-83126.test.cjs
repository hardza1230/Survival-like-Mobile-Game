// v8.3.126 deep-audit top 5: BGM cache whitelist · save backup/corrupt guard · auto-pause + world-tween pause · pooled enemy reset + dash line · strict loader restore
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s09=rd('09-save-stats-cloud-gm.js'),s20=rd('20-game-core-hud.js'),s22=rd('22-game-menu-heroes-expedition-forge.js'),s27=rd('27-game-hero-skills.js');
const method=(src,name)=>{const i=src.indexOf('\n  '+name+'(');if(i<0)return null;const rest=src.slice(i+1);const m=/\n  [A-Za-z_$][\w$]*\(/.exec(rest.slice(3));return rest.slice(0,m?m.index+3:rest.length);};
const mk=(src,name,deps={})=>{const body=method(src,name);if(!body)return null;const keys=Object.keys(deps);return new Function(...keys,'return {'+body.trim().replace(/,\s*$/,'')+'}.'+name+';')(...keys.map(k=>deps[k]));};

// 1 · BGM eviction keeps only current / wanted / bgm_main and skips a track still fading out
{ const f=mk(s22,'evictOtherBgm',{Sfx:{_currentBgmKey:'bgm_menu_patrol'},bootKeepAudio:k=>k==='bgm_main'||k.startsWith('sfx_ui_')});ok(!!f,'evictOtherBgm found');
  if(f){ const cache=new Map(['bgm_c11_boss','bgm_c2_boss','bgm_a04_bgm_story_1','bgm_main','bgm_s05','bgm_menu_patrol','bgm_ex_expedition','bgm_b05','sfx_hit'].map(k=>[k,1])),removed=[];
    const sc={cache:{audio:{entries:cache,remove:k=>{removed.push(k);cache.delete(k);}}},sound:{removeByKey(){},getAll:k=>k==='bgm_b05'?[{isPlaying:true}]:[]}};
    f.call(sc,['bgm_s05',null]);
    ok(removed.sort().join()==='bgm_a04_bgm_story_1,bgm_c11_boss,bgm_c2_boss,bgm_ex_expedition','evicts boss HQ / story / expedition tracks: '+removed);
    ok(cache.has('bgm_main')&&cache.has('bgm_s05')&&cache.has('bgm_menu_patrol')&&cache.has('bgm_b05')&&cache.has('sfx_hit'),'keeps main, wanted, current, fading and sfx'); } }
ok(/Sfx\.playMainBgm\(\); this\.time\?\.delayedCall\?\.\(1500,\(\)=>\{ if\(this\.state==='menu'\)this\.evictOtherBgm\?\.\(\[\]\); \}\);/.test(s22),'hub return evicts stage tracks');

// 2 · corrupt save falls back to the rolling backup and keeps the raw text; writes keep a backup at most once a minute
{ const store={},LS={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{if(store.__full&&k==='mochi_save')throw Object.assign(new Error('q'),{name:'QuotaExceededError'});store[k]=String(v);},removeItem:k=>{delete store[k];}};
  const line=s09.split('\n').find(l=>l.startsWith('  load(raw){ this.cancelSave?.();'));ok(!!line,'Save.load found');
  const m=/this\._restoredBak=false;[\s\S]*?this\._restoredBak=true; \} \}catch\(e\)\{\} \} \}/.exec(s09);ok(!!m,'corrupt guard block');
  if(m){ const run=new Function('localStorage','Tele','return function(){'+m[0]+'};')(LS,{ev(){}});
    store.mochi_save='{"rank":3,'; store.mochi_save_bak='{"rank":2,"sugar":50}'; const S={data:{sugar:0}}; run.call(S);
    ok(S.data.rank===2&&S._restoredBak===true,'restored from backup'); ok(store.mochi_save_corrupt==='{"rank":3,','raw corrupt text kept');
    const S2={data:{sugar:0}}; store.mochi_save='{"rank":5}'; run.call(S2); ok(S2.data.rank===5&&S2._restoredBak===false,'good save loads normally'); }
  const w=mk(s09,'writeLocal',{localStorage:LS,Tele:{ev(){}},window:{}});ok(!!w,'writeLocal found');
  if(w){ const S={data:{a:1}}; delete store.mochi_save_bak; ok(w.call(S)===true&&store.mochi_save_bak==='{"a":1}','first write also writes backup'); S.data.a=2; w.call(S); ok(store.mochi_save==='{"a":2}'&&store.mochi_save_bak==='{"a":1}','backup rotates at most once a minute');
    store.__full=1; ok(w.call(S)===false&&S._writeFail===true,'quota failure is reported, not swallowed'); delete store.__full; }
  ok(s09.includes("localStorage.removeItem('mochi_save'); localStorage.removeItem('mochi_save_bak');"),'reset clears backup');
  ok(s20.includes("if(Save._restoredBak&&this.state==='menu'){ Save._restoredBak=false; this.menuToast?.("),'player told when backup used'); }

// 3 · auto-pause when hidden + only physics-object tweens pause
{ const pw=mk(s22,'pauseWorldTweens'),rw=mk(s22,'resumeWorldTweens'),ap=mk(s22,'autoPauseHidden');ok(pw&&rw&&ap,'pause helpers found');
  if(pw&&rw&&ap){ const mkT=(body,playing=true)=>({targets:[body?{body:{}}:{}],p:false,isPlaying:()=>playing,pause(){this.p=true;},resume(){this.p=false;}}),boss=mkT(true),ui=mkT(false),done=mkT(true,false);
    const sc={tweens:{getTweens:()=>[boss,ui,done]}}; pw.call(sc); ok(boss.p&&!ui.p&&!done.p,'pauses world tweens only'); rw.call(sc); ok(!boss.p&&sc._pausedTw===null,'resumes them');
    let n=0; const g={state:'play',togglePause(){n++;}}; ap.call(g); g.state='menu'; ap.call(g); ok(n===1,'auto-pause only during play'); }
  ok(/this\.time\.paused=true; this\.pauseWorldTweens\(\);/.test(s22)&&/this\.time\.paused=false; this\.resumeWorldTweens\(\);/.test(s22),'togglePause pauses/resumes world tweens');
  const b=method(s22,'bindAutoPause')||'';ok(b.includes("visibilityState==='hidden'")&&b.includes("'appStateChange'")&&b.includes("on?.('hidden',f)"),'hidden / app background hooks');
  ok(s20.includes('    this._sesRuneButtons=null;\n    this.bindAutoPause?.();'),'create binds auto-pause'); }

// 4 · pooled enemies start clean + dash line cleared on wave/boss clear
{ const r=mk(s27,'resetEnemyRuntime');ok(!!r,'resetEnemyRuntime found');
  if(r){ const e={_goTo:{x:1},_lanePath:[1],_laneI:3,_hhTo:{},_decoyT:2,_huntFlee:true,_fleeing:true,_wispRaider:true,_phaseGateLocked:true,_phaseInvuln:1,_bigHold:true,_hideOk:true}; r.call({},e);
    ok(e._goTo===null&&e._lanePath===null&&e._laneI===0&&e._hhTo===null&&e._decoyT===0&&!e._huntFlee&&!e._fleeing&&!e._wispRaider&&!e._phaseGateLocked&&e._phaseInvuln===0&&!e._bigHold&&!e._hideOk,'all per-life fields cleared'); }
  const sp=method(s27,'spawnEnemy')||'';ok(sp.indexOf('this.resetEnemyRuntime?.(e);')>sp.indexOf('if(!e)return;')&&sp.indexOf('this.resetEnemyRuntime?.(e);')<sp.indexOf('this.tagTaroEnemy?.(e)'),'spawn resets right after taking from pool');
  const st=mk(s27,'stopEnemyPresentation');let killed=0,destroyed=0;const tel={active:true,destroy(){destroyed++;}},e={_dashTel:tel,setAlpha(){}};
  if(st){ try{ st.call({tweens:{killTweensOf(){killed++;}}},e); }catch(err){} } ok(destroyed===1&&killed>=1&&e._dashTel===null,'stopEnemyPresentation removes dash line'); }

// 5 · overlapping strict loads restore the original parallel count
{ const g=method(s20,'ensureGroup')||'';ok(g.includes('if(!this._strictLoads)this._baseParallel=this.load.maxParallelDownloads; this._strictLoads=(this._strictLoads||0)+1;'),'strict load counter');
  ok(g.includes('if(opts.strict&&!released){released=true;this._strictLoads=Math.max(0,(this._strictLoads||1)-1);if(!this._strictLoads)this.load.maxParallelDownloads=this._baseParallel??32;}'),'restore only when last strict load ends');
  // simulate the two lines with two overlapping loads
  const L={maxParallelDownloads:32},T={load:L};const start=()=>{ if(!T._strictLoads)T._baseParallel=L.maxParallelDownloads; T._strictLoads=(T._strictLoads||0)+1; L.maxParallelDownloads=12; let released=false; return ()=>{ if(!released){released=true;T._strictLoads=Math.max(0,(T._strictLoads||1)-1);if(!T._strictLoads)L.maxParallelDownloads=T._baseParallel??32;} }; };
  const a=start(),b=start(); a(); ok(L.maxParallelDownloads===12,'still strict while one load runs'); b(); b(); ok(L.maxParallelDownloads===32,'back to 32 after both (double clean safe)'); }
if(bad)process.exit(1);console.log('audit-fixes-83126: ok');
