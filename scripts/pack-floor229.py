#!/usr/bin/env python3
"""v8.3.229 Floor gimmicks that sit in the ground (owner 25 Dec).
Takes art the game already has, moves its colours toward the stage floor, removes the sticker
outline, feathers the edge and adds a soft wet/soil rim. No new drawings.
Run: python3 scripts/pack-floor229.py  ->  assets/art/floor229/*.webp"""
import os
import numpy as np
from PIL import Image, ImageFilter
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
OUT=R+'assets/art/floor229/'; A=R+'assets/art/'
os.makedirs(OUT,exist_ok=True)
load=lambda p:Image.open(p).convert('RGBA')
lum=lambda c:c@np.array([.299,.587,.114])
def blur(a,r): return np.asarray(Image.fromarray(np.uint8(np.clip(a,0,1)*255)).filter(ImageFilter.GaussianBlur(r)),float)/255
def shrink(a,n): return np.asarray(Image.fromarray(np.uint8(np.clip(a,0,1)*255)).filter(ImageFilter.MinFilter(n*2+1)),float)/255
def noise(w,h,cell,seed):
    g=np.random.default_rng(seed).random((h//cell+3,w//cell+3)); im=Image.fromarray(np.uint8(g*255)).resize((w+cell,h+cell),Image.BICUBIC); return np.asarray(im,float)[:h,:w]/255
def grade(c,ramp):
    """gradient map: dark, mid, light colour by the art's own brightness"""
    l=lum(c); lo,hi=np.percentile(l,3),np.percentile(l,98); t=np.clip((l-lo)/max(hi-lo,.01),0,1)[...,None]
    d,m,h=[np.array(q,float)/255 for q in ramp]; return np.where(t<.5,d+(m-d)*t*2,m+(h-m)*(t*2-1))
def ground(src,name,ramp,mix=.8,cut=4,feather=2.2,body=.86,rim=(20,14,10),rimA=.55,size=256,wob=.5,seed=1,squash=1.0):
    im=src if isinstance(src,Image.Image) else load(src)
    pad=int(max(im.size)*.08); q=Image.new('RGBA',(im.width+pad*2,im.height+pad*2)); q.paste(im,(pad,pad)); im=q.resize((size,int(size*q.height/q.width*squash)),Image.LANCZOS)
    a=np.asarray(im,float)/255; c,al=a[...,:3],a[...,3]; h,w=al.shape
    core=shrink((al>.5)*1.,cut); m=al>.5
    g=c.copy(); g[m]=c[m]*(1-mix)+grade(c[m][None],ramp)[0]*mix
    n=noise(w,h,18,seed)*.6+noise(w,h,7,seed+1)*.4
    inner=np.clip(blur(core,feather)*(1+wob*(n-.5)),0,1); outer=np.clip(blur(core,feather*3.4)*1.5*(.55+.9*n),0,1)
    rc=np.array(rim,float)/255; ai=inner*body; ao=outer*rimA*(1-ai); at=ai+ao
    # fill colour under the removed outline from the graded inside, so no dark line stays
    k=blur(core,3)[...,None]+1e-3; soft=np.stack([blur(g[...,i]*core,3) for i in range(3)],-1)/k; e=shrink((core>.5)*1.,2)[...,None]; g=g*e+soft*(1-e)
    out=(g*ai[...,None]+rc*ao[...,None])/np.maximum(at,1e-4)[...,None]
    ys,xs=np.where(at>.06); s=np.dstack([out,at])[ys.min():ys.max()+1,xs.min():xs.max()+1]; save(s,name)   # cropped: the game sizes it by what is visible
def save(a,name):
    p=OUT+name+'.webp'; Image.fromarray(np.uint8(np.clip(a,0,1)*255),'RGBA').save(p,'WEBP',quality=80,alpha_quality=85,method=6); print(f'{name:12} {a.shape[1]}x{a.shape[0]} {os.path.getsize(p)/1024:.1f} KB')
B=A+'biomes/'
# Chapter 1
ground(B+'biome_sour_pool.webp','fl_acid',((44,58,12),(98,132,22),(196,226,70)),rim=(26,16,8),body=.84)
ground(B+'biome_spicy_vent.webp','fl_vent',((34,20,15),(104,52,30),(250,140,52)),mix=.72,cut=3,body=.96,rim=(18,9,6),rimA=.7)
ground(B+'biome_frosty_slick.webp','fl_ice',((52,92,134),(108,156,198),(206,232,248)),mix=.8,body=.7,rim=(196,222,240),rimA=.32)
ground(A+'decor_c31/dec_c31_scorch_mark.webp','fl_crater',((22,8,22),(66,22,48),(206,82,122)),mix=.85,cut=1,feather=1.8,body=.85,rim=(14,5,16),rimA=.6)
# C1-2 channel: shallow water over the stones (the tiles show through), in the green of that floor's drains.
# Colours are taken from the pool art; soft slow bands, a broken foam line at the bank, a few of its bubbles
def stream(name,deep,shallow,light,dark,op=.5):
    f=lambda c:np.array(c)/255
    W,H=560,150; u=np.linspace(-1,1,W)[None]; v=np.linspace(-1,1,H)[:,None]
    edge=.78+.2*(noise(W,H,46,5)-.5)+.1*(noise(W,H,15,6)-.5); capd=np.maximum(0,np.abs(u)*W/2-(W/2-H*.62))/(H*.62); d=np.sqrt(v**2+capd**2)/edge
    yy,xx=np.mgrid[0:H,0:W]; band=noise(W*2,H*3,40,8); band=band[np.clip((yy*2.6+7*np.sin(xx/38)+4*np.sin(xx/17+1)).astype(int)+20,0,H*3-1),np.clip((xx*.42).astype(int),0,W*2-1)]
    col=f(deep)+(f(shallow)-f(deep))*np.clip((band-.3)*1.6,0,1)[...,None]
    foam=np.exp(-((d-.9)/.055)**2)*np.clip((noise(W,H,22,11)-.38)*3,0,1); glint=np.clip((band-.76)*7,0,1)*(d<.8)*.5; k=np.clip(foam*.75+glint,0,1)[...,None]; col=col*(1-k)+f(light)*k
    ai=np.clip((1-d)*6,0,1)*(op+.14*np.clip(d,0,1))+k[...,0]*.25; ao=np.clip((1.24-d)*3.4,0,1)*.5*(1-ai); at=np.clip(ai+ao,0,1)
    save(np.dstack([(col*ai[...,None]+f(dark)*ao[...,None])/np.maximum(ai+ao,1e-4)[...,None],at]),name)
stream('fl_stream',(26,86,78),(66,150,126),(178,236,214),(7,17,22))
# Chapter 2
ground(A+'decor_c21/dec_c21_puddle.webp','fl_brew',((22,58,40),(70,128,70),(206,226,128)),mix=.75,cut=1,feather=1.6,rim=(8,28,22),body=.85,seed=9)
ground(B+'biome_fermented_pod.webp','fl_pod',((52,36,72),(138,98,170),(226,206,244)),mix=.6,cut=0,feather=.8,body=1,rim=(20,14,28),rimA=.5,size=192)
ground(A+'decor_c22/dec_c22_mycel_web.webp','fl_mycel',((48,42,58),(104,86,122),(158,138,176)),mix=.85,cut=0,feather=1.1,body=.62,rim=(24,16,30),rimA=.35)
ground(A+'decor_c23/dec_c23_wax_puddle.webp','fl_honey',((116,58,4),(196,116,12),(255,226,130)),mix=.55,cut=1,feather=1.8,body=.82,rim=(44,24,6),rimA=.6,seed=4)
ground(A+'decor_c25/dec_c25_root_knot.webp','fl_root',((34,22,34),(96,66,88),(178,140,170)),mix=.6,cut=0,feather=.8,body=1,rim=(22,12,24),rimA=.6)
# C2-5 eruption: the root breach sheet (3x2) in the violet-brown of that floor
x=np.asarray(load(A+'boss_vfx/vfx_b06_root_breach.webp'),float)/255; c,al=x[...,:3],x[...,3]; m=al>.05; g=c.copy(); g[m]=c[m]*.3+grade(c[m][None],((40,24,40),(118,78,104),(236,190,214)))[0]*.7
t=Image.fromarray(np.uint8(np.clip(np.dstack([g,al]),0,1)*255),'RGBA').resize((576,384),Image.LANCZOS); save(np.asarray(t,float)/255,'fl_thorn')
# Chapter 3
C3=lambda n,k:A+f'decor_c3{n}/dec_c3{n}_{k}.webp'
ground(C3(1,'cracked_soil'),'fl_tinder',((38,28,22),(98,68,46),(236,132,56)),mix=.6,cut=0,feather=1.4,body=.92,rim=(24,16,11),rimA=.55)
ground(B+'biome_sour_pool.webp','fl_rot',((58,16,24),(108,34,46),(200,104,96)),mix=.9,rim=(34,10,18),body=.8,seed=13)
ground(C3(3,'glass_shard'),'fl_crystal',((26,74,88),(86,170,178),(214,250,246)),mix=.35,cut=0,feather=.8,body=1,rim=(10,26,34),rimA=.6)
ground(C3(4,'vault_tile'),'fl_rune',((42,28,20),(118,78,46),(246,190,92)),mix=.82,cut=0,feather=.9,body=1,rim=(26,16,10),rimA=.6)
ground(C3(4,'vault_tile'),'fl_seal',((34,20,52),(98,66,132),(250,206,122)),mix=.82,cut=0,feather=.9,body=1,rim=(18,9,30),rimA=.6)
stream('fl_flow',(60,38,100),(116,82,162),(255,222,150),(16,7,28),.42)
# one glass splinter, pointing right, drawn as a cut of the shard art
g=load(C3(3,'glass_shard')); g=np.asarray(g.crop(g.getchannel('A').getbbox()).resize((96,96),Image.LANCZOS),float)/255
W,H=96,32; u=np.linspace(0,1,W)[None]; v=np.linspace(-1,1,H)[:,None]; half=np.where(u<.28,u/.28,(1-u)/.72); m=np.clip((half-np.abs(v))*9,0,1); t=np.clip(.55+.45*np.sign(-v)*np.clip(np.abs(v)*3,0,1)+.25*(u-.4),0,1)[...,None]
col=(np.array([70,160,176])*(1-t)+np.array([232,255,250])*t)/255; col=col*.8+g[32:64,:,:3]*.2; save(np.dstack([col,m]),'fl_shard')
