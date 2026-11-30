// v8.3.50 art order 99: layered scroll-story opening (31 layers + 7 VFX) packed, menu-lazy, staged reveal, fallback to storybook
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const s=fs.readFileSync('game.js','utf8'),rows=JSON.parse(fs.readFileSync('assets/incoming/scrollstory99/MANIFEST.json','utf8'));
assert.equal(rows.length,38);
for(const r of rows){const b=fs.readFileSync('assets/incoming/scrollstory99/'+r.file);assert.equal(b.length,r.bytes,r.key);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);
  const w=fs.readFileSync('assets/art/scrollstory99/'+r.key+'.webp');assert(w.slice(0,4).toString()==='RIFF'&&w.slice(8,12).toString()==='WEBP',r.key);
  assert(s.includes(r.key+(r.layer==='fx'?":{url:'assets/art/scrollstory99/":":'assets/art/scrollstory99/")+r.key+'.webp'),r.key+' registered');}
const re=s.match(/const LAZY_MENU_ART_RE=(\/.*\/);/)[1];assert(eval(re).test('assets/art/scrollstory99/ss_p01_bg.webp'),'menu-lazy');
assert(/const SS99_BOX=\{"ss_p01_mid":\[/.test(s),'trim offsets');
for(const m of ['  scrollLayersReady(sc){','  scrollLayersReveal(mc,P){','  scrollFx(mc,P,f){'])assert(s.includes(m),m);
assert(s.includes("if(mc.sc.scrollLayers&&!mc._noLayers){ mc._noLayers=true; drop(); keys=this.mcKeys(mc.sc,{noLayers:true}); go(); return; }"),'missing layers → load storybook set instead');
assert(s.includes("s00:{title:'LONG AGO',cine:true,book:true,scrollLayers:true,cineFull:true,"),'opening uses layers in the full-screen cinematic');
for(const m of ['  cineStory(mc){','  cineNext(mc){','  cineFx(mc,S,f){','  cineTick(mc){','  cineAct(mc){','  cineEnd(mc,seen){'])assert(s.includes(m),m);
assert(s.includes('if(fx.add)sp.setBlendMode(Phaser.BlendModes.ADD);'),'v8.3.51 additive story FX (black square bug)');
assert(s.includes("const px=(W-Math.min(W-24,560))/2;"),'tick has panel x (v8.3.50 headless bug)');
console.log('scrollstory99 art ok');
// v8.3.52 owner: stronger transitions, story-focused zoom, clearer interaction prompts
for(const m of ['  cineAskAct(mc,S,d){','  cinePunch(mc,S,tone){'])assert(s.includes(m),m);
assert(s.includes("this.tweens.add({targets:old.cam,z:old.cam.z*1.45,duration:520,ease:'Quad.in'})"),'zoom-through transition');
assert(s.includes("big=this.add.text(W/2,ty+r+46,d.actT?.[0]||(d.act==='hold'?'HOLD':'SWIPE UP')"),'big action label');
assert(s.includes('m.invertAlpha=true; dim.setMask(m);'),'spotlight on the target');
console.log('cinematic polish ok');
// v8.3.53 owner 🐞: seed centred in the spotlight, hold progress on the circle edge, swipe feedback
assert(s.includes("this.tweens.killTweensOf(S.cam); this.cineTick(mc);"),'camera frozen before the prompt is placed');
assert(s.includes("const seed=(d.target&&S.L.find(q=>q.k===d.target))||S.L.find(q=>/seed/.test(q.k||'')&&!q.pair)||S.L[S.L.length-1],bb=seed.im.getBounds(),tx=bb.centerX,ty=bb.centerY;"),'prompt centred on the real seed');
assert(s.includes('cs.arc.arc(ax,ay,ar,-Math.PI/2,e)'),'hold progress around the edge');
assert(s.includes('cs.swipeK=Math.min(1,dy/130);')&&s.includes("if(cs.hole)cs.hole.y=oy;"),'seed + spotlight follow the swipe');
console.log('interaction fixes ok');
