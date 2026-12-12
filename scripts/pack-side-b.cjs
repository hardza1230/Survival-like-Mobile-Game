// Art Pack B · original jointed sprite rigs. Run from the repository root with sharp 0.35.
const sharp=require('sharp'),fs=require('node:fs');
const dir='assets/art/side_b';
fs.mkdirSync(dir,{recursive:true});
const ink='#261831',cream='#fff6ce',light='#fffdf4',shadow='#241336',rose='#ff6984';
const defs=[];
function paint(...colors){
 const id='p'+defs.length;
 defs.push(`<linearGradient id="${id}" x1=".25" y1="0" x2=".53" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`);
 return 'url(#'+id+')';
}
const gold=paint('#ffffbc','#ffcb49','#ea7630','#983e31'),fur=paint('#fffcf2','#ffd79c','#dc7657'),
 midnight=paint('#625286','#302149','#170f28'),green=paint('#ebff80','#59cf66','#076664'),ice=paint('#ffffff','#7af9ff','#488aca','#443180'),
 pink=paint('#fff3bd','#ff7095','#ae1348'),aqua='#96fffb',sun='#ffd563';
const pal=[
 ['#ff6b52','#cc1838','#631339'],['#ffcd5e','#ff7626','#90243a'],['#fffc88','#ffbc29','#b14e26'],
 ['#c4ff74','#35be65','#006367'],['#8efaff','#2898ea','#303298'],['#e9abff','#993dec','#49288c'],['#ffabd8','#eb4198','#8a2368']
];
const shades=pal.map(cs=>paint(...cs));
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const at=(x,y,s,a=0,k=1)=>g(`translate(${x} ${y}) rotate(${a}) scale(${k})`,s);
const p=(d,f,s=ink,w=6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const line=(d,s=ink,w=5)=>p(d,'none',s,w);
const oval=(x,y,a,b,f,s=ink,w=5)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const dot=(x,y,r,f,s='none',w=4)=>oval(x,y,r,r,f,s,w);
const box=(x,y,w,h,r,f,s=ink,b=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
const mirror=s=>s+g('scale(-1 1)',s);
const star=(x,y,r,c=light)=>at(x,y,p('M0 -13Q2 -2 11 0Q2 2 0 13Q-2 2 -11 0Q-2 -2 0 -13',c,'none'),0,r/12);
const gem=(x,y,r,c)=>at(x,y,p('M0 -18L15 0 0 18 -15 0Z',c,ink,4)+p('M0 -14L-10 0 0 4Z',light,'none'),0,r/16);
const leaf=(x,y,angle,k=1,c=green)=>at(x,y,p('M0 0Q-33 -28 2 -65Q37 -25 0 0Z',c)+line('M0 -5L2 -42','#20776a',3)+line('M-9 -30L-6 -40',cream,4),angle,k);
const heart=(x,y,k=1)=>at(x,y,p('M0 24C-65 -12 -19 -42 0 -18C20 -42 65 -12 0 24Z',pink,ink,5)+oval(-13,-13,8,5,light,'none'),0,k);
const flake=Array.from({length:6},(_,i)=>at(0,0,line('M0 0V-25M-7 -18L0 -12 7 -18',aqua,5),60*i)).join('');
function eyes(d,c,ouch=false){
 return mirror(at(d,0,ouch?line('M-8 -9L10 0 -8 7',c,6):
   oval(0,0,10,16,c,ink,3)+dot(-2,-6,4,light)+line('M-13 -8L12 -22',ink,7),20));
}
function boots(t,c){
 return [-1,1].map(z=>at(z*(35+6*t),251-14*Math.max(0,z*t),
  oval(0,0,30,22,c)+line('M-19 7Q0 17 19 7',gold,6),z*12*t)).join('');
}
const tools=[
 p('M-7 18L-13 -75 -4 -107 9 -79 8 18Z',ice)+line('M-2 -78L0 -20',light,4)+box(-21,-27,43,10,4,gold),
 dot(0,-40,28,midnight,ink,6)+line('M0 -69Q-2 -91 15 -83',gold,7)+star(17,-86,18,sun)+dot(-10,-51,6,cream)+star(6,-33,10,rose),
 line('M0 -86Q59 -24 0 30',ink,17)+line('M0 -86Q59 -24 0 30',gold,9)+line('M0 -86V30',cream,3)+gem(30,-29,13,pink),
 p('M-11 -68V-49Q-59 5 0 9Q59 5 11 -49V-68Z',green)+box(-16,-77,32,14,5,gold)+dot(-7,-30,7,cream)+dot(7,-47,4,light),
 line('M0 14V-85',ink,15)+line('M0 14V-85',ice,8)+at(0,-77,dot(0,0,29,shades[4],ink,6)+flake),
 line('M0 14V-74',ink,15)+line('M0 14V-74',gold,7)+at(0,-71,gem(0,0,30,shades[5])+star(0,0,15)),
 p('M-6 2L-14 -43 1 -75 14 -43 6 2Z',midnight)+gem(0,-39,11,pink)+line('M-13 -12H13',gold,6)
];
function crest(i,c,t){
 switch(i){
 case 0:return mirror(p('M0 8Q-50 0 -69 -46Q-26 -25 -7 -23Z',gold))+gem(0,-9,17,c);
 case 1:return box(-56,-12,112,33,15,midnight)+mirror(dot(26,2,22,gold,ink,5)+dot(26,2,15,ice,ink,3)+star(20,-3,7));
 case 2:return leaf(-38,4,-49+t*6,1.06,gold)+leaf(-31,5,-16,.72,cream)+dot(-29,2,12,pink,ink);
 case 3:return leaf(0,5,-48+t*5,.89)+leaf(1,5,33+t*5,.84)+heart(0,5,.55);
 case 4:return mirror(p('M-13 13L-50 -25 -39 17Z',ice))+gem(0,-6,25,ice);
 case 5:return p('M-68 6Q-34 -9 -16 -49L40 -53 21 -34 56 6Z',c)+oval(0,7,85,15,midnight)+gem(0,-4,17,gold);
 default:return mirror(p('M-65 26L-73 -30 -14 7Z',midnight)+p('M-59 8L-65 -15 -36 4Z',c,'none'))+star(0,6,18,sun);
 }
}
function hunter(i,m){
 const {step,bob,wind,hit,wave}=m,c=shades[i],bright=pal[i][0];
 const head=oval(0,0,79,68,c,ink,8)+line('M-57 -31Q-36 -55 -10 -54',bright,9)+
  oval(3,12,66,47,i===6?midnight:fur,ink,6)+mirror(oval(48,26,10,6,rose,'none'))+
  at(6,14,eyes(27,i===6?cream:midnight))+at(4,32,hit>.55?oval(0,0,9,10,ink):line('M-6 0Q0 -5 6 0',ink,4))+
  at(0,-51,crest(i,c,wave),-4+wave*4);
 const arm=at(86+hit*16-wind*14,196+wind*12-hit*37+step*8,
   tools[i]+oval(0,0,22,19,c)+line('M-12 -5Q-6 -14 5 -12',bright,4),-7-wind*27+hit*24+step*6);
 const torso=at(0,0,p('M-49 166L-68 237Q0 265 66 236L45 160Z',midnight)+
   p('M-49 167L-32 239 0 222 34 239 51 168Z',c)+line('M0 201V226',gold,6)+
   at(-67,200-step*16,oval(0,0,24,21,c)+dot(-8,-7,6,bright))+
   at(0,125+wave*3,head,-5*wind+5*hit)+
   p('M-63 169Q0 201 67 165L58 190Q2 219 -55 192Z',c)+gem(1,191,16,gold)+arm,0);
 return at(160,10,boots(step,midnight)+at(hit*7-wind*8,bob+wind*9-hit*6,
  at(-48,174,p('M0 0Q-39 -37 -85 -8L-68 3 -84 23Q-40 9 0 27Z',c)+line('M-62 5L-21 9',bright,4),wave*15)+torso,wind*-4+hit*2),0,.96);
}
function warden(m){
 const {wind,hit,wave,ouch,rage}=m;
 const bark=paintWood;
 const branch=mirror(at(66,190,p('M-12 13Q10 -27 39 -22Q54 -17 57 -40Q83 -12 52 7L34 24Z',bark)+
  leaf(47,-15,34,.59)+leaf(55,-14,-22,.64)+heart(57,-31,.49),-20*hit+16*wind+wave*6));
 const halo=mirror(leaf(32,111,53+wave*6,1.3)+leaf(8,125,22+wave*4,1.63)+leaf(48,135,95+wave*9,1.05));
 const roots=mirror(p('M5 190Q58 149 74 224Q72 251 117 260Q102 279 55 267L19 282 1 247Z',bark)+line('M45 213Q45 252 85 259','#f79c52',6));
 const face=p('M-78 123L-46 88 0 114 42 87 81 120 68 190Q0 243 -71 195Z',bark)+
   p('M-64 128Q0 165 64 128L49 171 0 203 -50 171Z',midnight)+at(0,157,eyes(32,rage?rose:sun,ouch))+
   mirror(leaf(62,183,131+hit*20,.78)+leaf(34,200,155,.82))+
   at(0,209,heart(0,0,1.15+wave*.08+hit*.21))+at(0,97,heart(0,0,.9))+star(-17,83,10);
 return at(160,1,roots+at(0,m.bob+wind*12-hit*9,halo+branch+face));
}
const paintWood=paint('#ffcc76','#b05936','#653052');
function freezer(m){
 const {wind,hit,wave,ouch,rage}=m;
 const arms=mirror(at(93,194+wind*23-hit*36+wave*6,
  box(-26,-23,63,63,17,ice)+box(-18,-17,43,40,9,shades[4],cream,3)+at(4,2,flake,15*wave,.7),12-50*hit));
 const crown=p('M-67 117L-81 62 -39 84 0 34 39 84 81 62 67 117Z',gold)+
  mirror(gem(72,61,13,ice))+gem(0,76,28,ice)+box(-73,103,146,17,8,gold);
 const beard=p('M-75 166L-50 229 -33 211 0 267 33 211 50 229 75 166Z',ice)+
  mirror(line('M20 195L7 230',cream,5));
 const body=box(-91,91,182,159,42,ice,ink,8)+box(-73,117,146,70,24,midnight)+beard+
  at(0,147,eyes(37,rage?rose:aqua,ouch))+
  mirror(p('M0 173Q20 151 39 175Q64 188 78 168Q75 222 0 186Z',ice))+
  gem(0,174,17,gold)+at(0,0,crown,4*wave);
 return at(160,0,boots(wave*.43,midnight)+at(0,m.bob+wind*9-hit*8,body+arms));
}
function ring(m){
 const {wind,hit,wave,ouch,rage}=m;
 const cape=mirror(p('M0 172Q64 135 74 190Q85 230 127 246Q75 272 0 241Z',shades[0])+line('M47 235Q80 256 100 247',gold,6));
 const hat=at(-7,99,box(-51,-69,102,69,11,midnight)+box(-50,-33,100,29,4,shades[0])+oval(0,-67,53,12,midnight)+
   oval(0,-3,78,13,midnight)+gem(0,-20,20,gold)+star(0,-22,9),-8+wave*4+wind*6);
 const head=mirror(p('M18 113L76 59 78 143Z',pink))+oval(0,148,79,58,fur)+
  mirror(p('M7 147L72 122Q61 179 21 173Z',midnight))+
  at(0,147,eyes(34,rage?rose:sun,ouch))+oval(0,162,13,10,shades[0])+
  p('M-30 171Q0 186 30 171Q0 211 -30 171Z',ink)+line('M-12 182L11 182',cream,6)+hat;
 const collar=mirror(p('M0 211L40 188Q57 213 44 232Z',shades[0]))+gem(0,211,18,gold);
 const cards=pal.map((_,i)=>at(106*Math.cos(i*.83+.64),135+80*Math.sin(i*.83+.64),
  box(-13,-17,26,34,4,cream,ink,4)+gem(0,0,10,shades[i]),i*51+wave*17)).join('');
 const arms=mirror(at(95,192-43*hit+wind*21,oval(0,0,23,26,fur)+dot(0,0,13,pink,ink),wave*8));
 return at(160,3,boots(wave*.35,midnight)+at(0,m.bob+wind*10-hit*6,cape+cards+oval(0,207,56,46,midnight)+at(0,0,head,wave*2)+collar+arms));
}
function soul(m){
 const {wind,hit,wave}=m,t=wave*16;
 const veil=p('M-59 149Q-69 224 -111 248L-53 243Q-17 305 54 255L95 272 60 199 64 144Z',midnight)+
   mirror(line('M15 193L43 243 61 225',aqua,6))+gem(0,225,24,ice);
 const mask=p('M-85 142Q-87 87 0 41Q92 94 85 151L63 175 0 198 -70 177Z',shades[5],ink,8)+
  oval(1,145,65,49,midnight)+at(0,139,eyes(28,aqua))+
  mirror(p('M-61 112Q-115 91 -81 40Q-78 82 -40 81Z',ice))+gem(0,87,18,ice)+
  line('M-12 172V162 M0 176V164 M12 172V162',aqua,6);
 const lantern=mirror(at(97,188-46*hit+14*wind+t,oval(0,0,19,17,shades[5])+
   at(10,-29,p('M0 15Q-42 0 0 -51Q-4 -23 17 -21Q39 4 0 15Z',ice)+star(0,-9,14),wave*15)));
 return at(160,m.bob+wind*10-hit*6,at(0,0,veil,t*.22)+mask+lantern);
}
function motion(i,gate){
 const a=i*Math.PI/4,t=Math.sin(a);
 if(gate)return {wind:+(i===2),hit:[0,0,0,1,.36,0,.55,0][i],wave:[-.5,.6,-1,1,.24,-.65,.3,1][i],bob:[3,-4,2,-3,0,10,1,-6][i],ouch:i===5,rage:i===6};
 return {wave:t,step:i<8?t:0,bob:i<8?Math.cos(a*2)*5:0,wind:[0,.35,.75,1,0,0,0,0][i-8]||0,hit:[0,0,0,0,1,.8,.4,.12][i-8]||0};
}
async function render(key,px,draw,gate=false){
 const n=gate?8:16,h=n/4;
 let layers='';
 for(let i=0;i<n;i++){
  const m=motion(i,gate),body=draw(m);
  const sparks=(m.hit||m.rage)?mirror(star(106,90+m.wave*16,8+m.hit*6,m.rage?rose:cream)+star(77,58-m.wave*19,7,sun)):'';
  const art=(m.ouch?at(16,-2,body,5):body)+at(160,0,sparks);
  layers+=at(i%4*320,Math.floor(i/4)*320,art);
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${px*4}" height="${px*h}" viewBox="0 0 1280 ${320*h}" stroke-linecap="round" stroke-linejoin="round"><defs>${defs.join('')}</defs>${layers}</svg>`;
 const sprite=sharp(Buffer.from(svg),{density:144}).resize(px*4,px*h);
 const raw=await sprite.clone().ensureAlpha().raw().toBuffer();
 for(let i=0;i<raw.length;i+=4){
  const x=i/4%px,y=Math.floor(i/16/px)%px;
  if(raw[i+3]>20&&(x<2||x>=px-2||y<2||y>=px-2))throw Error(key+' edge '+x+','+y);
 }
 let data;
 for(const quality of [80,65]){
  data=await sprite.clone().webp({quality,alphaQuality:quality===80?85:80,effort:6}).toBuffer();
  if(data.length<60000)break;
 }
 fs.writeFileSync(dir+'/'+key+'.webp',data);
 console.log(key,data.length);
 return data.length;
}
(async()=>{
 let total=0;
 for(const [key,draw] of Object.entries({seed:warden,pantry:freezer,hunt:ring}))total+=await render('sb_'+key,320,draw,true);
 total+=await render('sb_soul',208,soul);
 for(const [i,k] of [...'roygbpk'].entries())total+=await render('sb_hunter_'+k,160,m=>hunter(i,m));
 console.log('Art Pack B',total);
 if(total>3000000)throw Error('over budget');
})();
