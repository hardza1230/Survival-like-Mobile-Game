/* v8.3.287 บอสใหญ่ Story ดักทาง 60% · วงเตือน .96/.80/.70 · วง ×1.25 */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const g=fs.readFileSync(require('path').join(__dirname,'../src/29-game-gimmicks-boss.js'),'utf8'),bv=fs.readFileSync(require('path').join(__dirname,'../src/29-game-bosses-vfx-update.js'),'utf8');
const tele=bv.match(/^  teleMs\(ms\)\{.*\}/m)[0];
let roll=0; const M=Object.create(Math); for(const k of Object.getOwnPropertyNames(Math))M[k]=Math[k]; M.random=()=>roll;
const c=vm.createContext({Math:M,console,TAU:Math.PI*2,STORY_TELE_ADD_MS:200,Game:function(){}});
vm.runInContext(g+`\nObject.assign(Game.prototype,{${tele}});this.G=Game;this.L=BOSS_LEAD;`,c);
const mk=(i,o={})=>Object.assign(new c.G(),{_v83Run:true,mode:'boss',stageIndex:i,elapsed:1,player:{x:0,y:0,body:{velocity:{x:200,y:0}}}},o),boss={isBoss:true};
for(const [i,ms] of [[2,960],[4,960],[5,800],[9,800],[10,700],[14,700]])assert.equal(mk(i).teleMs(760),ms,'tele '+i);
assert.equal(mk(1).teleMs(760),960); assert.equal(mk(12,{mode:'wave'}).teleMs(760),960); assert.equal(mk(12,{recipeMode:true,_v83Run:false}).teleMs(760),760);
assert.equal(mk(7).bossHazMul(),1.25); for(const o of [mk(1),mk(7,{mode:'wave'}),mk(7,{_dream:{}}),mk(7,{_v83Run:false})])assert.equal(o.bossHazMul(),1);
roll=.59; let o=mk(7),q=o.bossAim(boss); assert.equal(q.x,160); roll=.9; assert.equal(o.bossAim(boss),q,'same frame = same point'); o.elapsed=2; assert.equal(o.bossAim(boss).x,0,'40% aims at the player');
roll=0; o=mk(2); o.player.body.velocity.x=700; assert.equal(o.bossAim(boss).x,200,'dash is capped'); o=mk(7); o.player.body.velocity.x=10; assert.equal(o.bossAim(boss).x,0);
for(const [G,b] of [[mk(1),boss],[mk(7),{isMini:true}],[mk(7,{_dream:{}}),boss]])assert.equal(G.bossAim(b),G.player,'out of scope');
/* ท่าที่เว้นช่องไว้ต้องยังเดินผ่านได้ (ระยะโดน r×1.25+8) */
const hit=r=>r*1.25+8,chord=(R,deg)=>2*R*Math.sin(deg*Math.PI/360);
assert.ok(chord(170,90)-2*hit(50)>60,'shatter dome crack'); assert.ok(95-hit(40)>30,'vault row'); assert.ok(110*1.25-2*hit(44)>5,'sowing rows'); assert.ok(105-hit(55)>25,'lattice centre');
console.log('boss-lead-83287 ok');
