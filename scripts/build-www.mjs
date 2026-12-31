// ประกอบโฟลเดอร์ www/ ที่ Capacitor ใช้ (webDir) จากไฟล์เกมที่ root
// คัดลอก index.html + game.js + phaser.min.js เข้า www/ (ไม่ commit www/ — สร้างตอน build)
import { mkdirSync, copyFileSync, existsSync, readFileSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize } from 'node:path';
import { inflateSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const www = join(root, 'www');
mkdirSync(www, { recursive: true });

// The native app reads only version here. The web download page also needs the full history.
const android = process.argv.includes('--android');
const ver = Date.now();

// phaser: คัดลอกตรง ๆ
copyFileSync(join(root, 'phaser.min.js'), join(www, 'phaser.min.js'));
copyFileSync(join(root, 'sw.js'), join(www, 'sw.js'));   // v6.46 service worker แคชไฟล์ในเครื่อง
console.log('copied phaser.min.js');

// game.js: ใส่ hash แยกรายไฟล์ เพื่อให้ภาพที่ไม่ได้แก้ยังใช้ browser cache ข้าม build ได้
let gjs = readFileSync(join(root, 'game.js'), 'utf8');
// The web build can otherwise deploy successfully even when game.js fails to parse.
execFileSync(process.execPath, ['--check', join(root, 'game.js')]);

// version.json: ดึง GAME_VERSION + CHANGELOG จาก game.js (แหล่งเดียว กันข้อมูลไม่ตรงกับหน้า download)
try {
  const verM = gjs.match(/GAME_VERSION\s*=\s*'([^']+)'/);
  const clM  = gjs.match(/const\s+CHANGELOG\s*=\s*(\[[\s\S]*?\]);/);
  const version = verM ? verM[1] : '0.0.0';
  const changelog = clM ? (new Function('return ' + clM[1]))() : [];
  writeFileSync(join(www, 'version.json'), android ? JSON.stringify({ version }) : JSON.stringify({ version, changelog }, null, 1));
  console.log('version.json built: v' + version + ' (' + changelog.length + ' entries)');
} catch (e) { console.warn('version.json skipped:', e.message); }

// download.html: หน้าแลนดิ้งดาวน์โหลด (โหลด version.json ไปแสดง)
if (android) rmSync(join(www,'download.html'), {force:true});
else if (existsSync(join(root, 'download.html'))) {
  copyFileSync(join(root, 'download.html'), join(www, 'download.html'));
  console.log('copied download.html');
}

// v8.3.21 เจ้าของ: สรุปภารกิจเป็นหน้าเว็บแยก → /missions-review.html (ชื่อ *-review = ไม่ใส่ในแอป · android.yml ลบออก)
// v8.3.30 เจ้าของ: หน้าสรุปตัวละคร / ไอเทม / ร่าง Mochi Garden (*-review = ไม่ใส่ในแอป)
for (const [from, to] of [['docs/HEROES_OVERVIEW.html', 'heroes-review.html'], ['docs/STORY_NOVEL.html', 'story-novel-review.html'], ['docs/ITEMS_OVERVIEW.html', 'items-review.html'], ['docs/GARDEN_IDEAS.html', 'garden-review.html'], ['docs/PLANS_GEAR_GARDEN.html', 'plans-review.html'], ['docs/GEAR_GUIDE.html', 'gear-review.html'], ['docs/HEROES_AUDIT.html', 'audit-review.html'], ['docs/STORY_AUDIT.html', 'story-review.html'], ['docs/IDEAS_FROM_GAMES.html', 'ideas-review.html']]) {
  if (existsSync(join(root, from))) { copyFileSync(join(root, from), join(www, to)); console.log('copied ' + to); }
}
if (existsSync(join(root, 'docs/MISSIONS_OVERVIEW.html'))) {
  copyFileSync(join(root, 'docs/MISSIONS_OVERVIEW.html'), join(www, 'missions-review.html'));
  console.log('copied missions-review.html');
}

// privacy.html: นโยบายความเป็นส่วนตัว (บังคับสำหรับ Play Store) — เสิร์ฟที่ /privacy.html
if (existsSync(join(root, 'privacy.html'))) {
  copyFileSync(join(root, 'privacy.html'), join(www, 'privacy.html'));
  console.log('copied privacy.html');
}

// PWA/installed web app: เปิดแบบ fullscreen และล็อก portrait ตาม manifest
if (existsSync(join(root, 'manifest.webmanifest'))) {
  copyFileSync(join(root, 'manifest.webmanifest'), join(www, 'manifest.webmanifest'));
  console.log('copied manifest.webmanifest');
}

// คัดลอกเฉพาะ runtime assets ที่ game.js อ้างจริง ไม่ขน raw/source/ไฟล์ซ้ำทั้ง 86MB เข้า APK และ Pages
const builtAssets = join(www, 'assets');
if (existsSync(builtAssets)) rmSync(builtAssets, { recursive:true, force:true });
const sourceHtml = readFileSync(join(root, 'index.html'), 'utf8');
const assetRefs = [...(gjs + '\n' + sourceHtml).matchAll(/[\"'](assets\/[A-Za-z0-9_./ -]+)[\"']/g)].map(m=>m[1]);
// Include images referenced by the loading-scene CSS in APK and Pages builds.
const loaderCssPath = 'assets/art/entry/kitchen_loader.css';
const loaderCss = readFileSync(join(root, loaderCssPath), 'utf8');
const cssRefs = [...loaderCss.matchAll(/url\(['"]?([^)'"?#]+)['"]?\)/g)]
  .map(m=>normalize(join(dirname(loaderCssPath),m[1])));
// v8.2.35 เจ้าของ: ไม่ใส่ไฟล์ที่โค้ดปิดใช้ไว้ลงในแอป · ภาพ Lobby ฮีโร่ขยับ (ใบ 34) ปิดตั้งแต่ v7.9.61 (LH_USE_SHEETS=false) · ~14 MB
const NOT_SHIPPED=[...(/const LH_USE_SHEETS\s*=\s*false/.test(gjs)?[/^assets\/art\/lobby_hero\//]:[])];
const uniqueAssets = [...new Set([...assetRefs,...cssRefs,loaderCssPath])].filter(rel=>!NOT_SHIPPED.some(re=>re.test(rel))).sort();
const assetHashes=Object.fromEntries(uniqueAssets.map(rel=>[rel,createHash('sha256').update(readFileSync(join(root,rel))).digest('hex').slice(0,12)]));
const assetSizes=Object.fromEntries(uniqueAssets.map(rel=>[rel,statSync(join(root,rel)).size]));
// Store each path once. Keep the two runtime maps for LoadMeter, verUrl and SW cache pruning.
const rows = uniqueAssets.map(file => [file,assetHashes[file],assetSizes[file]]);
const init = `let ASSET_FILE_VERSIONS = {}, ASSET_FILE_SIZES = {};
{
  for (const [file,hash,size] of ${JSON.stringify(rows)}) {
    ASSET_FILE_VERSIONS[file] = hash;
    ASSET_FILE_SIZES[file] = size;
  }
}`;
const versionsMarker = 'let ASSET_FILE_VERSIONS = null;';
const sizesMarker = 'let ASSET_FILE_SIZES = null;';
if (!gjs.includes(versionsMarker) || !gjs.includes(sizesMarker)) throw Error('Missing runtime asset map declarations');
gjs = gjs.replace(versionsMarker, () => init).replace(sizesMarker, '');
// v7.9.14 เจ้าของ: บีบ game.js (esbuild minify, ชื่อ global คงเดิม) ให้โหลด/parse เร็วขึ้น · หาไม่เจอ = ส่งตัวเต็มตามเดิม
{
  const ver = (gjs.match(/const GAME_VERSION = '([^']+)'/) || [])[1];
  const opts = ['--minify', '--charset=utf8', '--log-level=error'];
  let out = null;
  try { const esb = await import('esbuild'); out = (await esb.transform(gjs, { minify:true, charset:'utf8' })).code; }
  catch (e) { try { out = execFileSync('npx', ['--yes', 'esbuild@0.24.2', ...opts], { input: gjs, maxBuffer: 64 << 20 }).toString(); } catch (e2) { console.warn('minify skipped: ' + (e2.message || e2).toString().split('\n')[0]); } }
  if (out && ver) {
    // คำสั่งตรวจหลัง deploy (pages.yml) หา "const GAME_VERSION = 'x'" ตรงตัว → คืนรูปเดิมหลังบีบ
    const re = new RegExp('GAME_VERSION\\s*=\\s*["\']' + ver.replace(/\./g, '\\.') + '["\']');
    const m = re.exec(out);
    if (m) { const lead = out.slice(Math.max(0, m.index - 6), m.index), tag = "const GAME_VERSION = '" + ver + "'";
      // esbuild รวม const ติดกัน (const TAU=…,GAME_VERSION="x") → แยกเป็น const ของตัวเอง
      out = lead.endsWith('const ') ? out.slice(0, m.index - 6) + tag + out.slice(m.index + m[0].length) : lead.endsWith(',') ? out.slice(0, m.index - 1) + ';' + tag + out.slice(m.index + m[0].length) : out; }
    if (out.includes("const GAME_VERSION = '" + ver + "'")) { console.log('game.js minified ' + (gjs.length / 1024 | 0) + ' KB → ' + (out.length / 1024 | 0) + ' KB'); gjs = out; }
    else console.warn('minify skipped: GAME_VERSION marker not kept');
  }
}
gjs = gjs.trimEnd() + '\n//# mochi-build=' + ver + '\n';   // sw.js keeps game.js per build and checks this mark
writeFileSync(join(www,'game.js'),gjs);
execFileSync(process.execPath, ['--check', join(www, 'game.js')]);
console.log('game.js built with stable per-asset hashes ('+uniqueAssets.length+' assets)');

// กัน regression แบบ e_ant_scout เดิม: แถบดำทึบยาวติดมากับ PNG แม้เกมยังไม่ได้โจมตี
function assertNoOpaqueBlackBar(rel) {
  if (!/assets\/generated\/e_ant_[^/]+\.png$/.test(rel)) return;
  const png=readFileSync(join(root,rel));let pos=8,w=0,h=0,depth=0,type=0;const chunks=[];
  while(pos<png.length){const len=png.readUInt32BE(pos),tag=png.toString('ascii',pos+4,pos+8),data=png.subarray(pos+8,pos+8+len);pos+=12+len;
    if(tag==='IHDR'){w=data.readUInt32BE(0);h=data.readUInt32BE(4);depth=data[8];type=data[9];}
    else if(tag==='IDAT')chunks.push(data);else if(tag==='IEND')break;}
  if(depth!==8||type!==6)return; // ตัวตรวจนี้ตั้งใจสำหรับ RGBA 8-bit; format อื่นยังให้ build ทำงานตามปกติ
  const raw=inflateSync(Buffer.concat(chunks)),stride=w*4,prev=Buffer.alloc(stride),row=Buffer.alloc(stride);let off=0,maxRun=0;
  const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
  for(let y=0;y<h;y++){const filter=raw[off++];for(let x=0;x<stride;x++){const v=raw[off++],a=x>=4?row[x-4]:0,b=prev[x],c=x>=4?prev[x-4]:0;
      row[x]=(v+(filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):filter===4?paeth(a,b,c):0))&255;}
    let run=0;for(let x=0;x<w;x++){const i=x*4,black=row[i]<12&&row[i+1]<12&&row[i+2]<12&&row[i+3]>240;run=black?run+1:0;maxRun=Math.max(maxRun,run);}row.copy(prev);}
  if(maxRun>=Math.max(28,Math.floor(w*0.35)))throw new Error('Opaque black bar detected in '+rel+' (run '+maxRun+'px)');
}
uniqueAssets.forEach(assertNoOpaqueBlackBar);
console.log('validated ant sprite alpha: no opaque black bars');
let copiedBytes = 0;
for (const rel of uniqueAssets) {
  const src = join(root, rel), dst = join(www, rel);
  if (!existsSync(src)) throw new Error('Missing runtime asset: ' + rel);
  mkdirSync(dirname(dst), { recursive:true });
  copyFileSync(src, dst);
  copiedBytes += statSync(src).size;
}
if (!existsSync(join(www, loaderCssPath))) throw new Error('Loading scene CSS was not packaged: ' + loaderCssPath);
console.log('copied ' + uniqueAssets.length + ' runtime assets (' + (copiedBytes/1024/1024).toFixed(1) + ' MB)');

// index.html: ใส่ ?v=<build time> ให้ game.js เพื่อ bust cache (แก้แล้วโหลดใหม่เสมอ)
let html = sourceHtml;
html = html.replace(/assets\/art\/entry\/kitchen_loader\.css(?:\?v=[\w.-]+)?/g, 'assets/art/entry/kitchen_loader.css?v='+ver);
html = html.replace(/(assets\/art\/entry\/[A-Za-z0-9_-]+\.webp)/g, asset => asset+'?v='+(assetHashes[asset]||ver));
html = html.replace(/game\.js(\?v=\d+)?/g, 'game.js?v=' + ver);
html = html.replaceAll('__APP_VERSION__', (gjs.match(/GAME_VERSION\s*=\s*'([^']+)'/) || [])[1] || '');
writeFileSync(join(www, 'index.html'), html);
console.log('index.html built with cache-bust v=' + ver);
console.log('www/ ready');
