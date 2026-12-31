// v8.3.284: the defeat tip names Chapter 1 stages like the rest of the game
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const st=[...Array(5).fill({}),{chapter:1,chapterStage:1},{chapter:1,chapterStage:2}],S={threads:()=>0,talCanBuy:()=>false},lab=new Function('STAGES','return {'+m('stageLab')+'}')(st);
S.stageLab=lab.stageLab;const G=new Function('Save','UPG_ORDER','STAGES','return class{'+m('powerAdvice')+'}')(S,[],st),g=new G();
assert(g.powerAdvice(5).text.includes('Replay C1-5 '));assert(g.powerAdvice(6).text.includes('Replay C2-1 '));
console.log('advice-label-83284 ok');
