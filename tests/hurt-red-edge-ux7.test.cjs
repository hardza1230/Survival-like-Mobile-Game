// UX fix 5: low HP and hits show a red screen edge (tint fill), and Screen Flash Off silences every flash
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index);};
const Save={data:{settings:{}}},C=vm.runInNewContext('(class{'+method('vfxHurtFlash')+method('tickNearDeath')+'})',{Save,Math,Sfx:{heartbeat(){}},Phaser:{Math:{Clamp:(v,a,b)=>Math.max(a,Math.min(b,v))}}});
const g=new C(),made=[],img=()=>new Proxy({calls:[]},{get:(o,k,p)=>k==='calls'?o.calls:(...a)=>{o.calls.push([k,...a]);return p;}});
Object.assign(g,{W:390,H:844,camUI(){},tweens:{add(){}},add:{image:(x,y,k)=>{const q=img();made.push([k,q]);return q;}},screenShake(){},elapsed:1,player:{hp:29,maxhp:100},lowHpVig:img()});
g.vfxHurtFlash();assert.equal(made[0][0],'vignette');assert(made[0][1].calls.some(c=>c[0]==='setTintFill'));
Save.data.settings.flash=false;g.vfxHurtFlash();assert.equal(made.length,1,'Screen Flash Off');
const alpha=()=>g.lowHpVig.calls.filter(c=>c[0]==='setAlpha').pop()[1];g.tickNearDeath(.016);const a=alpha();assert(a>.3&&a<.6);g.player.hp=1;g.tickNearDeath(.016);assert(alpha()>a&&alpha()<=.9,'redder near zero');
assert(src.includes("this.lowHpVig=this.add.image(this.W/2,this.H/2,'vignette').setScrollFactor(1).setDepth(41).setDisplaySize(this.W,this.H).setTintFill(0xff2b3a)"));
assert(/flash!==false\)this\.cameras\?\.main\?\.flash/.test(method('killSlowmo'))&&/fire&&Save\.data\.settings\?\.flash!==false/.test(method('fxScopeStop')));
console.log('Red edge on hits and low HP, Screen Flash Off respected passed');
