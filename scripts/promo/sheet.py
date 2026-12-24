import sys,glob
from PIL import Image
ids=sys.argv[2:]; W=150; rows=[]
for i in ids:
    f=sorted(glob.glob(f'out/{i}/*.jpg'))
    if not f: continue
    r=[Image.open(x).resize((W,267)) for x in f[::max(1,len(f)//10)][:10]]; im=Image.new('RGB',(W*10,270)); [im.paste(x,(k*W,0)) for k,x in enumerate(r)]; rows.append(im)
o=Image.new('RGB',(W*10,270*len(rows))); [o.paste(r,(0,270*k)) for k,r in enumerate(rows)]; o.save(sys.argv[1]); print(ids)
