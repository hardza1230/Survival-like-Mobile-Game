// v8.3.208: the release AAB must be signed with the release key even though set-android-version.mjs adds a debug signingConfigs block first (AAB build broken since v8.3.18)
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),base='apply plugin: \'com.android.application\'\n\nandroid {\n    namespace = "x"\n    defaultConfig {\n        versionCode 1\n        versionName "1.0"\n    }\n    buildTypes {\n        release {\n            minifyEnabled false\n        }\n    }\n}\n';
for(const both of [true,false]){ const d=fs.mkdtempSync(path.join(os.tmpdir(),'sign-')),f=path.join(d,'android/app/build.gradle'); fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f,base);
  for(const x of ['game.js','package.json'])fs.copyFileSync(path.join(root,x),path.join(d,x)); fs.cpSync(path.join(root,'android-signing'),path.join(d,'android-signing'),{recursive:true});
  const run=s=>execFileSync(process.execPath,[path.join(root,'scripts',s)],{cwd:d,stdio:'pipe'});
  if(both)run('set-android-version.mjs'); run('inject-signing.mjs'); run('inject-signing.mjs'); const g=fs.readFileSync(f,'utf8');
  assert.equal(g.match(/signingConfigs\s*\{/g).length,1,'one block'); const blk=g.slice(g.indexOf('signingConfigs {'),g.indexOf('buildTypes')); assert.equal(blk.match(/\brelease\s*\{/g).length,1,'release key defined once'); if(both)assert(/debug\s*\{/.test(blk),'debug key kept');
  const rel=/buildTypes\s*\{[\s\S]*?release\s*\{([\s\S]*?)\}/.exec(g)[1]; assert.equal((rel.match(/signingConfig /g)||[]).length,1); assert(rel.includes('signingConfig signingConfigs.release'),'release build uses the release key');
  assert.equal((g.match(/\{/g)||[]).length,(g.match(/\}/g)||[]).length); fs.rmSync(d,{recursive:true,force:true}); }
console.log('release-signing-83208 ok');
