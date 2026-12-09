// v8.3.135 art orders 104 (Support cut-ins, action sheets, landing dust) + 108 (field items, Grandma dishes, tornado, Cocoa decoy).
// Packed WebP present · keys registered with literal URLs · stage-lazy (never boot) · art used when loaded, old visuals kept as fallback
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm');const root=__dirname+'/..',s=fs.readFileSync(root+'/game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
function fn(name){const at=s.indexOf('function '+name+'(');assert(at>=0,name);let i=s.indexOf('{',at),dep=0;for(;i<s.length;i++){if(s[i]==='{')dep++;else if(s[i]==='}'&&--dep===0)break;}return s.slice(at,i+1);}
for(const [inc,out,n] of [['support104','support104',13],['items108','items108',12]]){let man=JSON.parse(fs.readFileSync(root+'/assets/incoming/'+inc+'/MANIFEST.json','utf8'));man=Array.isArray(man)?man:man.assets;assert.equal(man.length,n,inc);
  for(const m of man){const src=fs.readFileSync(root+'/assets/incoming/'+inc+'/'+m.file);assert.equal(crypto.createHash('sha256').update(src).digest('hex'),m.sha256,m.key);
    const u='assets/art/'+out+'/'+m.key+'.webp',b=fs.readFileSync(root+'/'+u);assert.equal(b.slice(0,4).toString(),'RIFF',m.key);assert.equal(b.slice(8,12).toString(),'WEBP');assert(s.includes("'"+u+"'"),'literal url '+m.key);}}
for(const id of ['momo','mint','taro','yuzu','cocoa','sesame']){assert(s.includes("sup104_act_"+id+":{url:'assets/art/support104/sup104_act_"+id+".webp',frame:160}"));assert(s.includes("sup104_cutin_"+id+":'assets/art/support104/sup104_cutin_"+id+".webp'"));}
assert(s.includes("sup104_dust:{url:'assets/art/support104/sup104_dust.webp',fw:128,fh:64,frames:8"));assert(s.includes("vfx_fi_tornado:{url:'assets/art/items108/vfx_fi_tornado.webp',fw:160,fh:160,frames:8,rate:14,anchor:'center',loop:true}"));
// lazy: stage only, never boot · loaded with the chosen support / from chapter 2
const ac=vm.runInNewContext(fn('artClass').replace(/^function artClass\(k,u\)\{ if\(bootKeep\(k\)\)return null; u=u\|\|artUrl\(k\); if\(!u\)return null; /,'(function(k,u){ ').replace(/if\(k==='hr_icons'.*$/s,"return null; })"),{});
for(const k of ['sup104_act_momo','sup104_cutin_yuzu','sup104_dust','ic_fi_dango','ic_gp_tea','fi_decoy_doll','vfx_fi_tornado'])assert.equal(ac(k,'x'),'stage',k);
assert(s.includes("'sup104_cutin_'+su,'sup104_act_'+su,'sup104_dust'"));assert(s.includes("if(idx>=5)keys.push('ic_fi_dango'"));
// supportAct: switches to the act sheet (feet at .93, 1.27× height) and back to char_<id>; no art = untouched
const ctx={Math};const C=vm.runInNewContext('(class C{'+['supportAct'].map(method).join('\n')+'})',ctx);const c=new C();const have=new Set(['sup104_act_momo']),made=new Set();
c.realTex=k=>have.has(k);c.textures={getFrame:()=>({height:128})};c.anims={exists:k=>made.has(k),create:o=>made.add(o.key),generateFrameNumbers:(k,r)=>[r.start,r.end]};
const sp=()=>({type:'Sprite',active:true,_h0:76,displayHeight:76,height:128,setTexture(k,f){this.k=k;this.f=f;return this},setFrame(f){this.f=f},setOrigin(x,y){this.o=[x,y];return this},setScale(v){this.sc=v;return this},stop(){},play(k){this.pl=k}});
const a=sp();assert.equal(c.supportAct(a,'momo',0),true);assert.equal(a.k,'sup104_act_momo');assert.deepEqual(a.o,[.5,.93]);assert(Math.abs(a.sc-76*1.27/160)<1e-9);
c.supportAct(a,'momo','cast');assert.equal(a.pl,'sup104_cast_momo');assert(made.has('sup104_cast_momo'));c.supportAct(a,'momo','rel');assert.equal(a.pl,'sup104_rel_momo');
c.supportAct(a,'momo',-1);assert.equal(a.k,'char_momo');assert.deepEqual(a.o,[.5,1]);assert(Math.abs(a.sc-76/128)<1e-9);assert.equal(a._act,false);
const z=sp();assert.equal(c.supportAct(z,'mint',0),false);assert.equal(z.k,undefined,'no art → char sprite kept');
// hooks: jump frames, landing dust (code dust fallback), cast/release, cut-in art with badge fallback
const sa=method('supportAssist');assert(sa.includes("if(sp._act)sp.setFrame?.(Math.min(2,Math.floor(o.t*3)))"));assert(sa.includes("this.spawnFxAnim?.('sup104_dust',gx,gy-4,{force:true,normal:true,scale:110/128,depth:gy+1})"));assert(sa.includes('else for(let k=0;k<7;k++){'),'code dust fallback');
assert(sa.includes("this.supportAct?.(sp,id,'cast')")&&sa.includes("this.supportAct?.(sp,id,'rel')"));assert(sa.includes('h0:sp._h0,bot:true'));
const bu=method('supportBotUnique');assert(bu.includes("this.supportAct?.(sp,F.id,'cast')")&&bu.includes("this.supportAct?.(sp,F.id,'rel')"));assert(method('supportBotAnim').includes('F.h=F.h0||sp.displayHeight'));
const cu=method('supportCutin');assert(cu.includes("ck='sup104_cutin_'+id,cut=this.realTex?.(ck)")&&cu.includes("this.textures.exists(bk)?"),'cut-in art + badge fallback');
// 108: field item icon / tornado / decoy with emoji fallbacks; dish icons
const fd=method('fieldItemDrop');assert(fd.includes("this.realTex?.(ik)?this.add.image(x,y,ik).setDisplaySize(40,40)")&&fd.includes('this.add.text(x,y,def.em'));
const fu=method('fieldItemUse');assert(fu.includes("this.add.sprite(P.x,P.y,'vfx_fi_tornado',0).setDisplaySize(130,130)")&&fu.includes("this.add.text(P.x,P.y,'🌀'"));assert(fu.includes("this.add.image(x,y+28,'fi_decoy_doll').setOrigin(.5,.9375)")&&fu.includes("this.add.text(x,y,'🍫'"));assert(fu.includes("'ic_fi_'+def.k,def.em"));
assert(method('fieldItemTick').includes('if(T.o&&!T.art)T.o.rotation'),'tornado art not spun');
assert(method('gpPlate').includes("this.realTex?.('ic_gp_'+m.id)?this.add.image(x,y-6,'ic_gp_'+m.id)"));const gp=method('gpPopup');assert(gp.includes("gpIc=c=>{ const k='ic_gp_'+c.P.id")&&gp.includes('cards.forEach(gpIc)')&&gp.includes('gpIc(c);'));
console.log('support104-items108-art ok');
