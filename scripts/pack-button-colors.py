"""UX fix 23: recolour existing button art to the one colour rule (gold = continue, green = confirm, purple = secondary, red = leave).
Only fills in the given hue range change; gold frames stay. Reads the art from git (before the change) so a rerun gives the same files."""
import colorsys,io,subprocess
from PIL import Image
SRC='15354cfa'
def recolour(src,dst,lo,hi,hue,sat=1.0,val=1.0,floor=0.0,quality=80):
    im=Image.open(io.BytesIO(subprocess.check_output(['git','show',f'{SRC}:{src}']))).convert('RGBA');px=im.load();cache={}
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if not a: continue
            k=(r,g,b)
            if k not in cache:
                h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
                cache[k]=tuple(round(c*255) for c in colorsys.hsv_to_rgb(hue,min(1,s*sat),min(1,max(v,0)*val+floor))) if lo<=h<=hi and s>.08 else k
            px[x,y]=cache[k]+(a,)
    im.save(dst,'WEBP',quality=quality,alpha_quality=85,method=6);print(dst,im.size)
A='assets/art/'
recolour(A+'journal/jr_btn_secondary.webp',A+'journal/jr_btn_alt.webp',.20,.55,.76,1.0,1.25)
recolour(A+'pause/pause_btn_resume.webp',A+'pause/pause_btn_go.webp',.35,.58,.115,1.05,1.0)
recolour(A+'pause/pause_btn_quit.webp',A+'pause/pause_btn_leave.webp',.70,.90,.985,1.35,1.5,.10)
