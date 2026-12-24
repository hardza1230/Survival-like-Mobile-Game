"""Kinetic promo editor: python3 edit2.py boss|grow out.mp4 [--sheet]  (footage in out/<id>/%04d.jpg + pos.json)"""
import sys,json,os,subprocess,math,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
R='/home/user/Survival-like-Mobile-Game/';W,H,FPS=1080,1920,30;FONT=[p for p in(R+'assets/fonts/NunitoUI-Bold.ttf',)][0] if os.path.exists(R+'assets/fonts/NunitoUI-Bold.ttf') else sys.exit('font')
rng=np.random.default_rng(7);GOLD=(255,215,106)
def text(lines,size=150,col=(255,255,255),accent=GOLD,bar=None):
    """lines: (string, size factor, 'w'|'g')"""
    im=Image.new('RGBA',(W,900));d=ImageDraw.Draw(im);y=30
    for s,k,c in lines:
        fs=int(size*k);f=ImageFont.truetype(FONT,fs)
        while d.textlength(s,font=f)>W-110: fs-=4;f=ImageFont.truetype(FONT,fs)
        w=d.textlength(s,font=f);x=(W-w)/2;sw=max(5,fs//11)
        if bar: 
            d.polygon([(x-60,y+fs*.12),(x+w+80,y-fs*.02),(x+w+60,y+fs*1.3),(x-80,y+fs*1.42)],fill=bar)
        d.text((x+sw*.6,y+sw*1.1),s,font=f,fill=(0,0,0,150),stroke_width=sw,stroke_fill=(0,0,0,150));d.text((x,y),s,font=f,fill=accent if c=='g' else col,stroke_width=sw,stroke_fill=(26,12,34));y+=int(fs*1.22)
    a=np.array(im)[:y+40].astype(np.float32);return a
def put(fr,t,cy,scale=1,alpha=1,dx=0,dy=0):
    h,w=t.shape[:2];M=np.float32([[scale,0,W/2-w/2*scale+dx],[0,scale,cy-h/2*scale+dy]]);o=cv2.warpAffine(t,M,(W,H),flags=cv2.INTER_LINEAR);a=o[...,3:]/255*alpha;return fr*(1-a)+o[...,2::-1]*a
yy,xx=np.mgrid[0:H,0:W];VIG=(1-.5*np.clip(((xx/W-.5)**2*1.5+(yy/H-.5)**2*1.5)*2-.28,0,1))[...,None].astype(np.float32)
class Shot:
    def __init__(s,b,n,src,at=0,sp=1,z=(1.5,1.7),f='m',tx=None,ty=1610,punch=(),fx='cut',br=1.12): s.__dict__.update(b=b,n=n,src=src,at=at,sp=sp,z=z,f=f,tx=tx,ty=ty,punch=punch,fx=fx,br=br);s.pos=None
    def load(s):
        d='out/'+s.src;s.files=sorted(x for x in os.listdir(d) if x.endswith('.jpg'));p=d+'/pos.json'
        if os.path.exists(p):
            P=json.load(open(p));T=[]
            for q in P:
                a,b=q['p'],q['b'];g={'p':a,'b':b or a,'m':None}.get(s.f) if isinstance(s.f,str) else None
                if s.f=='pb' and a and b: g=[a[0]*.35+b[0]*.65,a[1]*.35+b[1]*.65]
                T.append(g[:2] if g else [W/2,H/2])
            T=np.float32(T);k=9;s.pos=np.stack([np.convolve(np.pad(T[:,i],k,'edge'),np.ones(2*k+1)/(2*k+1),'valid') for i in(0,1)],1)
        s.txt=text(*s.tx) if s.tx else None
    def frame(s,i,N):
        j=s.at+i*s.sp;j=min(max(j,0),len(s.files)-1);a=int(j);fr=cv2.imread(f'out/{s.src}/{s.files[a]}').astype(np.float32);u=j-a
        if s.sp<1 and u>.05 and a+1<len(s.files): fr=fr*(1-u)+cv2.imread(f'out/{s.src}/{s.files[a+1]}').astype(np.float32)*u
        t=i/max(1,N-1);z=s.z[0]+(s.z[1]-s.z[0])*t+.28*math.exp(-i/2.6)*(s.fx!='soft')
        for q in s.punch:
            if i>=q: z+=.12*math.exp(-(i-q)/3)
        x,y=(s.pos[min(a,len(s.pos)-1)] if s.pos is not None else (W/2,H/2)) if isinstance(s.f,str) else s.f
        sh=(16*math.exp(-i/3.2) if s.fx!='soft' else 0)+sum(12*math.exp(-(i-q)/3) for q in s.punch if i>=q);x+=rng.normal(0,sh/2.2);y+=rng.normal(0,sh/2.2)
        w,h=W/z,H/z;x0=min(max(x-w/2,0),W-w);y0=min(max(y-h/2,0),H-h);fr=cv2.warpAffine(fr,np.float32([[z,0,-x0*z],[0,z,-y0*z]]),(W,H),flags=cv2.INTER_CUBIC)
        if s.fx!='soft' and i<4: k=[16,9,5,2][i];fr[...,2]=np.roll(fr[...,2],k,1);fr[...,0]=np.roll(fr[...,0],-k,1)
        g=fr.mean(2,keepdims=True);fr=(g+(fr-g)*1.16-118)*1.1+118;fr=np.clip(fr*s.br,0,255)*VIG
        if s.fx!='soft' and i<3: fr+=np.float32([150,70,25][i])
        if s.fx=='soft': fr*=min(1,.35+i/6)
        if s.txt is not None:
            k=1+.75*math.exp(-i/1.5);al=min(1,(i+1)/2.5)
            fr=put(fr,s.txt,s.ty,k*(1+.03*t),al,rng.normal(0,5*math.exp(-i/3)),0)
        return np.clip(fr,0,255).astype(np.uint8)
def end(i,N,l1,l2,bg):
    fr=bg.astype(np.float32)*.42;L=end.logo;k=1+.6*math.exp(-i/2.2)+.012*math.sin(i/14);fr=put(fr*VIG,L,760,k,min(1,(i+1)/3))
    if i>8: fr=put(fr,l1,1170,1+.5*math.exp(-(i-8)/1.6),min(1,(i-7)/3))
    if i>20: fr=put(fr,l2,1370,1+.035*math.sin((i-20)/5),min(1,(i-19)/5))
    if i<3: fr+=[170,80,30][i]
    return np.clip(fr,0,255).astype(np.uint8)
lg=Image.open(R+'assets/art/hub_reference/logo.webp').convert('RGBA');lg=lg.resize((900,round(900*lg.height/lg.width)),Image.LANCZOS);end.logo=np.array(lg).astype(np.float32)
B=lambda n,name:([(f'BOSS {n:02d}',.55,'g'),(name,1,'w')],118)
def PL():
    k=sys.argv[1]
    if k=='boss': return dict(bpm=140,ph=.383,end=([('Can you beat them all?',1,'w')],96),bg=('b05',60),shots=[
      Shot(0,5.8,'b05',52,.55,(1.9,2.5),'b',([('15',2.1,'g'),('GIANT BOSSES',1,'w')],160),1500),
      Shot(5.8,3.2,'g_momo_1',4,.6,(2.4,3.3),'p',([('1 TINY MOCHI',1,'w')],150),1420,fx='soft'),
      Shot(9,4,'b03',62,1,(1.35,1.6),'pb',B(3,'MR. GRIDDLE'),punch=(26,)),
      Shot(13,4,'b04',46,1,(1.3,1.5),'b',B(4,'ICE CREAM GOLEM'),punch=(26,)),
      Shot(17,4,'b08',40,1,(1.3,1.5),'b',B(8,'HORNET QUEEN'),punch=(26,)),
      Shot(21,3,'b12',66,1,(1.6,1.8),'b',B(12,'THE HOLLOW BLOOM')),
      Shot(24,3,'b13',44,1,(1.5,1.7),'b',B(13,'THE GLASS GARDENER')),
      Shot(27,3,'b11',58,1,(1.5,1.8),'b',B(11,'HARVEST COLOSSUS')),
      Shot(30,4,'b15',58,1,(1.4,1.7),'b',B(15,'THE FIRST PLANTER'),punch=(26,)),
      Shot(34,3,'b13',6,1,(1.5,1.8),'p',([('DASH.',1,'w')],190)),
      Shot(37,3,'g_mint_8',2,1,(1.3,1.5),'m',([('DODGE.',1,'w')],190)),
      Shot(40,4,'g_mint_12',20,1,(1.5,1.9),'m',([('DESTROY.',1,'g')],200),punch=(13,)),
      Shot(44,2,'f_taro',2,1,(1.3,1.5),'p'),Shot(46,2,'f_momo',8,1,(1.3,1.5),'p'),Shot(48,2,'f_yuzu',4,1,(1.3,1.5),'p'),Shot(50,2,'g_mint_16',40,1,(1.2,1.4),'m'),
      Shot(52,4,'g_momo_20',30,.8,(1.5,2.0),'m',([('YOUR BUILD. YOUR WAY.',1,'w')],120),punch=(18,)),
      ],stop=57)
    return dict(bpm=109,ph=.128,end=([('How far can YOU go?',1,'w')],100),bg=('f_mint',40),shots=[
      Shot(0,3,'g_mint_1',0,1,(2.3,2.7),'p',([('LV 1',1,'w'),('ALONE.',.6,'g')],230),1450,fx='soft'),
      Shot(3,4,'g_mint_4',0,1,(1.7,1.9),'p',([('LV 4',1,'w')],230),1450,punch=(18,)),
      Shot(7,3,'old_lv',8,1,(1.02,1.12),'m',([('PICK YOUR POWER',1,'g')],120),1690,br=1.05),
      Shot(10,4,'g_mint_8',0,1,(1.35,1.55),'m',([('LV 8',1,'w')],230),1500,punch=(33,)),
      Shot(14,4,'g_mint_12',10,1,(1.5,1.8),'m',([('LV 12',1,'w')],230),1500,punch=(33,)),
      Shot(18,4,'g_mint_16',30,1,(1.2,1.35),'m',([('LV 16',1,'w')],230),1560),
      Shot(22,6,'f_mint',0,1,(1.15,1.45),'m',([('UNSTOPPABLE',1,'g')],170),1500,punch=(33,66)),
      Shot(28,2,'f_taro',10,1,(1.25,1.4),'p',([('TARO',1,'w')],170),1600),Shot(30,2,'f_momo',10,1,(1.25,1.4),'p',([('STRAWBERRY',1,'w')],150),1600),
      Shot(32,2,'f_yuzu',10,1,(1.25,1.4),'p',([('YUZU',1,'w')],170),1600),Shot(34,2,'g_ses_4',4,1,(1.4,1.6),'p',([('SESAME',1,'w')],170),1600),
      Shot(36,6,'f_mint',60,.7,(1.2,1.6),'m',([('6 HEROES',1,'w'),('15 BUILDS',1,'g')],160),1480,punch=(33,66)),
      Shot(42,4,'b05',50,.9,(1.5,2.0),'b',([('BRING IT ON.',1,'w')],150),1500,punch=(33,)),
      ],stop=46.5)
if __name__=='__main__':
    P=PL();spb=60/P['bpm']*FPS;f0=lambda b:0 if b==0 else round(P['ph']*FPS+b*spb);N=900;S=P['shots']
    miss={s.src for s in S if not os.path.isdir('out/'+s.src) or not any(x.endswith('.jpg') for x in os.listdir('out/'+s.src))};print('missing',miss)
    if miss and '--draft' not in sys.argv: sys.exit(1)
    S=[s for s in S if s.src not in miss];[s.load() for s in S];E=f0(P['stop']);cuts=[(f0(s.b),min(f0(s.b+s.n),E),s) for s in S];print('cuts',[c[0] for c in cuts],'end',E)
    json.dump(dict(cuts=[c[0] for c in cuts],end=E,punch=[c[0]+q for c in cuts for q in c[2].punch if q<c[1]-c[0]]),open(sys.argv[1]+'.json','w'))
    if '--sheet' in sys.argv:
        im=np.zeros((2*480+0,0,3),np.uint8);T=[]
        for a,b,s in cuts: T+=[cv2.resize(s.frame(q,b-a),(180,320)) for q in(5,int((b-a)*.55))]
        while len(T)%14: T.append(np.zeros((320,180,3),np.uint8))
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(T[i:i+14]) for i in range(0,len(T),14)]));sys.exit()
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',sys.argv[2]],stdin=subprocess.PIPE)
    l1=text(*P['end']);l2=text([('Coming soon to Android',1,'g')],70);last=None
    for a,b,s in cuts:
        for i in range(b-a): ff.stdin.write(s.frame(i,b-a).tobytes())
    d,j=P['bg'];fs=sorted(x for x in os.listdir('out/'+d) if x.endswith('.jpg'))
    for i in range(N-E):
        bg=cv2.GaussianBlur(cv2.imread(f'out/{d}/{fs[min(len(fs)-1,j+i//2)]}'),(0,0),9);ff.stdin.write(end(i,N-E,l1,l2,bg).tobytes())
    ff.stdin.close();ff.wait()
