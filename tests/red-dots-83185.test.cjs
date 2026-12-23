// v8.3.185: red dots only for things to claim or upgrade now · Updates page shows the last 20 versions.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
const method=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>=0,n);const t=src.slice(i+3),j=t.search(/\n  (?:\/\/|\/\*|[A-Za-z_]\w*\()/);return src.slice(i,i+3+j);};
const ctx={GAME_VERSION:'8.3.185',verNewer:(a,b)=>a>b,localDayKey:()=>'d',Save:{data:{gearItems:[{isNew:true}],seenVersion:'old'}}};vm.createContext(ctx);
const s=vm.runInContext('new (class{'+method('hasTargetBadge')+method('hasNewsBadge')+'\n})()',ctx);
s._gearBetter=()=>false;assert.equal(s.hasTargetBadge('gear'),false,'a new but weaker item gives no dot');
s._gearBetter=()=>true;assert.equal(s.hasTargetBadge('gear'),true,'a better item gives a dot');
assert.equal(s.hasTargetBadge('news'),false,'unread notes give no dot');
s._isStoreApp=true;s._storeLatest='8.3.186';assert.equal(s.hasTargetBadge('news'),true,'a newer app to download gives a dot');
assert(!method('lobbyStreakChip').includes('drawBadgeDot'),'streak is not a claim');
assert(/const NEWS_MAX=20;/.test(src)&&method('buildNews').includes('CHANGELOG.slice(0,NEWS_MAX)')&&!method('buildNews').includes('CHANGELOG.length'),'last 20 versions');
assert(method('paintedNavButton').includes('if(text.width>w-14)text.setScale'),'button labels stay inside');
console.log('v8.3.185 red dots, 20 updates and button labels passed');
