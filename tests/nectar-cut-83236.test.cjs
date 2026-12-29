// v8.3.236 owner: Defend Nectar is out of the game (MISSION_CUT) · nothing deals, roams, offers or asks for it
const assert=require('assert'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const s=fs.readFileSync(path.join(R,'game.js'),'utf8'),has=(re,m)=>{ const q=s.match(re); assert(q,'found '+m); assert(!q[0].includes('defendNectar'),m+' has no Defend Nectar'); };
assert(/MISSION_CUT=\[[^\]]*'defendNectar'/.test(s),'cut list');
has(/const DELVE_MISSIONS=\[[^\]]*\]/,'Delve missions'); has(/const MISSION_HOME=\{[^}]*\}/,'home table'); has(/const C2_SIDE_MISSIONS=\[[\s\S]*?\n\];/,'side missions'); has(/const RP_FX=\{.*/,'relic effects'); has(/STACK_POOL=\[[^\]]*\]/,'stacked missions');
for(const m of s.matchAll(/objectives:\[([^\]]*)\]/g))assert(!m[1].includes('defendNectar'),'stage pool');
// the Nectar Vial must stay earnable: every charm comes from a mission that is still in the game
const cut=s.match(/MISSION_CUT=(\[[^\]]*\])/)[1],ch=[...s.match(/const CHARMS=\[[\s\S]*?\n\];/)[0].matchAll(/k:'(\w+)',m:'(\w+)'/g)];
assert.equal(ch.length,8); for(const [,k,m] of ch)assert(!cut.includes("'"+m+"'"),k+' charm source is alive');
assert.equal(ch.find(q=>q[1]==='nectar')[2],'purge'); assert(!s.includes("lead:'seasonCycle'")&&!/objectives:\[[^\]]*seasonCycle/.test(s));   /* v8.3.269 Harvest = random event */
console.log('nectar-cut-83236: ok');
