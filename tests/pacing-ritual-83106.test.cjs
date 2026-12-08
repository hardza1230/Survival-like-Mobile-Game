// v8.3.106 owner 6 Dec: Story waves 60 s · side missions start by themselves around the player · Ritual ring follows, ≤20 s courses,
// Grandma's Table popup (pauses, tap to buy, Done finishes) · Strawberry pre-build shot uses the A31 family
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
assert(s.includes('const C1_WAVE_SEC=[48,60,0,60,60,60,60],C1_RECOVERY_SEC=8;'),'60 s waves');
assert(s.includes('const SIDE_AUTO=true,SIDE_AUTO_DELAY=4,SIDE_AUTO_MIN_LEFT=25,SIDE_AUTO_FIRST=20;')&&s.includes('const GP_FOLLOW=false,GP_COURSE_MAX=20,GP_POPUP=true;'),'config (ring fixed since v8.3.107)');
// side auto-start: waits SIDE_AUTO_DELAY idle seconds in a wave, moves the object to the player, then starts it
{ const K=vm.runInNewContext('const SIDE_AUTO=true,SIDE_AUTO_DELAY=4,SIDE_AUTO_MIN_LEFT=25;class K{'+method('tickChapterSideObjects')+'};K',{});
  const started=[],d={objects:[{def:{mission:'hunt'},x:900,y:900,visuals:[],done:false},{def:{g2:true},x:0,y:0,visuals:[],done:false}]};
  const sc=Object.assign(new K(),{player:{x:10,y:20},mode:'wave',waveTimer:50,elapsed:0,_stack:null,_v83Mission:null,g2Inv:()=>[],dist:()=>999,chapterSideObjectStart:(dd,o)=>{started.push(o);o.done=true;}});
  sc.tickChapterSideObjects(d); sc.elapsed=3; sc.tickChapterSideObjects(d); assert.equal(started.length,0,'waits 4 s');
  sc.elapsed=4.1; sc.tickChapterSideObjects(d); assert.equal(started.length,1,'starts by itself'); assert.equal(started[0].x,10); assert.equal(started[0].y,20,'around the player');
  d.objects.push({def:{mission:'purge'},x:1,y:1,visuals:[],done:false}); sc.waveTimer=20; sc.elapsed=20; sc.tickChapterSideObjects(d); sc.elapsed=30; sc.tickChapterSideObjects(d); assert.equal(started.length,1,'not with < 25 s left');
  sc.waveTimer=50; sc._v83Mission={}; sc.elapsed=40; sc.tickChapterSideObjects(d); sc.elapsed=50; sc.tickChapterSideObjects(d); assert.equal(started.length,1,'one at a time'); }
assert(method('placeChapterSideObjects').includes("if(typeof SIDE_AUTO!=='undefined'&&SIDE_AUTO&&!def.g2){ d.objects.push({def,x,y,visuals,done:false}); return; }"),'no far pillars for auto missions');
const T=method('gpTick'),Tb=method('gpTable'),P=method('gpPopup');
assert(T.includes('if(S.popup)return;')&&T.includes('S.x+=(p.x-S.x)*k;')&&T.includes("S.rt>(typeof GP_COURSE_MAX!=='undefined'?GP_COURSE_MAX:30)"),'ring follows · 20 s course');
assert(Tb.includes('this.gpPopup(o,S);'),'table opens the popup');
assert(P.includes("this.physics?.pause?.(); this.state='cinematic';")&&P.includes('this.gpBuy(S,c.P);')&&P.includes('else this.gpFinish(o,S);')&&P.includes('this._gpPopupDone=close;'),'popup pauses, buys, Done finishes');
assert(fs.readFileSync('scripts/qa-bots.cjs','utf8').split('_gpPopupDone').length>=3,'bots close the popup');
assert(s.includes("strawberryShoot(){if(this._ok('strawberryShoot',0.12)){const k=this.a21Pick?.('momo_shot');if(!(k&&this.playFile(k,0.62,1))&&!this.playFile('sfx_strawberry_soft_shot',0.62))"),'pre-build shot = A31');
console.log('Pacing 8.3.106: 60 s waves, side auto-start, Ritual popup, Strawberry shot passed');
