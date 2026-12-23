// v8.3.183: Codex sub-lines sit under the Codex tabs; long titles never run over the date, the chip or the card edge.
const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('game.js','utf8');
const body=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>=0,n);const j=src.slice(i+3).search(/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/);return src.slice(i,i+3+j);};
const num=(s,re)=>{const m=re.exec(s);assert(m,String(re));return +m[1];};
const tabs=body('drawCodexTabs'),tabEnd=num(tabs,/y=(\d+)\+\(this\._hdrShift/)+24;
const best=body('buildBestiary'),story=body('buildStoryBook');
assert(num(best,/T\(w\/2,(\d+)\+hs,'Found '/)-7>=tabEnd,'Found line below the tabs');
assert(num(best,/tierT=T\(w\/2,(\d+)\+hs/)-7>=tabEnd,'tier line below the tabs');
assert(num(best,/y0=\(portrait\?(\d+):/)>=num(best,/tierT=T\(w\/2,(\d+)\+hs/)+7,'cards below the text');
assert(/tierT\.width>w-24/.test(best),'tier line fits the screen');
assert(num(body('buildSkillArchive'),/tabY=(\d+)\+\(this\._hdrShift/)>=tabEnd,'Recipe Book tabs below the Codex tabs');
assert(num(story,/w\/2,(\d+)\+hs,'📖 Story so far/)-8>=tabEnd&&num(story,/top=(\d+)\+hs/)>=num(story,/w\/2,(\d+)\+hs,'📖 Story so far/)+8,'Story header between tabs and cards');
assert(story.includes('setWordWrapWidth(tw)'),'long story titles wrap');
assert(/hr=cw-34-dd\.width;if\(head\.width>hr\)head\.setScale/.test(body('buildNews')),'news title stops before the date');
assert(body('_screenBg').includes('(w-12-sugar.width-(sKey?44:22)-8)'),'page title stops before the Sugar chip');
console.log('v8.3.183 menu overlap: Codex tabs, Bestiary, Recipe Book, Story, News and page titles passed');
