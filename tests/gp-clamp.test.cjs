// v8.3.172 owner bug: stuck at the Grandma's Pot ring edge. gpClamp must keep inward/tangential speed and land strictly inside.
const fs=require('fs'),assert=require('assert'),vm=require('vm');const g=fs.readFileSync('game.js','utf8');
const src=g.match(/  gpClamp\(p,S\)\{[^\n]*/)[0].trim();const ctx={Math};vm.createContext(ctx);vm.runInContext('this.o={'+src+'};',ctx);
const mk=(x,y,vx,vy)=>{const p={x,y,body:{velocity:{x:vx,y:vy},reset(a,b){this.velocity={x:0,y:0};}},setVelocity(a,b){this.body.velocity={x:a,y:b};}};return p;};
const S={x:0,y:0,R:300},m=282;
let p=mk(0,-290,100,-200); ctx.o.gpClamp(p,S); assert.ok(Math.hypot(p.x,p.y)<m,'lands inside'); assert.strictEqual(p.body.velocity.x,100,'tangential kept'); assert.strictEqual(p.body.velocity.y,0,'outward removed');
p=mk(0,-290,0,150); ctx.o.gpClamp(p,S); assert.strictEqual(p.body.velocity.y,150,'inward kept');
for(let i=0;i<50;i++){ const a=i*.37; p=mk(Math.cos(a)*400,Math.sin(a)*400,0,0); ctx.o.gpClamp(p,S); const q={...p}; ctx.o.gpClamp(p,S); assert.ok(p.x===q.x&&p.y===q.y,'second clamp is a no-op (no repeat reset)'); }
console.log('Grandma’s Pot ring clamp keeps movement and lands inside passed');
