// v8.3.178 Garden scene art ships again, trip clock never says 60m, Support text stays on screen, chest page speaks Sugar
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..'),s=fs.readFileSync(root+'/game.js','utf8');
const method=n=>{const i=s.search(new RegExp('\\n  '+n+'\\('))+1;assert(i>0,n);const e=s.slice(i+3).search(/\n  (?:[a-zA-Z_0-9]+\(.*\)\s*\{|\/[\/*])/);return s.slice(i,i+3+e);};
// every texture the Garden scene reads is registered and on disk
const used=['pt_dim','pt_foes','pt_pop','pt_loot'];for(const c of [1,2,3])for(const k of ['sky','mid','ground'])used.push('pt_c'+c+'_'+k);
for(const k of used){const m=new RegExp('\\n  '+k+":(?:\\{url:)?'(assets/art/patrol70/[a-z0-9_]+\\.webp)'").exec(s);assert(m,k+' registered');assert(fs.existsSync(path.join(root,m[1])),m[1]);}
// it loads with the Garden page only, not with the hub
const re=vm.runInNewContext(s.slice(s.indexOf('const MENU_GROUPS'),s.indexOf('const UI_ART_RE'))+s.slice(s.indexOf('function menuGroupRe'),s.indexOf('// v6.45',s.indexOf('function menuGroupRe')))+';menuGroupRe');
assert(re('dig').test('assets/art/patrol70/pt_foes.webp'));assert(!re('hub').test('assets/art/patrol70/pt_foes.webp'));
// trip clock
const clock=/const mt=Math\.ceil\(left\/60000\),hh=[^;]*;/.exec(s)[0],fmt=left=>vm.runInNewContext(clock.replace('const','var')+"(hh?hh+'h ':'')+mm+'m'",{Math,left});
assert.equal(fmt(8*3600e3-500),'8h 0m');assert.equal(fmt(7*3600e3+1),'7h 1m');assert.equal(fmt(59e3),'1m');
for(let t=1;t<12*3600e3;t+=61111)assert(!/60m/.test(fmt(t)));
// three heroes stay inside the scene frame
const [,a,b]=/x=fx\+fw\*(\.\d+)-i\*(\d+),k=.{0,30}'char_'\+hc/.exec(s).map(Number);assert(340*a-2*b>=36,'third hero inside the frame');
// Support text: always scaled to the width it is given, one description per hero
const out=[],cfg=s.slice(s.indexOf('const SUPPORT_BUFF_SEC='),s.indexOf('const SUPPORT_UQ='));
const G=vm.runInNewContext(cfg+';const SUPPORT_CD=25;(class{'+method('supportDesc')+method('supportLines')+'})',{});
const g=new G();g.menu={add(){}};g.add={text:(x,y,t)=>{const o={width:t.length*7,k:1,setOrigin(){return o;},setScale(k){o.k=k;return o;}};out.push(o);return o;}};
for(const id of ['momo','mint','cocoa','taro','yuzu','sesame']){const L=g.supportDesc(id);assert.equal(L.length,3);assert(/Fights beside you for 10s, then casts/.test(L[1]));g.supportLines(L,180,700,332);}
assert(out.every(o=>o.width*o.k<=332.01),'no Support line wider than the screen');
// Sugar Chest starts at the best open band; the player can still go lower
const band=vm.runInNewContext(/function sugarChestBand[^\n]*/.exec(s)[0]+';sugarChestBand',{Math,gachaMaxBand:()=>4});
assert.equal(band(undefined),4);assert.equal(band(0),0);assert.equal(band(9),4);
const shop=method('buildChestShop')+method('openChest');assert(!shop.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,'').includes('Thread'),'chests cost Sugar: no Thread on these screens');
assert(s.includes("_screenBg('Mochi Bazaar','screen_bazaar','hub')"),'Bazaar Back goes Home');
// Android memory: page change frees other pages' art (no 20 s shield), never the opened page's; stage-only art goes too
const mk=(android,mb)=>{const calls=[],T={hub_menu:1,own_a:1,e_void_crumb:1,mini_jelly_animated:1,boss_x:1,fx_boom:1},cls={hub_menu:'menu',own_a:'menu',boss_x:'stage'};
  const C=vm.runInNewContext('(class{'+method('menuTexTrim')+method('menuPark')+'})',{_isAndroid:android,MENU_TEX_CAP_MB:240,Object,Set,stageRunSkip:k=>k==='e_void_crumb',menuGroupRe:()=>/own/,artUrl:k=>k});
  const g=new C();Object.assign(g,{state:'menu',mb,menu:{removeAll(){calls.push('clear');}},_menuArtTry:{hub:1,char:2},texMB(){return this.mb;},stageRequiredKeys:()=>['fx_boom'],texFreeForRun(){calls.push('run');},texFreeLobby(){calls.push('lobby');},
    texEvict(p,b,force){assert(force,'no 20 s shield');let n=0;for(const k in T)if(p(k,cls[k]||'core')){delete T[k];n++;this.mb-=20;}return n;}});return{g,T,calls};};
{const {g,T}=mk(true,400);assert.equal(g.menuTexTrim('char'),4);assert.deepEqual(Object.keys(T),['own_a','fx_boom']);assert.deepEqual(Object.keys(g._menuArtTry),['char'],'freed pages may load again at once');}
{const {g,T,calls}=mk(true,200);assert.equal(g.menuTexTrim('char'),0);assert.equal(calls.length,0);assert.equal(Object.keys(T).length,6,'under the cap: nothing freed');}
{const {g}=mk(false,400);assert.equal(g.menuTexTrim('char'),0,'desktop unchanged');}
{const {g,calls}=mk(true,400);g.menuPark(4);assert.deepEqual(calls,['clear','run','lobby']);assert(g._menuParked&&g._stagePinned.has('fx_boom'));}
const run=method('startRun');assert(run.indexOf('this.menuPark?.(idx)')>0&&run.indexOf('this.menuPark?.(idx)')<run.indexOf('this.ensureStageArt(idx'),'menu art is freed before the stage art loads');
assert(s.includes("if(this._menuParked){ if(this._enteringStageArt)return; this._menuParked=false; }"),'a failed load can draw the menu again');
assert(s.includes("Tele.ev('gfx_lost'"));
// v8.3.179 Yuzu's passive text matches the code: max(0.3, max HP × 5% × 1%) HP per second
assert(g.supportDesc('yuzu')[2].endsWith('+0.3 HP/s or more'));assert.equal((s.match(/Math\.max\(\.3,\(p\.maxhp\|\|100\)\*k\*\.01\)/g)||[]).length,2);
console.log('garden-support-shop ok');
