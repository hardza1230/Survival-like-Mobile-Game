// v8.3.284: the run starts as soon as it is paid (once, also on a double tap); leaving the loading screen must refund the free entry / keys spent by startPinnacle.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const grab=n=>{const i=src.indexOf('  '+n+'(');assert(i>0,n);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}};
const save={riftKeys:0,pinnacleFreeUsed:false,delve:{best:30}};
const ctx={Sfx:{},Save:{data:save,save(){}},atlasPinnacleOpen:()=>true,PINNACLE_KEY_COST:3,RECIPE_FRAGS_PER_KEY:5,COLORS:{grape:1,pink:2}};
vm.createContext(ctx);
vm.runInContext('class S{'+grab('startPinnacle')+grab('pinnacleRefund')+'}; this.S=S;',ctx);
const s=new ctx.S();let runs=[];
Object.assign(s,{state:'menu',W:390,H:844,menu:{add(){},removeAll(){}},tapZones:[],add:{text:()=>({setOrigin(){return this;}})},_screenBg(){},menuToast(){},buildMenuScreen(){},
  startRun(idx){runs.push([idx,this._pinnacleRequested,this._farmFocusRequested].join());}});
// free entry
s.startPinnacle(); s.startPinnacle(); assert.strictEqual(save.pinnacleFreeUsed,true,'free entry used when Pinnacle starts'); assert.deepStrictEqual(runs,['14,true,all','14,true,all'],'a second tap goes on without paying again');
s.pinnacleRefund(); assert.strictEqual(save.pinnacleFreeUsed,false,'leaving refunds the free entry'); assert.strictEqual(s._pinnacleRequested,false);
// key entry
save.pinnacleFreeUsed=true; save.riftKeys=5; s.startPinnacle(); s.startPinnacle(); assert.strictEqual(save.riftKeys,2,'keys paid once');
s.pinnacleRefund(); s.pinnacleRefund(); assert.strictEqual(save.riftKeys,5,'leaving refunds the keys once');
assert(src.includes('this.cancelMissionEntry();this.pinnacleRefund?.();'),'a failed stage load goes through the refund');
console.log('pinnacle-refund ok');
