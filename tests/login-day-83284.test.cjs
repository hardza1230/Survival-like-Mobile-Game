// v8.3.284 (owner): the login calendar pays only on a day later than the last claim
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const i=src.indexOf('const LoginCal={'),j=src.indexOf('\n};',i)+3;let day='2027-01-01',paid=0;
const c=vm.createContext({Save:{data:{},addSugar(n){paid+=n;},save(){}},localDayKey:()=>day,LOGIN_CAL:[{k:'sugar',n:10},{k:'sugar',n:10},{k:'sugar',n:10}],LOGIN_DAYS:3,Math,String});vm.runInContext(src.slice(i,j)+'this.L=LoginCal;',c);
assert(c.L.claim());assert.equal(c.L.claim(),null);day='2027-01-02';assert(c.L.ready());assert(c.L.claim());day='2027-01-01';assert(!c.L.ready());assert.equal(c.L.claim(),null);day='2027-01-02';assert.equal(c.L.claim(),null);assert.equal(paid,20);day='2027-02-01';assert(c.L.claim());
console.log('login day ok');
