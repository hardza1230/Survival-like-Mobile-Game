"""Order 107: verify vs MANIFEST · icons 256² → 2× on-screen (side 96, cookie 64, event header 144) · garland 720×120 as is ·
snow 12 frames 360×640 (4×3, black bg) → 3×3 max filter (tiny flakes) → 50% per frame + luminance alpha → assets/art/events107/ (menu-lazy)."""
from pathlib import Path
from PIL import Image,ImageFilter
import hashlib,json
root=Path(__file__).resolve().parents[1];src=root/'assets/incoming/events107';dst=root/'assets/art/events107';dst.mkdir(parents=True,exist_ok=True)
m=json.loads((src/'MANIFEST.json').read_text());assert len(m)==11
SIZE={'ic_side_event':96,'ic_ev_cookie':64}
def save(im,out,alpha=True):
  kw=dict(alpha_quality=85,method=6) if alpha else dict(method=6)
  im.save(out,'WEBP',quality=80,**kw)
  if out.stat().st_size>150_000:im.save(out,'WEBP',quality=75,**kw)
total=0
for a in m:
  p=src/a['file'];b=p.read_bytes();assert len(b)==a['bytes'],p;assert hashlib.sha256(b).hexdigest()==a['sha256'],p
  im=Image.open(p).convert('RGBA');out=dst/(a['key']+'.webp');k=a['key']
  if k=='vfx_ev_snow':
    assert im.size==(1440,1920);fw,fh=180,320;sheet=Image.new('RGBA',(fw*4,fh*3))
    for i in range(12):
      fr=im.crop(((i%4)*360,(i//4)*640,(i%4+1)*360,(i//4+1)*640)).filter(ImageFilter.MaxFilter(3)).resize((fw,fh),Image.LANCZOS);px=fr.load()   # เกล็ดหิมะเล็กมาก: ขยายก่อนย่อ ไม่ให้หายตอนลด 50%
      for y in range(fh):
        for x in range(fw):
          r,g,bb,_=px[x,y];al=min(255,int(max(r,g,bb)*1.35))
          if al<8:px[x,y]=(0,0,0,0);continue
          q=255/al;px[x,y]=(min(255,int(r*q)),min(255,int(g*q)),min(255,int(bb*q)),al)
      sheet.paste(fr,((i%4)*fw,(i//4)*fh))
    save(sheet,out)
  elif k=='lb_ev_winter_garland':save(im,out)
  else:
    n=SIZE.get(k,144);save(im.resize((n,n),Image.LANCZOS),out)
  s=out.stat().st_size;total+=s;print(k,Image.open(out).size,s)
print('total',total,'bytes')
