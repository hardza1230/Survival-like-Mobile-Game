#!/usr/bin/env python3
"""v8.3.197 Chapter 1 floors: make bg1-bg5 tile without a visible seam.
Originals stay in assets/incoming/c1_floors197/. The right/bottom strip is laid over the
left/top strip along the path where both look most alike (minimum-error cut), with a soft edge.
Same art, same size, no new drawing. Run: python3 scripts/pack-c1-floors197.py"""
import os
import numpy as np
from PIL import Image, ImageFilter
SRC='assets/incoming/c1_floors197/'; OUT='assets/art/floors/'
FILES={'floor_c11':'bg1_sour_ant_nest.webp','floor_c12':'bg2_rotting_drain.jpg','floor_c13':'bg3.webp','floor_c14':'bg4.webp','floor_c15':'bg5.webp'}
def cut(err):                      # cheapest top-to-bottom path, start and end close together so the cut itself also tiles
    h,w=err.shape; best=None
    for s in range(4,w-4,6):
        c=np.full((h,w),1e12); c[0,s]=err[0,s]; back=np.zeros((h,w),int)
        for y in range(1,h):
            p=np.pad(c[y-1],1,constant_values=1e12); st=np.stack([p[:-2],p[1:-1],p[2:]]); k=st.argmin(0)
            back[y]=np.arange(w)+k-1; c[y]=st.min(0)+err[y]
        a=max(0,s-1); e=a+int(c[-1,a:s+2].argmin())
        if best is None or c[-1,e]<best[0]: best=(c[-1,e],e,back)
    _,x,back=best; path=[x]
    for y in range(h-1,0,-1): x=back[y,x]; path.append(x)
    return path[::-1]
def seamless_x(a,ov):              # result is ov px narrower and wraps left-right
    w=a.shape[1]; L=a[:,:ov]; R=a[:,w-ov:]; g=lambda i:np.asarray(Image.fromarray(i.astype('uint8')).filter(ImageFilter.GaussianBlur(2))).astype(float)
    err=((g(L)-g(R))**2).sum(2); err=err+err.mean()*.15; path=cut(err)
    xs=np.arange(ov)[None,:]; m=np.clip((xs-np.array(path)[:,None])/6+.5,0,1)[...,None]
    out=a[:,:w-ov].copy(); out[:,:ov]=R*(1-m)+L*m
    return out
def level(a):                      # take out the slow light-to-dark drift between opposite edges
    b=np.asarray(Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(a.shape[1]//8))).astype(float)
    return np.clip(a+(b.mean((0,1))-b)*.55,0,255)
for k,f in FILES.items():
    im=Image.open(SRC+f).convert('RGB'); n=im.width; a=level(np.asarray(im).astype(float)); ov=n//5
    if k=='floor_c15':             # owner: glowing pink lines 40% softer, they fought with the red foes
        pk=np.clip((a[...,0]-a[...,1]-70)/60,0,1)[...,None]; a=a*(1-.4*pk)
    a=seamless_x(a,ov); a=seamless_x(a.transpose(1,0,2),ov).transpose(1,0,2)
    o=Image.fromarray(a.clip(0,255).astype('uint8')); p=OUT+k+'.webp'; o.save(p,quality=80,method=6)
    if os.path.getsize(p)>150*1024: o.save(p,quality=75,method=6)
    d=lambda x,y:np.abs(x-y).mean(); v=np.asarray(Image.open(p).convert('RGB')).astype(float)
    print(k,o.size,os.path.getsize(p)//1024,'KB seam x %.2f y %.2f'%(d(v[:,0],v[:,-1])/d(v[:,1:],v[:,:-1]),d(v[0],v[-1])/d(v[1:],v[:-1])))
# C2-2 floor: 25% less fine contrast, so foes and shots read better on it.
a=np.asarray(Image.open(SRC+'floor_c22.webp').convert('RGB')).astype(float); t=np.tile(a,(3,3,1)); n=a.shape[0]
b=np.asarray(Image.fromarray(t.astype('uint8')).filter(ImageFilter.GaussianBlur(24))).astype(float)[n:2*n,n:2*n]
Image.fromarray(np.clip(b+(a-b)*.75,0,255).astype('uint8')).save(OUT+'floor_c22.webp',quality=75,method=6); print('floor_c22',os.path.getsize(OUT+'floor_c22.webp')//1024,'KB')
# Death puff: the sheet itself was painted purple, so the pale tint from v8.1.144 still came out purple. Neutral white-grey now; code tints it.
im=Image.open(SRC+'vfx_spawn_poof.webp').convert('RGBA'); a=np.asarray(im).astype(float); g=a[...,:3].max(2); hi=np.percentile(g[a[...,3]>60],95)
a[...,:3]=np.clip(g/hi*255,0,255)[...,None]; o=Image.fromarray(a.astype('uint8')); o.save('assets/art/floors/fx_puff_neutral.webp',quality=80,alpha_quality=85,method=6)
print('fx_puff_neutral',o.size,os.path.getsize('assets/art/floors/fx_puff_neutral.webp')//1024,'KB')
