// v8.3.193: Google sign-in in the app returns through our web page (Chrome blocked the direct jump back to the app).
const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=f=>fs.readFileSync(__dirname+'/../'+f,'utf8'),src=R('game.js'),html=R('index.html');
const js=html.match(/<script>\s*\/\* v8\.3\.193[\s\S]*?<\/script>/)[0].replace(/<\/?script>/g,'');
const APP='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/159.0.0.0 Mobile Safari/537.36';
const page=(search,ua,flag)=>{const st=flag?{mochi_web_login:'1'}:{},el={},o={stopped:false};const c={URLSearchParams,encodeURIComponent,navigator:{userAgent:ua},location:{search,pathname:'/g/'},history:{replaceState(){o.clean=true;}},setTimeout:f=>f(),sessionStorage:{getItem:k=>st[k]||null,removeItem:k=>{delete st[k];}},document:{documentElement:{},getElementById:()=>el}};c.window=c;c.stop=()=>{o.stopped=true;};vm.createContext(c);vm.runInContext(js,c);return {...o,href:el.href,loc:c.location.href,st};};
{const r=page('?code=ab-1&x=2',APP);assert.strictEqual(r.href,'intent://login-callback?code=ab-1#Intent;scheme=com.oheart.mochimayhem;package=com.oheart.mochimayhem;end');assert.ok(r.stopped&&r.clean&&r.loc===r.href);}
assert.ok(page('?error=access_denied',APP).href.includes('?error=access_denied#'));
assert.ok(!page('',APP).stopped,'normal visit');assert.ok(!page('?code=a','Mozilla/5.0 (Windows NT 10.0)').stopped,'PC web login');
{const r=page('?code=a',APP,true);assert.ok(!r.stopped&&!r.st.mochi_web_login,'login started in this browser stays here');}
assert.ok(!page('?code=a',APP.replace('K)','K; wv)')).stopped,'inside the app');
assert.ok(js.includes(JSON.parse(R('capacitor.config.json')).appId));
const a=src.indexOf('const Cloud = {'),b=src.indexOf('\n};',a)+3;
(async()=>{for(const [url,sess,want] of [['?code=ok',{user:{id:'u'}},'in'],['?error=access_denied',null,'fail']]){const log=[];let fire,opt;const c={console:{warn(){}},Date,URLSearchParams,setTimeout,Tele:{ev:(n,d)=>log.push(d.res)},GOOGLE_WEB_CLIENT_ID:'',LOGIN_RETURN_URL:'https://web/',CLOUD_URL:'u',CLOUD_KEY:'k',window:{supabase:{},Capacitor:{isNativePlatform:()=>true,Plugins:{Browser:{open:async()=>{},close:async()=>{}},App:{addListener:(n,f)=>{fire=f;}}}}}};
  vm.createContext(c);vm.runInContext(src.slice(a,b).replace('const Cloud =','this.Cloud ='),c);const C=c.Cloud;let ex=0;C.sb={auth:{signInWithOAuth:async o=>{opt=o;return {data:{url:'x'}};},exchangeCodeForSession:async()=>{ex++;},getSession:async()=>({data:{session:sess}})}};C._onLogin=()=>log.push('in');C._onLoginFail=()=>log.push('fail');
  await C.signInGoogle();assert.strictEqual(opt.options.redirectTo,'https://web/');await fire({url:'com.oheart.mochimayhem://login-callback'+url});assert.strictEqual(log.at(-1),want);assert.strictEqual(ex,want==='in'?1:0);}
console.log('v8.3.193 login return: page opens the app, web login untouched, failure never says signed in passed');})().catch(e=>{console.error(e);process.exit(1);});
