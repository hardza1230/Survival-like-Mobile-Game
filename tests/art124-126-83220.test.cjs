// v8.3.220 art orders 124 (mission charms), 125 (Upgrade Forge), 126 (mission popups)
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert'),vm=require('vm');const R=path.join(__dirname,'..'),src=fs.readFileSync(R+'/game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  [A-Za-z_$][\w$]*\(/g;r.lastIndex=i+4;const x=r.exec(src);return src.slice(i,x?x.index:undefined).replace(/\n  \/\*[^\n]*$/,'');};
let n=0;for(const [b,c] of [['charms124',16],['upgrade125',7],['mission_popup126',31]]){ const d=R+'/assets/incoming/'+b+'/',M=JSON.parse(fs.readFileSync(d+'MANIFEST.json','utf8')),rows=Array.isArray(M)?M:M.assets||M.files; assert.equal(rows.length,c);
  for(const r of rows){ const x=fs.readFileSync(d+path.basename(r.file)); assert.equal(x.length,r.bytes,r.key); assert.equal(crypto.createHash('sha256').update(x).digest('hex'),r.sha256,r.key);
    const u='assets/art/'+b+'/'+r.key+'.webp',w=fs.readFileSync(R+'/'+u); assert.equal(w.toString('ascii',0,4)+w.toString('ascii',8,12),'RIFFWEBP'); assert.ok(src.includes(r.key+(r.key.startsWith('vfx_')?":{url:'":":'")+u+"'"),r.key+' registered'); n++; } }
assert.ok(src.includes("if(/^(?:ch124|up125|vfx_up125)_/.test(k))return 'menu'; if(/^(?:pop126|"),'lazy: menu / stage, never boot');
// popup art is kept with its mission and freed with it; pot dishes that also drop on the ground (chapter 2+) are not freed
const F=vm.runInNewContext(/const MISSION_TEX_FAM=[^\n]*/.exec(src)[0]+'\n'+/const POP_BANNER=[^\n]*/.exec(src)[0]+'\n({F:MISSION_TEX_FAM,popKey})');
for(const t of ['hunt','purge','cleanAir','hungerHerald','hungersMouth','grandmasPot','frozenPantry','grandmasGolem','capture','shakeTrees','mirrorPath','vaultAltar','seasonCycle','defendNectar']){ const k=F.popKey(t); assert.ok(src.includes('  '+k+":'assets/"),t+' header exists'); assert.ok(F.F[t].includes(k)&&F.F[t].includes('pop126_frame'),t); }
assert.ok(!F.F.grandmasPot.some(p=>'ic_gp_tea'.startsWith(p)||'ic_gp_cake'.startsWith(p)));
// header height: full when it fits, cropped down to 90 px, hidden below that or without art
const o=vm.runInNewContext('(new (class{'+m('popHeadH')+m('popFrame')+m('popPlate')+'})())',{Math});
o.realTex=()=>true;assert.deepEqual([500,120,60].map(r=>o.popHeadH('k',312,r)),[137,120,0]);o.realTex=()=>false;assert.equal(o.popHeadH('k',312,500),0);assert.equal(o.popHeadH(null,312,500),0);
assert.equal(o.popFrame({},0,0,9,9),null);assert.equal(o.popPlate({},0,0,0,9,9),null,'no art = old drawn boxes');
const M=m('msnChoice');assert.ok(M.includes('if(!fp)bg.fillStyle(0x2a1a12,.98)')&&M.includes("c.em,{fontSize:'28px'}"),'fallback box and emoji kept');
for(const [f,s] of [['missionAsk','popKey(type)'],['gpCourse',"banner:'pop126_pot_ready'"],['ggAsk',"banner:'pop126_golem_bake'"],['seasonAskTick',"banner:'pop126_season_pick'"],['ultDecisionOpen',"'pop126_trial_decide'"],['gpPopup',"'pop126_pot_table'"],['ultCursePopup',"'ult_curse_pads'"],['placeChapterSideObjects','popArtNeed'],['charmPopup',"'ch124_charm_'+C.k"],['charmGain',"'ch124_frag_'+C.k"]])assert.ok(m(f).includes(s),f);
const G=m('gearUpScreen');for(const k of ["'up125_hammer':'gear_w_pipe_hammer'","'up125_anvil'","'up125_bg'","vfx('spark'","vfx('absorb'","vfx('burst'","vfx('bonus'","'vfx_rarity_up'","'vfx_glow'"])assert.ok(G.includes(k),k);
console.log('art 124/125/126: '+n+' files packed, lazy, hooked with fallbacks');
