// v8.3.127 owner picks from the audit: A release-flag guard (5.1) · B central rapid-tap lock (4.3) · C safe-area insets (4.4)
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');const R=path.join(__dirname,'..');const rd=f=>fs.readFileSync(path.join(R,f),'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const method=(src,name)=>{const i=src.indexOf('\n  '+name+'(');if(i<0)return null;const rest=src.slice(i+1);const m=/\n  [A-Za-z_$][\w$]*\(/.exec(rest.slice(3));return rest.slice(0,m?m.index+3:rest.length);};
const mk=(src,name,deps={})=>{const body=method(src,name);if(!body)return null;const keys=Object.keys(deps);return new Function(...keys,'return {'+body.trim().replace(/,\s*$/,'')+'}.'+name+';')(...keys.map(k=>deps[k]));};

// A · release guard: server.url always fails · Production also needs ADS_TEST=false
{ const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'relflags-'));fs.mkdirSync(path.join(tmp,'src'));
  const put=(ads,server)=>{ fs.writeFileSync(path.join(tmp,'capacitor.config.json'),JSON.stringify(server?{appId:'x',server:{url:'https://example.github.io/'}}:{appId:'x'}));
    fs.writeFileSync(path.join(tmp,'src/08-economy-gear-shop.js'),`const ADS_TEST = ${ads};    // note\n`);
    fs.writeFileSync(path.join(tmp,'src/09-save-stats-cloud-gm.js'),'const BETA_BUILD=true;\n');
    fs.writeFileSync(path.join(tmp,'src/07-heroes-cards-talents.js'),'const HEROES_ALL_OPEN=true;\n'); };
  const run=track=>{ try{ cp.execFileSync(process.execPath,[path.join(R,'scripts/check-release-flags.mjs'),'--track='+track,'--root='+tmp],{stdio:'pipe',env:{...process.env,GITHUB_ACTIONS:''}}); return 0; }catch(e){ return e.status; } };
  put(true,false); ok(run('testing')===0,'Closed test build with test ads passes');
  ok(run('production')===1,'Production with ADS_TEST=true fails');
  put(false,false); ok(run('production')===0,'Production with real ads passes (BETA/HEROES only warn)');
  put(false,true); ok(run('testing')===1&&run('production')===1,'server.url fails every track');
  fs.mkdirSync(path.join(tmp,'android/app/src/main/assets'),{recursive:true}); put(true,false);
  fs.writeFileSync(path.join(tmp,'android/app/src/main/assets/capacitor.config.json'),JSON.stringify({server:{url:'https://example.github.io/'}}));
  ok(run('testing')===1,'server.url packed inside the app fails');
  fs.rmSync(tmp,{recursive:true,force:true});
  // the real source flags must be readable by the guard
  for(const [f,n] of [['src/08-economy-gear-shop.js','ADS_TEST'],['src/09-save-stats-cloud-gm.js','BETA_BUILD'],['src/07-heroes-cards-talents.js','HEROES_ALL_OPEN']])ok(new RegExp(`^const\\s+${n}\\s*=\\s*(true|false)\\b`,'m').test(rd(f)),n+' readable by the guard');
  const wf=rd('.github/workflows/release-aab.yml');
  ok(/options: \[testing, production\]/.test(wf),'release workflow has a track choice');
  const iStrip=wf.indexOf('strip-live-server.mjs'),iG1=wf.indexOf('check-release-flags.mjs --track=${{ inputs.track || \'testing\' }}'),iSync=wf.indexOf('npx cap sync android'),iG2=wf.lastIndexOf('check-release-flags.mjs'),iBuild=wf.indexOf('bundleRelease');
  ok(iStrip>0&&iG1>iStrip&&iSync>iG1&&iG2>iSync&&iBuild>iG2,'guard runs after strip and again after cap sync, before the AAB build');
  ok(/cap sync android\n\n      - name: Check packed app config \(store APK must not load from the web\)\n        run: node scripts\/check-release-flags\.mjs --track=testing/.test(rd('.github/workflows/android.yml')),'store APK job also guarded'); }

// B · central tap lock: same spot within TAP_LOCK_MS is dropped · elsewhere / later / rapid zones go through
{ const s21=rd('src/21-game-menu-hub.js'),s08=rd('src/08-economy-gear-shop.js');
  ok(/^const TAP_LOCK_MS=400;/m.test(s08),'TAP_LOCK_MS=400 (owner ~0.4 s)');
  let now=1000; const perf={now:()=>now};
  const L=mk(s21,'_tapLocked',{performance:perf,TAP_LOCK_MS:400}),M=mk(s21,'_markTap',{performance:perf});ok(L&&M,'tap lock helpers found');
  if(L&&M){ const sc={}; const z={x:100,y:300,w:120,h:48};
    M.call(sc,z,0); now+=150; ok(L.call(sc,150,320)===true,'second tap on the same button inside 0.4 s is dropped');
    ok(L.call(sc,20,600)===false,'a different button elsewhere still works at once');
    now+=260; ok(L.call(sc,150,320)===false&&sc._tapLock===null,'same button works again after 0.4 s');
    M.call(sc,z,200); now+=50; ok(L.call(sc,150,120)===true&&L.call(sc,150,320)===false,'lock is kept in screen space (scroll subtracted)');
    M.call(sc,{...z,rapid:true},0); now+=50; ok(L.call(sc,150,320)===false,'z.rapid zones are exempt'); }
  const h=method(s21,'handleTap')||'';
  ok((h.match(/if\(this\._tapLocked\?\.\(px,py-_sc\)\)return; this\._markTap\?\./g)||[]).length===2,'handleTap checks the lock on both the Back path and the normal path'); }

// C · safe-area insets: measured once in src/30, canvas laid out inside them
{ const s30=rd('src/30-bootstrap.js'),html=rd('index.html');
  ok(/function safeInsets\(\)/.test(s30)&&s30.includes("max(env(safe-area-inset-'+k+',0px),var(--safe-area-inset-'+k+',0px))"),'reads env() and Capacitor --safe-area-inset-*');
  ok(s30.includes('const width=Math.max(1,window.innerWidth-I.l-I.r),height=Math.max(2,window.innerHeight-I.t-I.b);'),'game size excludes the insets');
  ok(s30.includes("st.setProperty('--sa-t',I.t+'px')"),'insets exported as --sa-* for CSS');
  ok(/for\(const ms of \[400,1200,3000\]\)/.test(s30),'late insets re-checked');
  ok(html.includes('top:var(--sa-t,0px)!important')&&html.includes('height:calc(100% - var(--sa-t,0px) - var(--sa-b,0px))!important'),'canvas CSS sits inside the safe area');
  ok(!/canvas\{position:fixed!important;inset:0!important/.test(html),'old full-bleed canvas rule removed');
  // clamp: a bogus huge inset is limited to 12 % of the screen
  const fn=new Function('document','window','getComputedStyle',s30.slice(s30.indexOf('let _saProbe=null;'),s30.indexOf('let SAFE_INSETS='))+'return safeInsets;');
  const probe={isConnected:true,style:{},setAttribute(){}};
  const doc={body:{appendChild(){}},createElement:()=>probe},win={innerWidth:400,innerHeight:800,getComputedStyle:1};
  const si=fn(doc,win,()=>({paddingTop:'300px',paddingBottom:'24px',paddingLeft:'0px',paddingRight:'bad'}))();
  ok(si.t===96&&si.b===24&&si.l===0&&si.r===0,'insets clamped and parsed: '+JSON.stringify(si)); }

if(bad){console.error('release-polish-83127: '+bad+' failed');process.exit(1);}console.log('release-polish-83127: ok');
