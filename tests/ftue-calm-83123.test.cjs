// v8.3.123 FTUE audit (owner pick): fewer banners in the first minutes
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s25=rd('25-game-story-clear.js'),s29=rd('29-game-bosses-vfx-update.js'),s23=rd('23-game-run-waves.js'),s28=rd('28-game-combat-enemies.js'),s08=rd('08-economy-gear-shop.js'),s00=rd('00-config.js'),s24=rd('24-game-missions.js');
// 1) locked systems stay quiet
ok(s28.includes("if(bSugar&&(typeof featureOpen!=='function'||featureOpen('bestiary'))){ this.showBanner('📖 Codex Rank Unlocked'"),'codex banner gated by featureOpen');
ok(s08.includes("g.showBanner&&(typeof featureOpen!=='function'||featureOpen('daily')))g.showBanner('📅 Daily Quest Complete'"),'daily banner gated by featureOpen');
// 2) boss/mini move banners: once per stage
ok(/if\(b\.atkCd>0\)return;\n    this\._bnMoveT=this\.time\?\.now\?\?-1;/.test(s29),'attack dispatch marks the move frame');
ok(s23.includes('this._lastBanner=null;this._bnSeen=null;this._bnMoveT=-1;'),'startStage resets move-banner memory');
const m=s25.match(/  showBanner\(title,sub,ms\)\{ (if\(this\._bnMoveT[^\n]*?seen\.add\(k\); \})/);ok(!!m,'showBanner dedupe found');
if(m){ const gate=new Function('title',m[1]+' return true;'); const sc={time:{now:100},_bnMoveT:100};
  ok(gate.call(sc,'🌊 Sewer Overflow')===true,'first move banner shows'); ok(gate.call(sc,'🌊 Sewer Overflow')!==true,'repeat move banner hidden');
  ok(gate.call(sc,'🫧 Bubble Split')===true,'other move shows once'); sc.time.now=200; ok(gate.call(sc,'🌊 Sewer Overflow')===true,'non-move banners (other frames) never hidden'); }
// 3) first side mission waits until 20 s
ok(/SIDE_AUTO_FIRST=20\b/.test(s00),'SIDE_AUTO_FIRST=20');
ok(s24.includes("if(now<(typeof SIDE_AUTO_FIRST!=='undefined'?SIDE_AUTO_FIRST:0)){ d._sideIdleAt=null; return; }"),'side auto-start waits for SIDE_AUTO_FIRST');
ok(s24.includes("((this.waveTimer||0)<SIDE_AUTO_MIN_LEFT&&!(this._v83Run&&!d._autoN))")&&s24.includes('d._autoN=(d._autoN|0)+1;'),'first story side start ignores the 25 s wave-left guard');
ok(s29.includes("this._bnMoveT=this.time?.now??-1; this.showBanner?.('⚠️ '+nm+' gathers power!'"),'big-move banner also once per stage');
if(bad)process.exit(1);console.log('ftue-calm-83123: ok');
