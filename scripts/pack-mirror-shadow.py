# v8.3.231 Mirror World: hero Shadow flames = the Titan rage auras already in the game, made neutral so code can tint them per star
import os
from PIL import Image,ImageChops
F=160;os.makedirs('assets/art/mirror231',exist_ok=True);tot=0
for i in (1,2,3):
    a=Image.open(f'assets/art/bp_fx/vfx_titan_rage_aura_lv{i}.webp').convert('RGBA');c=a.width//256;o=Image.new('RGBA',(F*8,F))
    for n in range(8):
        f=a.crop((n%c*256,n//c*256,n%c*256+256,n//c*256+256)).resize((F,F),Image.LANCZOS);r,g,b,al=f.split()
        v=ImageChops.lighter(ImageChops.lighter(r,g),b).point(lambda x:min(255,int(70+x*.75)))
        o.paste(Image.merge('RGBA',(v,v,v,al)),(n*F,0))
    p=f'assets/art/mirror231/mw_aura{i}.webp';o.save(p,'WEBP',quality=75,alpha_quality=80,method=6);tot+=os.path.getsize(p);print(p,os.path.getsize(p))
print('total',tot)
