"""Order 121 (Strawberry everyday outfit) -> assets/art/skins121/momo/. Checks sha/bytes, packs WebP,
writes shirt/shorts masks (R = shirt, G = shorts) and prints COS_ANCHOR (head centre x, y, rotation, scale per frame).
Needs opencv-python-headless. Usage: python3 scripts/pack-plain121.py [--anchors]"""
import hashlib,json,pathlib,sys
import cv2,numpy as np
from PIL import Image
ROOT=pathlib.Path(__file__).resolve().parents[1];SRC=ROOT/'assets/incoming/plain121';OUT=ROOT/'assets/art/skins121/momo';(OUT/'mask').mkdir(parents=True,exist_ok=True)
G={'char_momo_idle':(8,4),'char_momo_run':(12,4),'char_momo':(8,8),'char_momo_attack':(8,4),'char_momo_dash':(8,4),'char_momo_hurt':(8,4),'char_momo_victory':(8,4),'char_momo_sniper_run_motion823':(8,8),'char_momo_sniper_charge_motion823':(8,8)}


def masks(f,s=1):
    h=cv2.cvtColor(f[:,:,:3].astype(np.uint8),cv2.COLOR_BGR2HSV).astype(int);a=f[:,:,3]>90;H,Sa,V=h[...,0]*2,h[...,1],h[...,2]
    sh=a&(H>190)&(H<240)&(Sa>70)&(V>50);n,L,st,_=cv2.connectedComponentsWithStats(sh.astype(np.uint8),connectivity=8)
    for i in range(1,n):
        if st[i,4]<12*s*s:sh[L==i]=0
    wh=a&(((Sa<42)&(V>120))|((Sa<75)&(V>95)&(H>200)&(H<350)&(Sa<60)))&~sh;n,L,st,ce=cv2.connectedComponentsWithStats(wh.astype(np.uint8),connectivity=4)
    if n<2:return wh,sh
    near=cv2.dilate(sh.astype(np.uint8),np.ones((int(9*s)|1,)*2))>0 if sh.any() else np.ones_like(sh);sc=[(st[i,4]*(1 if (near&(L==i)).any() else .15),i) for i in range(1,n)];m=max(sc)[1]
    g2=cv2.dilate((L==m).astype(np.uint8),np.ones((int(31*s)|1,)*2))>0
    if sh.any() and any((near&(L==i)).any() and st[i,4]>=9*s*s for i in range(1,n)): m=max((st[i,4],i) for i in range(1,n) if (near&(L==i)).any() and ce[i][1]<np.where(sh)[0].mean()+3*s)[1] if any((near&(L==i)).any() and ce[i][1]<np.where(sh)[0].mean()+3*s for i in range(1,n)) else m
    keep=L==m;g=cv2.dilate(keep.astype(np.uint8),np.ones((int(5*s)|1,)*2))>0
    for i in range(1,n):
        if i!=m and st[i,4]>=28*s*s and st[i,4]<400*s*s and (g2&(L==i)).any() and ce[i][1]<ce[m][1]+2*s and abs(ce[i][0]-ce[m][0])<16*s: keep|=L==i
        if i!=m and st[i,4]>=9*s*s and (g&(L==i)).any() and ce[i][1]<ce[m][1]+4*s: keep|=L==i
    return keep,sh


total=0
def save(im,dest,**k):
    global total
    im.save(dest,'WEBP',method=6,**k);n=dest.stat().st_size;total+=n;print(f"{dest.relative_to(OUT)!s:48} {im.size} {n:>7} B")
for r in json.loads((SRC/'MANIFEST.json').read_text()):
    p=SRC/r['file'];b=p.read_bytes();assert hashlib.sha256(b).hexdigest()==r['sha256'] and len(b)==r['bytes'],r['key']
    im=Image.open(p).convert('RGBA');k=r['key'];assert im.size==(r['width'],r['height']),k
    if k.startswith('cos_'):
        for w,t in ((256,''),(96 if 'hat' in k else 64,'_s')): save(im.resize((w,round(w*im.height/im.width)),Image.LANCZOS),OUT/(k+t+'.webp'),quality=85,alpha_quality=90)
        continue
    save(im,OUT/(k+'.webp'),quality=90 if k.startswith('char_') else 80,alpha_quality=90)
    if k.startswith('skin_icon'): continue
    a=np.array(im)[:,:,[2,1,0,3]].astype(np.float32);M=np.zeros(a.shape[:2]+(3,),np.uint8)
    if k.startswith('char_'):
        for y in range(0,im.height,128):
            for x in range(0,im.width,128):
                s,h=masks(a[y:y+128,x:x+128])
                if k=='char_momo__plain' and x==768: s[:80]=False   # KO frame: the little ghost is not the shirt
                M[y:y+128,x:x+128,0]=s*255;M[y:y+128,x:x+128,1]=h*255
    else: s,h=masks(a,6.5);M[...,0]=s*255;M[...,1]=h*255
    save(Image.fromarray(M),OUT/'mask'/(k+'.webp'),lossless=True)
print('total',total)
if '--anchors' not in sys.argv: sys.exit()
def frames(k):
    im=cv2.imread(str(SRC/(k+'__plain.png')),-1).astype(np.float32);a=im[:,:,3:]/255;c=im[:,:,:3]*a+np.array([80,110,70],np.float32)*(1-a);n,co=G[k]
    return [np.pad(c[i//co*128:i//co*128+128,i%co*128:i%co*128+128],((40,40),(40,40),(0,0)),'edge') for i in range(n)]
T0=frames('char_momo_idle')[0]
C=(80+40,50+40) # head centre in padded template
# mask: head ellipse + clip, minus ponytail
M=np.zeros(T0.shape[:2],np.float32);cv2.ellipse(M,(79+40,49+40),(28,27),0,0,360,1,-1);cv2.ellipse(M,(54+40,38+40),(7,9),0,0,360,1,-1)
def fit(img):
    best=(9,)
    def run(rng_r,rng_s,best):
        for sc in rng_s:
            for r in rng_r:
                A=cv2.getRotationMatrix2D(C,-r,sc);A[0,2]+=40-C[0];A[1,2]+=40-C[1]
                t=cv2.warpAffine(T0,A,(80,80),flags=cv2.INTER_LINEAR);m=cv2.warpAffine(M,A,(80,80))
                m3=np.repeat((m>.5).astype(np.float32)[:,:,None],3,2)
                q=cv2.matchTemplate(img,t,cv2.TM_SQDIFF,mask=m3)/(m3.sum()*255*255/9)
                v,_,p,_=cv2.minMaxLoc(q)
                if v<best[0]:best=(float(v),float(r),float(sc),p[0]+40-40,p[1]+40-40)
        return best
    best=run(range(-56,57,8),(.8,.88,.96,1.04,1.12,1.2),best)
    b=best;best=run(np.arange(b[1]-6,b[1]+6.1,2),np.arange(b[2]-.06,b[2]+.061,.02),best)
    return best
for k,(n,_) in G.items():
    R=[fit(f) for f in frames(k)];print(f"  {k}:["+','.join('0' if k=='char_momo' and i==6 else '[75,56,0,1.12]' if k=='char_momo' and i==2 else f"[{r[3]},{r[4]},{r[1]:g},{r[2]:.2f}]" for i,r in enumerate(R))+'],')
