// v8.3.284: Ruby never covers the mission card or the banner line
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const G=new Function('return class{'+m('rubyRoom')+'}')(),tw=[];
const card={active:true,y:156,setAlpha(){return card;},setScale(){return card;},setRotation(){}},g=Object.assign(new G(),{_msnCard:card,bannerS:{visible:true,y:151},tweens:{killTweensOf(){},add:t=>tw.push(t)}});
g.rubyRoom(220);assert.equal(tw[0].y,248);assert.equal(g.bannerS.y,260);card.y=400;g.bannerS.y=500;g.rubyRoom(220);assert.equal(tw.length,1);assert.equal(g.bannerS.y,500);
assert(m('rubyNext').includes('this.rubyRoom?.(by+bh)'));assert(m('showBanner').includes('this._ruby?this._ruby.bottom+40:0'));
console.log('ruby-room-83284 ok');
