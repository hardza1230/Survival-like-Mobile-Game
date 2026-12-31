// v8.3.284 (owner): the login calendar pays only on a day later than the last claim
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const i=src.indexOf('const LoginCal={'),j=src.indexOf('\n};',i)+3;let day='2027-01-01',paid=0;
const c=vm.createContext({Save:{data:{},addSugar(n){paid+=n;},save(){}},localDayKey:(o=0)=>new Date(Date.parse(day+'T12:00:00Z')+o*864e5).toISOString().slice(0,10),LOGIN_CAL:[{k:'sugar',n:10},{k:'sugar',n:10},{k:'sugar',n:10}],LOGIN_DAYS:3,Math,String});vm.runInContext(src.slice(i,j)+'this.L=LoginCal;',c);
assert(c.L.claim());assert.equal(c.L.claim(),null);day='2027-01-02';assert(c.L.ready());assert(c.L.claim());day='2027-01-01';assert(!c.L.ready());assert.equal(c.L.claim(),null);day='2027-01-02';assert.equal(c.L.claim(),null);assert.equal(paid,20);day='2027-02-01';assert(c.L.claim());
// a clock that was once set far ahead: today stays closed, tomorrow pays again, and switching back and forth pays nothing extra
{c.Save.data.loginCal={i:0,last:'2027-01-10'};paid=0;day='2029-05-01';assert(c.L.claim());day='2027-01-10';assert(!c.L.ready());assert.equal(c.Save.data.loginCal.last,'2027-01-10');
day='2027-01-15';assert(c.L.claim());day='2027-01-10';for(let i=0;i<5;i++){assert.equal(c.L.claim(),null);day='2027-01-15';assert.equal(c.L.claim(),null);day='2027-01-10';}
c.Save.data.loginCal={i:0,last:'2029-05-01'};day='2027-01-10';assert(!c.L.ready());day='2027-01-11';assert(c.L.claim());assert.equal(c.L.claim(),null);
c.Save.data.loginCal={i:0,last:'2027-01-12'};day='2027-01-11';assert(!c.L.ready());assert.equal(c.Save.data.loginCal.last,'2027-01-12','one day ahead (travel) is left alone');}
console.log('login day ok');
