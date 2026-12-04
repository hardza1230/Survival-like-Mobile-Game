"""Order 106: verify vs MANIFEST · A Fall 14 + B Sprout 3 (opaque 1080×1920) → 540×960 WebP q80 (q75 if >150 KB) → assets/art/story/boss106/.
C sad-icon layers (1024²) are not shipped yet (native alternate icon after Closed test) — verified only."""
from pathlib import Path
from PIL import Image
import hashlib,json
root=Path(__file__).resolve().parents[1];src=root/'assets/incoming/boss_aftermath106';dst=root/'assets/art/story/boss106';dst.mkdir(parents=True,exist_ok=True)
m=json.loads((src/'MANIFEST.json').read_text());assert len(m)==19
total=dec=0
for a in m:
  p=src/a['file'];b=p.read_bytes();assert len(b)==a['bytes'],p;assert hashlib.sha256(b).hexdigest()==a['sha256'],p
  if a['key'].startswith('icon106_'):continue
  im=Image.open(p).convert('RGB');assert im.size==(1080,1920),p
  im=im.resize((540,960),Image.LANCZOS);out=dst/(a['key']+'.webp')
  im.save(out,'WEBP',quality=80,method=6)
  if out.stat().st_size>150_000:im.save(out,'WEBP',quality=75,method=6)
  s=out.stat().st_size;total+=s;dec+=540*960*4;print(a['key'],s)
print('total',total,'bytes · decoded all',round(dec/2**20,1),'MiB (one boss scene loads 2 of these)')
