// v8.3.284: falling again after a revive pays only the new kills
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
{ const i=src.indexOf('exp=Math.max(0,Math.round((this.kills+this.stageIndex*15)*pg.reward)'),j=src.indexOf('this._deathPowerAfter=',i),got=[],g={kills:100,stageIndex:2,gainCharExp:n=>got.push(n)},die=new Function('pg','let '+src.slice(i,j).replace(/,$/,''));
  die.call(g,{reward:1});g._adRevived=true;g.kills=140;die.call(g,{reward:1});assert.deepEqual(got,[130,40],'second fall pays only new kills'); }
console.log('revive exp ok');
