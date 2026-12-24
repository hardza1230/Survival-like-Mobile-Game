// v8.3.206 orders 122 + 123: Everyday outfit for the other five heroes + Support pictures
const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto'),path=require('path'),R=path.join(__dirname,'..'),src=fs.readFileSync(path.join(R,'game.js'),'utf8');
const H=['mint','cocoa','taro','yuzu','sesame'],grab=(a,b)=>{ const i=src.indexOf(a),j=src.indexOf(b,i); assert.ok(i>0&&j>i,a); return src.slice(i,j); };
for(const [d,n] of [['plain122',64],['support123',18]]){ const man=JSON.parse(fs.readFileSync(path.join(R,'assets/incoming',d,'MANIFEST.json'),'utf8')); assert.strictEqual(man.length,n);
  for(const m of man){ const b=fs.readFileSync([path.join(R,'assets/incoming',d,m.file),path.join(R,m.file)].find(p=>fs.existsSync(p))); assert.strictEqual(b.length,m.bytes); assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),m.sha256,m.key);
    const u=(d==='plain122'?'assets/art/skins122/'+H.find(h=>m.key.includes('_'+h))+'/':'assets/art/support123/')+m.key+'.webp'; assert.ok(src.includes("'"+u+"'"),u); assert.strictEqual(fs.readFileSync(path.join(R,u)).toString('latin1',0,4),'RIFF',u);
    if(d==='plain122'&&!m.key.startsWith('skin_icon')){ const k=u.replace('/'+m.key,'/mask/'+m.key); assert.ok(src.includes(m.key+":'"+k+"'")&&fs.existsSync(path.join(R,k)),k); }
    if(m.key.startsWith('char_'))assert.ok(new RegExp('\\b'+m.key.replace('__plain','')+'\\s*:\\s*\\{').test(src),'base sheet '+m.key); } }
const imgs={};for(const h of ['momo',...H])imgs['card_'+h+'__plain']=1;
const g={Save:{data:{},save(){}},ASSET_IMAGES:imgs,Math,Array,Object,String};vm.createContext(g);vm.runInContext(grab('const COSMETICS=','/* v8.3.202 เจ้าของ: ปีก/สัตว์เลี้ยง').replace(/^const /gm,'var '),g);
const C=g.Cos;for(const h of ['momo',...H]){ assert.strictEqual(C.skin(h)?.tag,'plain',h+' default'); assert.strictEqual(C.skinsFor(h).length,3); assert.ok(C.setSkin(h,h+'_battle')); assert.strictEqual(C.skin(h),null,h+' battle = base art'); C.setSkin(h,null); }
const m=n=>{ const i=src.indexOf('\n  '+n+'('),j=src.indexOf('\n  ',src.indexOf('}\n',i)); return src.slice(i,j).replace(/\n  supportAct[\s\S]*/,''); };
const X=vm.runInNewContext('(class{'+m('supArt')+'})',{Cos:C,Save:g.Save}),x=new X(),have=new Set();x.realTex=k=>have.has(k);
assert.strictEqual(x.supArt('sup104_act_','mint'),'sup104_act_mint','no art = old picture');for(const p of ['sup100_badge_','sup104_cutin_','sup104_act_'])have.add(p+'mint__plain');assert.strictEqual(x.supArt('sup104_act_','mint'),'sup104_act_mint','swaps only as a full set');
have.add('char_mint__plain');have.add('char_mint_run__plain');have.add('char_mint_attack__plain');assert.strictEqual(x.supArt('sup104_act_','mint'),'sup104_act_mint__plain');assert.strictEqual(x.supArt('char_','mint','_run'),'char_mint_run__plain');C.setSkin('mint','mint_battle');assert.strictEqual(x.supArt('sup104_act_','mint'),'sup104_act_mint','battle outfit = old picture');
assert.ok(src.includes("(this._skinTag==='plain'?BP_FOOT[key]:0)"),'feet line shared with the base sheets');console.log('plain-outfit-83206: OK');
