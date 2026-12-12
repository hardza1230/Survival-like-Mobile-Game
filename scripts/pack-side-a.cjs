// Original vector game sprites. Run with Node + sharp from the project root.
const sharp=require('sharp'),fs=require('node:fs');
const out='assets/art/side_a';
fs.mkdirSync(out,{recursive:true});
const ink='#351832',gold='#ffe19a',white='#fffcdf';
const path=(d,f,s='none',w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const dot=(x,y,r,f,s='none',w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const box=(x,y,w,h,r,f,s='none',b=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
const group=(t,o)=>`<g transform="${t}">${o}</g>`;
const star=(x,y,r,f=white)=>group(`translate(${x} ${y}) scale(${r/10})`,path('M0 -12 Q2 -2 10 0 Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12',f));
const defs=[];
function grad(a,b,c){
  const id='g'+defs.length;
  defs.push(`<linearGradient id="${id}" x2="0.35" y2="1"><stop stop-color="${a}"/><stop offset=".46" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`);
  return 'url(#'+id+')';
}
const metal=grad(white,'#ffc343','#ad4929'),ice=grad(white,'#62f9ff','#5154cf'),plum=grad('#996ab2','#523959','#24182e');
const colors=['#fa2852','#3876ff','#27d886','#96eaff','#ffae16','#ae42ff','#ff85cc','#ffdfca','#645581','#c0dc48'];
const shapes=[
  '28,10 70,10 91,32 88,69 66,90 30,88 9,64 10,31',
  '50,6 88,32 83,73 50,94 14,70 15,27',
  '29,7 71,7 84,21 84,79 70,93 29,93 15,79 15,21',
  '23,16 77,16 94,38 50,91 6,38',
  '54,5 87,48 48,95 11,53',
  '50,6 83,39 78,85 29,91 12,48',
  '49,5 72,32 86,59 76,83 50,95 23,84 13,58 22,33',
  '', '50,6 91,61 71,88 29,88 8,61',''];
function gem(i){
  const c=colors[i],main=grad(white,c,'#501353');
  if(i===7)return dot(50,50,42,grad(white,'#ffedce','#d57eb0'),ink,6)+dot(50,50,37,'none',gold)+dot(35,32,10,'white')+star(71,67,10);
  if(i===9)return path('M70 10 A43 43 0 1 0 89 70 Q25 84 70 10Z',grad(white,'#fbf367','#87ac49'),ink,6)+star(68,39,18,gold)+star(27,43,9);
  const pts=shapes[i].split(' ').map(v=>v.split(',').map(Number)),inner=pts.map(([x,y])=>[25+x*.5,20+y*.5]);
  const poly=a=>'M'+a.join('L')+'Z';
  let body=path(poly(pts),main,ink,11);
  pts.forEach((p,j)=>{const k=(j+1)%pts.length;
    body+=path(poly([p,pts[k],inner[k],inner[j]]),[white,'#ffffff73',c,'#40155899',c,'#ffd69888','#ffffff80','#fff8ce'][j],c,1);
  });
  return body+path(poly(inner),main,'#fffdeb99',2)+path(poly(pts),'none',gold,3)+star(31,30,11)+star(70,65,6);
}
const frames=colors.map((_,i)=>gem(i));
frames.push(path('M8 64L22 26 57 10 84 29 93 68 62 89 21 84Z',plum,ink,7)+path('M22 26L57 10 84 29 52 46Z','#e7c5a9')+path('M52 46L84 29 93 68 62 89Z','#876184')+path('M20 42L45 53 47 68 73 72','none',gold,6)+star(48,61,15));
frames.push(path('M9 77L12 44 36 56 57 6 77 28 65 63 93 51 79 83 34 93Z',ice,ink,6)+path('M57 6L49 77 77 28 46 45Z',white)+star(30,70,12));
frames.push(group('rotate(42 50 50)',path('M42 42V91H72V78H57V70H70V57H57V40Z',metal,ink,6)+dot(50,29,24,ice,ink,6)+dot(50,29,10,plum,white,4)+star(30,20,10)));
const marks=[
'M26 68L69 25 74 25 74 33 33 74ZM31 51L50 70M30 27L47 44M58 55L72 70M53 68L68 53',
'M62 52 A17 17 0 1 1 36 38 Q53 28 62 52 M55 35L63 23 73 28 M38 48L43 44',
'M29 71L71 29 M48 29H71V52 M27 55L29 71 45 73',
'M41 25H59M44 26V42L28 67Q28 73 34 73H66Q72 73 72 67L56 42V26 M39 57H61',
'M50 24V76 M28 36L72 64 M28 64L72 36 M40 27L50 36 60 27 M40 73L50 64 60 73',
'M50 23L57 43 76 50 57 57 50 77 43 57 24 50 43 43Z',
'M57 26 A24 24 0 1 0 74 59 Q41 67 57 26Z'];
marks.forEach((d,i)=>{
  const c=['#ff314a','#ff761f','#ffca14','#53ce49','#30bcff','#9649ff','#ff76b9'][i];
  frames.push(path('M50 6L90 22 84 65 50 94 16 65 10 22Z',metal,ink,7)+path('M50 14L82 27 76 61 50 84 24 61 18 27Z',grad(c,c,ink),ink,3)+path(d,'none',ink,11)+path(d,'none',white,6)+star(21,22,8));
});
frames.push(dot(50,50,40,plum,gold,5)+star(50,51,33,metal)+star(50,51,15,white)+star(79,23,12)+star(21,76,9));
for(const i of [0,2,5,3,6,4])frames.push(dot(50,50,43,plum,ink,6)+dot(50,50,40,'none',gold,6)+group('translate(12 12) scale(.76)',gem(i))+star(79,25,12));
frames.push(box(7,7,86,86,22,'none',ink,10)+box(7,7,86,86,22,'none',metal,6)+star(18,17,9)+star(82,83,9));
frames.push(path('M9 84Q44 65 40 32C47 3 87 18 81 45Q71 89 9 84Z',grad('#ffc380','#ff2529','#950c36'),ink,6)+path('M42 35L52 18 70 17 83 6 89 14 76 24 84 41 62 32 52 44Z','#8dda43',ink,4)+path('M51 46Q49 59 39 67','none',white,6));
frames.push(path('M54 7H84L58 40H85L29 94 42 56H15Z',metal,ink,7)+star(48,35,13));
frames.push(group('rotate(23 50 50)',path('M29 30H71L81 81Q55 96 19 81Z',ice,ink,6)+path('M26 57L56 49 73 56 76 78Q50 88 24 78Z',white)+box(24,12,52,22,9,plum,ink,5)+[35,50,65].map(x=>dot(x,22,4,white)).join('')));
frames.push(dot(49,55,37,metal,ink,6)+dot(49,55,30,'#ffdf3a',white,5)+Array.from({length:6},(_,i)=>group('rotate('+i*60+' 49 55)',path('M49 55V28','none',white,4))).join('')+path('M47 21Q53 1 86 9Q74 30 47 21Z','#91df39',ink,5));
frames.push(box(15,27,70,61,22,metal,ink,6)+box(14,15,72,21,7,'#ff7c5a',ink,5)+path('M17 37H81V48Q75 57 67 47Q58 44 58 59Q53 71 44 60V50Q36 43 29 51Q20 54 17 48Z','#ffe255',ink,3)+star(32,64,12));
frames.push(group('rotate(-32 50 50)',box(20,13,60,74,9,'#663542',ink,6)+[28,54].flatMap(x=>[21,53].map(y=>box(x,y,19,24,4,grad('#ffc37c','#ad5a3a','#5f2644'),ink,3))).join('')));
frames.push(path('M19 82Q3 45 24 12L40 30H60L76 12Q97 45 81 82Q50 96 19 82Z',grad('#ffd4f4','#ce56ef','#631296'),ink,6)+dot(35,58,7,white)+dot(65,58,7,white)+star(50,35,11));
frames.push(box(11,36,78,51,9,plum,gold,5)+path('M12 36L50 10 88 36Z',metal,ink,6)+dot(50,59,10,metal)+path('M50 60V73','none',gold,7));
let board=box(2,2,596,316,22,plum,metal,4);
for(let j=0;j<16;j++){
  const x=75+150*(j%4),y=40+80*Math.floor(j/4);
  board+=group('translate('+x+' '+y+')',box(-69,-34,138,68,15,grad('#2d193a','#241731','#4d3254'),'#b68679',2)+path('M-56 0L-38 -9 -26 0 -38 9Z M56 0L38 -9 26 0 38 9Z','#7a5464')+dot(0,0,29,'#1e1328','#81516e',2)+star(0,0,10,'#cd917e'));
}
for(let y=1;y<4;y++)for(let x=1;x<4;x++)board+=star(x*150,y*80,9,metal);
async function pack(key,w,h,body){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 600 ${h*600/w}"><defs>${defs.join('')}</defs>${body}</svg>`;
 const data=await sharp(Buffer.from(svg),{density:288}).resize(w,h).webp({quality:80,alphaQuality:85,effort:6}).toBuffer();
 fs.writeFileSync(out+'/'+key+'.webp',data);
 console.log(key,data.length,'bytes');
}
if(frames.length!==36)throw Error('side icon layout');
pack('side_a_icons',240,240,frames.map((obj,i)=>group('translate('+i%6*100+' '+Math.floor(i/6)*100+')',obj)).join(''));
pack('side_a_board',600,320,board);
