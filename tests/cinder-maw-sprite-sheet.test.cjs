const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=__dirname+'/../',src=fs.readFileSync(root+'game.js','utf8');
const names=['hmRedAnimFrame','hmRedAnimTick','hmRedHit','hmRedFinish'];
const methods=names.map(n=>n+'('+src.split('\n  '+n+'(')[1].split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0]);
const K=vm.runInNewContext('class K{'+methods.join('\n')+'};K',{Sfx:{clear(){},dead(){}},Save:{save(){}},Stats:{end(){}}});
test('one 1024x1024 transparent-grid WebP is configured for 16 256px frames',()=>{
  const b=fs.readFileSync(root+'assets/art/mouth_red/mouth_red_boss_anim.webp');
  assert.equal(b.subarray(8,16).toString(),'WEBPVP8X');
  assert.ok(b[20]&0x10,'alpha');assert.equal(b.readUIntLE(24,3)+1,1024);assert.equal(b.readUIntLE(27,3)+1,1024);
  assert.ok(b.length<380000);
  assert.match(src,/mouth_red_boss_anim:\{url:'[^']+',fw:256,fh:256,frames:16/);
  assert.match(src,/'mouth_red_boss',e\.x,e\.y,204,0/);
  assert.match(src,/if\(this\._mouthRedRequest\)for\(const k of \['mouth_red_boss','mouth_red_vent','mouth_red_boss_anim'\]\)/);
});
test('idle, walk, wind up, fire and hit select the right frame ranges',()=>{
  const k=new K();
  assert.equal(k.hmRedAnimFrame({t:0}),0);assert.equal(k.hmRedAnimFrame({t:.47}),2);
  assert.equal(k.hmRedAnimFrame({t:.24,moving:true}),6);
  assert.equal(k.hmRedAnimFrame({t:.29,wind:.22,hurt:0}),8);
  assert.equal(k.hmRedAnimFrame({wind:.07}),9);
  assert.equal(k.hmRedAnimFrame({fire:.27,hurt:0}),10);assert.equal(k.hmRedAnimFrame({fire:.04}),11);
  assert.equal(k.hmRedAnimFrame({hurt:.02,moving:true}),12);assert.equal(k.hmRedAnimFrame({hurt:.15}),13);
});
test('overlay moves and flips with the boss, hit is rate limited, and fallback restores alpha',()=>{
  const k=new K(),e={active:true,x:100,y:200,alpha:1,body:{velocity:{x:31,y:3}},setAlpha(a){this.alpha=a;}};
  const s={active:true,setPosition(x,y){Object.assign(this,{x,y});return this;},setDepth(n){this.z=n;return this;},setFlipX(v){this.flipX=v;},setFrame(n){this.frame=n;}};
  const r=k._mouthRed={boss:e,visual:s,hasAnim:true,animT:1,hurtAt:-10,phase:'quiet',volley:2};
  k.hmRedAnimTick(r,.04);assert.equal(s.x,100);assert.equal(s.y,200);assert.equal(s.flipX,true);assert.equal(e.alpha,.01);
  k.hmRedHit(e);k.hmRedAnimTick(r,.06);assert.equal(s.frame,12);const before=r.hurtAt;
  k.hmRedHit(e);assert.equal(r.hurtAt,before);
  e._hideOk=true;s.active=false;k.hmRedAnimTick(r,.10);assert.equal(e.alpha,1);assert.equal(e._hideOk,false);
});
test('KO shows both poses before result and keeps the single reward rule',()=>{
  const k=new K(),frames=[],timers=[],wallet={wins:0};
  k.hmRedWallet=()=>wallet;k.grantGear=()=>{k.paid=(k.paid||0)+1;return {};};
  k.hmRedDrawResult=()=>{k.shown=true;};k.hudVisible=()=>{};k.physics={pause(){}};k.player={setVelocity(){}};
  k.time={delayedCall(ms,fn){timers.push([ms,fn]);}};
  k._mouthRed={entry:'stone',hasAnim:true,visual:{active:true,setFrame:n=>frames.push(n)}};
  k.hmRedFinish(true);k.hmRedFinish(true);assert.equal(k.paid,1);assert.deepEqual(frames,[14]);assert.equal(k.shown,undefined);
  assert.deepEqual(timers.map(t=>t[0]),[150,470]);timers[0][1]();assert.deepEqual(frames,[14,15]);timers[1][1]();assert.equal(k.shown,true);
});
