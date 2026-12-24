"""Orders 122 (Everyday outfit, five heroes) + 123 (Support pictures) -> assets/art/skins122/<hero>/ and assets/art/support123/.
Checks sha/bytes, packs WebP, writes shirt/bottoms masks (R = shirt, G = bottoms), removes grey background left in the cut-ins
and writes the src table lines to stdout. Needs opencv-python-headless. Usage: python3 scripts/pack-plain122.py"""
import hashlib,json,pathlib
import cv2,numpy as np
from PIL import Image
ROOT=pathlib.Path(__file__).resolve().parents[1];IN=ROOT/'assets/incoming';A=ROOT/'assets/art'
def comps(m,c=8): return cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=c)
def grow(m,r): return cv2.dilate(m.astype(np.uint8),np.ones((int(2*r)+1,)*2))>0
def masks(f,hero,s=1):
    """(shirt, bottoms) boolean masks of one BGRA frame. s = scale against a 128 px sprite."""
    h=cv2.cvtColor(f[:,:,:3].astype(np.uint8),cv2.COLOR_BGR2HSV).astype(int);a=f[:,:,3]>90;H,Sa,V=h[...,0]*2,h[...,1],h[...,2]
    sh=a&(H>198)&(H<240)&(Sa>70)&(V>45)
    if hero=='mint': sh&=(V<205)&(H>205)&(Sa>85)          # pale ice spear and teal eyes stay out
    if hero=='yuzu': sh|=a&(H>203)&(H<226)&(Sa>40)&(V>60)   # rolled cuffs are lighter
    if hero=='taro': sh&=H<232
    n,L,st,ce=comps(sh)
    if n<2 or max(st[1:n,4])<(6 if s==1 else 900)*s:   # head and shoulders picture: the shirt touches the bottom edge
        if s==1: return np.zeros_like(a),np.zeros_like(a)
        wh=a&(V>150)&((Sa<20)|((Sa<62)&(H>205)&(H<250))|((Sa<46)&(H>=250)&(H<300)));n,L,st,ce=comps(wh,4);b=np.where(a.any(1))[0][-1];k=[i for i in range(1,n) if st[i,1]+st[i,3]>b-12 and st[i,4]>400]
        return np.isin(L,k),np.zeros_like(a)
    m=max(range(1,n),key=lambda i:st[i,4]*(1 if ce[i][1]>f.shape[0]*.4 else .3));near=grow(L==m,(7 if hero!='mint' else 3)*s);keep=L==m
    for i in range(1,n):
        if i!=m and st[i,4]>=6*s*s and (near&(L==i)).any(): keep|=L==i
    sh=keep;wh=a&~sh&(V>125)&((Sa<20)|((Sa<62)&(H>205)&(H<250))|((Sa<(46 if hero=='taro' else 34))&(H>=250)&(H<300)))
    if hero=='mint': wh&=(Sa<30)|(H>208)
    wh&=grow(sh,(26 if s==1 else 60)*s);n,L,st,ce=comps(wh,4)
    if n<2: return wh,sh
    t=grow(sh,(9 if hero=='mint' else 4)*s);cy=np.where(sh)[0].mean()
    g=[i for i in range(1,n) if st[i,4]>=8*s*s and (t&(L==i)).any() and ce[i][1]<cy+4*s]
    if not g: return np.zeros_like(a),sh
    m=max(g,key=lambda i:st[i,4]);keep=np.isin(L,[i for i in g if i==m or st[i,4]>25*s*s or hero=='cocoa'])
    for _ in range(2):
        b=grow(keep,2.5*s)
        for i in range(1,n):
            if st[i,4]>=8*s*s and not keep[L==i][0] and (b&(L==i)).mean()*b.size>=2 and abs(ce[i][0]-ce[m][0])<24*s and ce[i][1]>ce[m][1]-14*s and ce[i][1]<cy+2*s: keep|=L==i
    c=cv2.morphologyEx(keep.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((int(3*s)|1,)*2))>0;keep|=c&a&~sh&(V>110)&(Sa<70)&~((H>5)&(H<45)&(Sa>30))
    return keep,sh


def clean(im):
    """The art tool left a see-through white glow / checkerboard behind some cut-ins: fade semi-transparent colourless pixels."""
    a=np.array(im);h=cv2.cvtColor(a[:,:,:3],cv2.COLOR_RGB2HSV).astype(np.float32);al=a[:,:,3].astype(np.float32)
    k=np.maximum(np.clip((h[...,1]-28)/55,0,1),np.clip((al-205)/40,0,1));k[h[...,2]<90]=1;n=int(((k<.5)&(al>20)).sum());a[:,:,3]=(al*k).astype(np.uint8);return Image.fromarray(a),n


def level(im,k):
    """Two sheets were not level: gale changed body size between frames, the second half of attack floated."""
    f=[im.crop((i*128,0,i*128+128,128)) for i in range(im.width//128)];o=Image.new('RGBA',im.size)
    for i,q in enumerate(f):
        if k=='char_mint_gale__plain':
            z=(1,1,1.28,1,.72,.68,.7,.72)[i];foot=(117,117,117,117,111,109,115,117)[i];a=np.array(q);b=np.where((a[:,:,3]>70).sum(1)>1)[0][-1];w=round(128*z);r=q.resize((w,w),Image.LANCZOS);c=Image.new('RGBA',(128,128));c.paste(r,(64-w//2,round(foot-b*z)));q=c
        elif k=='char_cocoa_attack__plain' and i>3:
            a=np.array(q);b=np.where((a[:,:,3]>70).sum(1)>1)[0][-1];c=Image.new('RGBA',(128,128));c.paste(q,(0,116-b));q=c
        o.paste(q,(i*128,0))
    return o


total=0
def save(im,dest,**k):
    global total
    dest.parent.mkdir(parents=True,exist_ok=True);im.save(dest,'WEBP',method=6,**k);total+=dest.stat().st_size
def rows(d):
    for r in json.loads((IN/d/'MANIFEST.json').read_text()):
        p=IN/d/r['file'];p=p if p.exists() else ROOT/r['file'];b=p.read_bytes();assert hashlib.sha256(b).hexdigest()==r['sha256'] and len(b)==r['bytes'],r['key']
        im=Image.open(p).convert('RGBA');assert im.size==(r['width'],r['height']),r['key'];yield r['key'],im
def main():
    img,sheet,mask=[],[],[]
    for k,im in rows('plain122'):
        hero=next(h for h in('mint','cocoa','taro','yuzu','sesame') if '_'+h in k);rel=f'assets/art/skins122/{hero}/{k}.webp'
        if k in('char_mint_gale__plain','char_cocoa_attack__plain'): im=level(im,k)
        save(im,ROOT/rel,quality=88 if k.startswith('char_') else 80,alpha_quality=90)
        if k.startswith('char_'): sheet.append(f"  {k}:{{url:'{rel}',frame:128}},")
        else: img.append(f"  {k}:'{rel}',")
        if k.startswith('skin_icon'): continue
        a=np.array(im)[:,:,[2,1,0,3]].astype(np.float32);M=np.zeros(a.shape[:2]+(3,),np.uint8);C=128 if k.startswith('char_') else 0;ar=[]
        for y in range(0,im.height,C or im.height):
            for x in range(0,im.width,C or im.width):
                q=(slice(y,y+(C or im.height)),slice(x,x+(C or im.width)));s,h=masks(a[q],hero,1 if C else 6.5);M[q+(0,)]=s*255;M[q+(1,)]=h*255;ar.append(int(s.sum()))
        print('#',k,'shirt px',ar);mr=f'assets/art/skins122/{hero}/mask/{k}.webp';save(Image.fromarray(M),ROOT/mr,lossless=True);mask.append(f"  {k}:'{mr}',")
    fx=[]
    for k,im in rows('support123'):
        rel=f'assets/art/support123/{k}.webp'
        if 'cutin' in k:
            im,n=clean(im);print('#',k,'cleared',n);im=im.resize((512,192),Image.LANCZOS)
        elif 'act' in k:
            f=[im.crop((x,y,x+192,y+192)).resize((160,160),Image.LANCZOS) for y in(0,192) for x in range(0,1152,192)];im=Image.new('RGBA',(960,320));[im.paste(q,(i%6*160,i//6*160)) for i,q in enumerate(f)]
        else: im=im.resize((96,96),Image.LANCZOS)
        save(im,ROOT/rel,quality=80,alpha_quality=85);(sheet if 'act' in k else img).append(f"  {k}:{{url:'{rel}',frame:160}}," if 'act' in k else f"  {k}:'{rel}',")
    print('total',total);return img,sheet,mask
if __name__=='__main__':
    for t,l in zip(('ASSET_IMAGES','ASSET_SHEETS','PLAIN_MASK'),main()): print('//',t);print('\n'.join(l))
