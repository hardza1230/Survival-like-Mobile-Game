// Side Mission C (code-drawn SVG part · art order 112 group F). From repo root run node scripts/pack-side-c.cjs with sharp 0.35.
// v8.3.152: floors, plate, purify and portal are painted art now (scripts/pack-side112.py) — this script only writes socket/aura/soul/enchant.
const sharp=require('sharp'),fs=require('node:fs');
const out='assets/art/side_c';
fs.mkdirSync(out,{recursive:true});
const mint='#94ffe5',white='#fffbed',gold='#ffcf75',pink='#ff79be',violet='#9d66f4',blue='#60dcff';
const rainbow=['#fa688a','#fba658','#ffe678','#6bebac','#58cfff','#a28eff','#ee8dfb'];
const tau=2*Math.PI,repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const at=(x,y,s,a=0,k=1,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})" opacity="${opacity}">${s}</g>`;
const orbit=(n,r,angle,fn)=>repeat(n,i=>{const a=angle+i*tau/n;return at(Math.cos(a)*r,Math.sin(a)*r,fn(i),a*360/tau+90)});
const path=(d,f,s='none',w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const line=(d,s,w)=>path(d,'none',s,w);
const oval=(x,y,a,b,f,s='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const ring=(r,s,w=2)=>oval(0,0,r,r,'none',s,w);
const box=(x,y,w,h,r,f,s='none',b=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
const defs=[];
function gradient(colors,radial=false){
 const tag=radial?'radialGradient':'linearGradient',id='c'+defs.length;
 defs.push(`<${tag} id="${id}" ${radial?'':'x2=".28" y2="1"'}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c||colors[0]}" stop-opacity="${c?1:0}"/>`).join('')}</${tag}>`);
 return 'url(#'+id+')';
}
const glow=c=>gradient([c,null],true),jade=glow(mint),ice=glow(blue),sun=glow(gold);
const star=(x,y,r,c=white)=>at(x,y,path('M0 -12 Q2 -2 10 0Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12',c),0,r/12);
const gem=c=>path('M0 -16L9 -4 5 10 0 15 -8 6 -9 -5Z',c,'#24193a',2)+path('M0 -14L1 3 -8 -4Z',white)+path('M0 13L8 -4 1 3Z','#40255c88');
const leaf=path('M0 0Q-21 -20 2 -40Q20 -13 0 0Z','#479877','#123d44',3)+line('M0 -5L1 -26','#86cea0',2);
function floor(kind){
 const seed=kind==='seed',cold=kind==='pantry';
 const base=seed?'#152d37':cold?'#162940':'#211836';
 const a=seed?['#285352','#254347']:cold?['#395777','#263e60']:['#483365','#30264a'];
 const tile=gradient(a),edge=seed?'#407165':cold?'#6585a0':'#64467a';
 let s=box(0,0,384,384,0,base);
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const d=at(48+96*i,48+96*j,box(-46,-46,92,92,10,tile,edge,2)+
    line('M-38 28V-30Q-38 -38 -27 -38H26',edge,1.5)+line('M37 -20V30Q37 38 25 38H-20',base,2)+
    (cold?path('M-36 26L16 -36H30L-27 34H-36ZM-9 34L35 -15V-4L1 34Z','#bbffff14'):
    seed?repeat(5,n=>oval((i*33+n*19)%67-33,(n*31+j*57)%69-34,n%3+1,2,edge)):
    at(0,0,box(-15,-15,30,30,3,'none',edge,2)+star(0,0,11,edge),45)));
  s+=d;
 }
 if(seed){
  const root='M-90 110Q-60 62 -77 19T-39 -58Q-13 -65 5 -96M-65 -31Q-10 -21 27 -50M-74 40Q-41 15 -52 -13';
  const grove=line(root,'#112731',17)+line(root,'#574042',12)+line(root,'#905d46',3)+
   at(-68,9,leaf,53)+at(-71,12,leaf,-38)+at(-32,-49,leaf,66)+at(-51,-34,leaf,-35)+
   at(-56,-51,gem(mint),10,1.65)+at(-31,-35,gem('#65c6cb'),34,1.12)+star(-60,-63,8);
  s+=at(105,102,grove,0,.84,.8)+at(279,282,grove,180,.84,.8)+at(192,192,ring(58,edge,4)+orbit(8,43,0,()=>leaf)+at(0,0,gem(pink),0,1.3),0,.86,.42);
 }else if(cold){
  const shelf=box(-76,-36,152,75,8,'#182841','#6a94a8',4)+repeat(5,i=>at(i*28-56,4,
    box(-11,-19,22,38,5,['#b17669','#639b91','#887eaa'][i%3],'#111e36',2)+box(-8,-8,16,12,3,'#f3d4a4')+box(-10,-22,20,7,2,'#9dcdda')))+
    box(-76,22,152,12,4,'#6489a0','#1c3452',3)+path('M-75 -24Q-71 -41 -40 -35H70L75 -25 55 -24 52 -8 45 -24H-8L-16 -14 -20 -24Z','#b1dbef');
  s+=at(96,48,shelf,0,1,.68)+at(288,336,shelf,0,1,.68)+at(192,192,ring(66,'#6192ad',4)+orbit(6,0,0,()=>line('M0 0V-50 M-16 -40L0 -26 16 -40','#89c2dc',6)),0,1,.48);
 }else{
  s+=at(192,192,ring(146,'#ac794a',4)+ring(137,'#8a6a80',2)+orbit(28,143,0,i=>star(0,0,5,rainbow[i%7]))+
    orbit(7,99,0,i=>at(0,0,gem(rainbow[i]),0,1.8))+orbit(7,0,0,i=>path('M0 0L-16 -49 0 -74 16 -49Z',rainbow[i],'#251833',3))+ring(26,gold,4),0,1,.58);
  for(const x of [48,336])for(const y of [48,336])s+=at(x,y,gem(violet)+star(-6,-6,6),45,1.6,.7);
 }
 return s;
}
const plate=oval(80,53,76,41,'#36182c')+oval(80,47,76,41,gradient(['#ffe179','#bc5c37']),'#4c2431',4)+
 oval(80,45,70,35,'#fff6d8')+oval(80,46,56,27,gradient(['#b5816a','#ffddb5','#fff8dd']),'#659188',3)+
 orbitPlate();
function orbitPlate(){return repeat(16,i=>at(80+62*Math.cos(i*tau/16),45+30*Math.sin(i*tau/16),star(0,0,4,i%2?'#ab7953':'#38887e')))}
const ivory='#fff1af';
const heart=path('M0 31C-75 -14 -21 -53 0 -23C21 -53 75 -14 0 31Z',gradient([white,pink,'#c72979']),ivory,4)+star(-14,-15,11);
// group F: sugar crystal (small faceted cube) and syrup drop replace the old 4-point stars / cut gems
const sugar=r=>at(0,0,path('M0 -10L9 -5 9 5 0 10 -9 5 -9 -5Z',white,'#d9c7a8',2)+path('M0 -10L9 -5 0 0 -9 -5Z','#fffdf6')+path('M0 0L9 -5 9 5 0 10Z','#eadcc4'),0,r/10);
const syrup=c=>path('M0 -17Q10 -3 10 5A10 10 0 0 1 -10 5Q-10 -3 0 -17Z',c,'#3b2230',2)+oval(-3,2,3,5,'#ffffffb0');
const effects={
 purify:[12,192,(u,a,v)=>at(0,0,oval(0,0,87,87,jade)+ring(54+30*u,mint,3)+
  orbit(10,42+37*u,a*.3,()=>star(0,0,8,ivory))+orbit(6,33+20*u,-a*.15,()=>at(0,0,leaf,180,.64))+
  at(0,5-18*u,heart,0,.4+.7*v),0,1,Math.sqrt(v))],
 socket:[8,80,(u,a,v)=>at(0,0,ring(29+55*u,gold,7)+orbit(6,32+42*u,a*.15,()=>star(0,0,19)),0,1,Math.sqrt(v))],
 soul:[6,64,(u,a)=>{const c=[pink,'#ffe678',mint][Math.floor(u*3)%3];return at(0,0,oval(0,0,97,97,glow(c))+path('M-43 16Q-47 -18 0 -36Q22 -46 '+(12+Math.sin(a)*24)+' -83Q82 -19 42 35Q0 89 -43 16Z',gradient([c,white,c]),white,4)+oval(0,10,19,17,white)+oval(-6,4,7,6,'#ffffffcc')+star(46,41,13),Math.sin(a)*11)}],
 portal:[12,192,(u,a)=>oval(0,0,79,79,gradient(['#0b0d29','#301958','#6254ba'],true),mint,4)+ring(87,blue,2)+
   orbit(3,0,a,()=>path('M-6 -69Q72 -43 31 21Q47 -29 -6 -69Z','#9d72f9c9'))+orbit(6,83,-a,()=>at(0,0,gem(mint),0,.78))+at(0,0,star(0,0,22+6*Math.sin(a)),a*25)],
 aura:[10,160,(u,a)=>ring(76+4*Math.cos(a),white,4)+ring(67,'#ffffff85',2)+orbit(10,75,a,i=>sugar(i%2?12:8))+orbit(5,56,-a,()=>sugar(6))],
 enchant:[8,128,(u,a,v)=>at(0,0,oval(0,0,94,94,sun)+orbit(7,72,a*.45,i=>syrup(rainbow[i]))+ring(58,white,3)+at(0,0,star(0,0,47),a*30),0,.55+.45*Math.sqrt(v),Math.sqrt(v))]
};
async function pack(key,w,h,body){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" stroke-linecap="round" stroke-linejoin="round"><defs>${defs.join('')}</defs>${body}</svg>`;
 const image=sharp(Buffer.from(svg),{density:144}).resize(w,h);
 let data;
 for(const quality of [80,65]){
  data=await image.clone().webp({quality,alphaQuality:quality===80?85:80,effort:6}).toBuffer();
  if(data.length<60000)break;
 }
 fs.writeFileSync(out+'/sc_'+key+'.webp',data);
 console.log(key,data.length);
 return data.length;
}
(async()=>{
 let total=0;
 for(const [key,[n,px,draw]] of Object.entries(effects)){
  if(key==='purify'||key==='portal')continue;   // painted art (order 112)
  const cols=n%4? n/2:4;
  const art=repeat(n,i=>{const u=(i+.5)/n;return at((i%cols+.5)*px,(Math.floor(i/cols)+.5)*px,draw(u,i*tau/n,Math.sin(Math.PI*u)),0,px/208)});
  total+=await pack(key,cols*px,n/cols*px,art);
 }
 console.log('Pack C',total);
 if(total>1500000)throw Error('Pack C budget exceeded');
})();
