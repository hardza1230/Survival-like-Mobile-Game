// v8.3.284: Hunger Herald lasts the 60 seconds it promises, counted once
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const G=new Function('HH_ORBIT','HH_EMPOWER_GOAL','HH_BEAM_CD','HH_BEAM_R','TAU','HH_MIN_MAX','return class{'+m('sigTick')+'\n'+m('hhTick')+'}')(260,12,[2.6,2],560,6.283,4);
{const S={type:'hungerHerald',ang:0,h:{x:0,y:0},gates:[],minions:[],beamCd:9,mCd:9,powKills:0},o={type:'hungerHerald',target:60,progress:0},g=Object.assign(new G(),{state:'play',_sig:S,player:{x:0,y:0},artIsSpr:()=>false,hhFinish(){this.done=true;}});let t=0;while(!g.done&&t<100){g.sigTick(.1,o);t+=.1;if(Math.abs(t-30)<.05)assert(Math.abs(o.progress-30)<.2,'half way at 30s');}assert(t>59.8&&t<60.3,'ends at '+t);}
console.log('herald-60s-83284 ok');
