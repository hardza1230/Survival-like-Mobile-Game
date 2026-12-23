// v8.3.186: Settings = Sound / Gameplay / Account · every row in exactly one group, rows are 52px and never overlap.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8'),i=src.indexOf('\n  buildSettings(){'),body=src.slice(i,src.indexOf('\n  // v6.95',i));
const run=(gm,W=360,H=668)=>{ const texts=[],rows=[];
  const Save={data:{settings:{sound:true}},saved:0,save(){this.saved++;}},ctx={Save,DEFAULT_SETTINGS:{},VOL_STEPS:[0,.5,1],applyVolSettings(){},Tele:{status:()=>'Off'},AdManager:{privacyRequired:true,privacyForm(){}},DEV_STATS_ON:false,GM_ENABLED:true,GM:{on:()=>gm,testing:()=>false},_lowMemFlag:false,clearLowMem(){},Sfx:{select(){},clear(){}},setTimeout(){},clearTimeout(){},FPS_CAP_SET:60};
  vm.createContext(ctx); const s=vm.runInContext('new (class{'+body+'\n})()',ctx);
  const node=()=>({setOrigin(){return this;}});
  Object.assign(s,{W,H,menu:{removeAll(){},add(){},setVisible(){}},add:{text:(x,y,t)=>{texts.push({y,t});return node();}},_screenBg(){},layoutControls(){},doGoogleAuth(){},_zone:(x,y,w,h,fn)=>s.tapZones.push({x,y,w,h,fn}),
    _rowBtn:(y,h,e,n,sub,v,c,fn,x,w)=>{rows.push({y,h,n,fn});s._zone(x,y,w,h,fn);}});
  s.buildSettings(); return{s,Save,texts,rows}; };
for(const gm of [false,true])for(const [w,h] of [[320,496],[360,668],[412,843]]){ const {s,texts,rows}=run(gm,w,h),g=n=>texts.find(t=>t.t===n).y;
  assert(g('Sound')<g('Gameplay')&&g('Gameplay')<g('Account'));
  const names=rows.map(r=>r.n);assert.equal(new Set(names).size,names.length,'no row twice');
  assert.equal(rows.length,gm?20:17,'every setting is on the page');
  const sec=n=>{const y=rows.find(r=>r.n===n).y;return y>g('Account')?'A':y>g('Gameplay')?'G':'S';};
  assert.equal(['Music Volume','Button Size','Frame Rate','Cloud Save Account','Reminders','Share Play Stats','Ad Privacy','Delete My Data'].map(sec).join(''),'SGGAAAAA');
  const z=s.tapZones.filter(q=>/^set_/.test(q.tag||''));assert.equal(z.length,rows.length);assert(rows.every(r=>r.h>=44),'easy to tap');
  const all=[...s.tapZones].sort((a,b)=>a.y-b.y);for(let k=1;k<all.length;k++)if(all[k-1].x+all[k-1].w>all[k].x&&all[k].x+all[k].w>all[k-1].x)assert(all[k].y>=all[k-1].y+all[k-1].h,'tap areas do not overlap');
}
{ const {s,Save}=run(false);s.tapZones.find(q=>q.tag==='set_flash').fn();assert.equal(Save.data.settings.flash,true);assert(Save.saved>0,'a tap saves the setting'); }
console.log('v8.3.186 settings groups passed');
