// v8.3.100 owner fresh-play batch: popups never overlap (APK update / Ruby / Login) · story tap needs 1.2 s per page · hero reveal uses card art · Rewards at C1-1 · boss music kept at original quality
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
// #8 APK popup waits for Ruby / Login; Ruby waits for APK; notify ask is not marked done while waiting
const apk=method('showApkUpdate');assert(apk.includes("const busy=()=>!!(this._rubyTalk?.active||this._loginC?.active);")&&apk.includes('this._apkDefer=1'),'APK popup defers while Ruby or Login is open');
const t=[];const ctx={setTimeout:(f,ms)=>t.push([f,ms]),Date,Math};
const K=vm.runInNewContext('class K{'+apk.replace(/\n    const w=[\s\S]*$/,'\n    this.shown=(this.shown||0)+1; }')+'\n}K',ctx);
const k=new K();k.state='menu';k._rubyTalk={active:true};k.showApkUpdate('1','2','u');k.showApkUpdate('1','2','u');assert.equal(t.length,1,'one deferral, not stacked');assert(!k.shown);
t.shift()[0]();assert.equal(t.length,1,'still waiting while Ruby talks');k._rubyTalk=null;t.shift()[0]();assert.equal(k.shown,1,'shows after Ruby closes');
assert(method('storeShowLoop').includes('!this._rubyTalk?.active&&!this._loginC?.active'),'store loop does not pop over Ruby/Login');
const rg=method('rubyGuide');assert(rg.includes('if(this._apkOv?.active){')&&rg.includes('this.menuScreen===scr'),'Ruby waits for the APK popup and drops if the screen changed');
assert(method('loginPopup').includes('this._rubyTalk||this._apkOv?.active||'),'Login calendar waits for the APK popup');
const na=method('lobbyNotifyAsk');assert(/if\(this\._apkOv\?\.active\|\|this\._chestOpen\)\{ setTimeout\(ask,1500\); return; \} d\.notifyAsked=1;/.test(na),'notify ask retries without marking asked');
// #1 story tap dwell
assert(/const CINE_TAP_MIN_MS=1200;/.test(src));assert(src.includes('if(tap&&!cs.lock&&Date.now()-(cs.shownAt||0)>=CINE_TAP_MIN_MS)this.cineNext(mc);')&&method('cineNext').includes('cs.shownAt=Date.now();'),'a page must show 1.2 s before a tap skips it');
// #2 hero reveal art
const hr=method('heroPickReveal');assert(hr.includes("const ck=this.skinKey?.('card_'+id,id)||('card_'+id),art=this.realTex?.(ck);")&&hr.includes('fig=this.add.image(w/2,h*.42,ck)'),'reveal shows the hero card art (silhouette only as fallback)');
// #9 Rewards (Daily Quests + Achievements) at C1-1
const F=vm.runInNewContext('('+/const FEATURE_OPEN=(\{[^}]*\})/.exec(src)[1]+')');assert(F.rewards===1&&F.daily===1&&F.achievements===1);
// #7 boss music: original quality kept and exempt from recompression
const cp=fs.readFileSync('scripts/compress-assets.py','utf8');
for(const f of ['assets/audio/bgm/gates_of_the_calamity.mp3','assets/audio/bgm/skyfall_sprint.mp3','assets/audio/bgm/skyfire_pursuit.mp3','assets/audio/bgm/bgm_endgame_boss.mp3','assets/audio/bgm/expedition_a19/bgm_ex_boss.mp3']){
  assert(cp.includes("'"+f+"'"),f+' in KEEP_HQ');const b=fs.readFileSync(f);let i=b.indexOf(Buffer.from([0xff]));while(i>=0&&!((b[i+1]&0xe0)===0xe0))i=b.indexOf(Buffer.from([0xff]),i+1);
  const br=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320][(b[i+2]>>4)&15];assert(br>=64,f+' first frame '+br+'k');}
assert(cp.includes('if f in KEEP_HQ: return f,a,a'));
console.log('Batch 8.3.100: no overlapping popups, story tap dwell 1.2 s, reveal art, Rewards at C1-1, boss music HQ passed');
