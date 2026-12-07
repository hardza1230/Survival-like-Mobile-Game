// v8.3.121 audit: Grandma's Table popup must never leave the game stuck in 'cinematic'
const fs=require('fs'),src=fs.readFileSync(__dirname+'/../src/24-game-missions.js','utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
ok(src.includes("if(S.phase==='table'&&!S.popup&&S.plates?.length&&!S.plates.some(P=>P.pad)){ this.gpFinish(o,S); return; }"),'popup-table guard waits while the popup is open');
ok(/if\(S\.popup\)\{ S\.popup=false; this\.physics\?\.resume\?\.\(\); if\(this\.state==='cinematic'\)this\.state=prev==='cinematic'\?'play':prev; \}/.test(src),'cleanup restores state when the popup is torn down elsewhere');
ok(src.includes("tickV83Mission(){ const VM=this._v83Mission; if(!VM||this.state!=='play')return;"),'v83 mission cannot expire under a popup');
// behaviour: cleanup from sigClear restores play
const m=src.match(/let cleaned=false; const cleanup=\(\)=>\{[^\n]*?\} \};/);ok(!!m,'cleanup found');
if(m){const sc={state:'cinematic',physics:{resume(){sc.res=1;}},input:{off(){}}};const S={popup:true};const prev='play',L={active:true,destroy(){}},onTap=()=>{};
 const f=new Function('S','prev','L','onTap',m[0].replace('let cleaned=false; const cleanup=','let cleaned=false; return ')).call(sc,S,prev,L,onTap);f.call(sc);ok(sc.state==='play'&&sc.res===1,'state back to play after external cleanup');}
if(bad){process.exit(1);}console.log('popup-state-83121: ok');
