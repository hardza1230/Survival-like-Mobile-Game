#!/usr/bin/env python3
# ใบ 128 (stand_* 12) + ใบ 129 (มอน Chapter 3 · ผูกเฉพาะด่านที่มาครบ 6 ตัว) → WebP · python3 scripts/pack-art128-129.py
# basic/fast/shooter/bomber = เฟรม 160 · tank/siege = เฟรม 192 (ขนาดแอปใกล้เต็ม 190 MB)
import json,hashlib,os
from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');tot=0
def save(im,p):
    im.save(p,'WEBP',quality=80,alpha_quality=85,method=6)
    if os.path.getsize(p)>=60000:im.save(p,'WEBP',quality=65,alpha_quality=80,method=6)
    return os.path.getsize(p)
def load(b):
    src=os.path.join(R,'assets/incoming',b);m=json.load(open(os.path.join(src,'MANIFEST.json')))
    for r in (m if isinstance(m,list) else m['assets']):
        raw=open(os.path.join(src,r['file']),'rb').read()
        assert len(raw)==r['bytes'] and hashlib.sha256(raw).hexdigest()==r['sha256'],r['key']
        im=Image.open(os.path.join(src,r['file'])).convert('RGBA');assert im.size==(r['width'],r['height']);yield r['key'],im
def cells(im):return [im.crop((f%4*192,f//4*192,f%4*192+192,f//4*192+192)) for f in range(20)]
def rows(c):
    a=c.getchannel('A').point(lambda v:255 if v>8 else 0);return [y for y in range(192) if a.crop((0,y,192,y+1)).getbbox()]
def shift(c,dy):o=Image.new('RGBA',(192,192));o.paste(c,(0,dy));return o
def fix(key,C):
    if key=='c32_m_fast':   # ปลายหางถูกตัดไปอยู่บนสุดของเฟรมแถวถัดไป → ต่อคืนที่แนวตัด แล้วยกให้เท้าอยู่ y=177
        for f in range(4,16):
            n=C[f+4];ys=rows(n);k=next(i for i in range(len(ys)-1) if ys[i+1]-ys[i]>6);top,end=ys[0],ys[k]+1
            piece=n.crop((0,top,192,end));cut=rows(C[f])[-1]+1;big=Image.new('RGBA',(192,192+40));big.paste(C[f],(0,0));big.alpha_composite(piece,(0,cut))
            n.paste((0,0,0,0),(0,0,192,end+2));up=max(0,cut+(end-top)-178);C[f]=big.crop((0,up,192,up+192))
    if key=='c33_m_fast':   # ปลายปีกของเฟรม 16 ค้างอยู่ล่างเฟรม 12
        p=C[12];ys=rows(p);k=next(i for i in range(len(ys)-1) if ys[i+1]-ys[i]>20);t=ys[k+1];piece=p.crop((0,t,192,ys[-1]+1));p.paste((0,0,0,0),(0,t,192,192))
        C[16]=shift(C[16],8);y=rows(C[16])[0];C[16].alpha_composite(piece,(0,max(0,y-piece.height)))
    if key in('c31_m_siege','c32_m_bomber'):   # เศษจุดใต้เท้า
        for f in(7,10,11):
            ys=rows(C[f]);g=[ys[i+1] for i in range(len(ys)-1) if ys[i]>150 and ys[i+1]-ys[i]>3]
            if g:C[f].paste((0,0,0,0),(0,g[0],192,192))
    if key[:3] in('c35','c23','c24'):   # เศษปลายอาวุธของเฟรมก่อนหน้าล้ำมาที่ขอบซ้าย → ลบถ้ามีช่องว่างคั่นจากตัว
        for f in range(20):
            if f%4==0:continue
            al=C[f].getchannel('A').point(lambda v:255 if v>8 else 0);X=[x for x in range(60) if al.crop((x,0,x+1,192)).getbbox()]
            g=next((a for a,b in zip(X,X[1:]) if b-a>3),None)
            if g is not None and al.crop((0,0,g+1,192)).histogram()[255]<260:C[f].paste((0,0,0,0),(0,0,g+2,192));print('trim',key,f,g)
    return C
out=os.path.join(R,'assets/art/stand128');os.makedirs(out,exist_ok=True)
s=sum(save(im,os.path.join(out,k+'.webp')) for k,im in load('stand128'));print('stand128',round(s/1e6,2),'MB');tot+=s
out=os.path.join(R,'assets/art/late_monsters129');os.makedirs(out,exist_ok=True);s=0;A=dict(load('late_monsters129'))
for st in range(1,6):
    ks=['c3%d_m_%s'%(st,r) for r in('basic','fast','shooter','bomber','tank','siege')]
    if not all(k in A for k in ks):print('skip C3-%d (not complete)'%st);continue
    for k in ks:
        F=192 if k.endswith(('tank','siege')) else 160;o=Image.new('RGBA',(F*4,F*5))
        for f,c in enumerate(fix(k,cells(A[k]))):o.paste(c if F==192 else c.resize((F,F),Image.LANCZOS),(f%4*F,f//4*F))
        s+=save(o,os.path.join(out,k+'.webp'))
# กลุ่ม B: แทนมอน C2-3/C2-4 · เฟรม 256 เท่าชีตเดิม → ขนาดบนจอ วงชน และจุดเท้าในโค้ดไม่ต้องเปลี่ยน
for k in ['c23_drone','c23_dartwing','c23_pollen_sniper','c23_honey_bomb','c23_wax_guard','c23_choir_moth','c23_grub','c24_budling','c24_frostbell','c24_stormfruit','c24_season_wisp']:
    o=Image.new('RGBA',(1024,1280))
    for f,c in enumerate(fix(k,cells(A[k]))):o.paste(c.resize((256,256),Image.LANCZOS),(f%4*256,f//4*256))
    s+=save(o,os.path.join(out,k+'.webp'))
print('late_monsters129',round(s/1e6,2),'MB');tot+=s;print('total',round(tot/1e6,2),'MB')
