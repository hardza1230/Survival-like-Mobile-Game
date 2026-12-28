#!/usr/bin/env python3
# v8.3.249 เจ้าของ 28 ธ.ค.: เพลงบอสที่ส่งมา 15 เพลง → ช่วงที่ดังแน่นที่สุด 75–100 วิ ต่อเพลง วนไม่สะดุด (จุดวน = ช่วงที่เสียงเหมือนกันที่สุด + crossfade 0.35 วิ)
# ใช้: python3 scripts/pack-boss-pool.py [ชื่อ …] · ความดังเท่าเพลงบอสเดิม · MP3 128k (เพลงบอสคุณภาพสูง v8.3.100)
import subprocess,sys,os,glob,re,json
import numpy as np
SR=44100; SRC='assets/incoming/boss_pool_dec28'; OUT='assets/audio/bgm/boss_pool'; LUFS=-14.0
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
def bands(m,hop,n=2048):   # log พลังงาน 32 แถบเสียงต่อเฟรม
    w=np.hanning(n); k=(len(m)-n)//hop; e=np.unique(np.geomspace(2,n//2,33).astype(int)); o=np.empty((k,len(e)-1),np.float32)
    for i in range(k): p=np.abs(np.fft.rfft(m[i*hop:i*hop+n]*w)); o[i]=[p[a:b].mean() for a,b in zip(e[:-1],e[1:])]
    return np.log1p(20*o)
def lufs(f):
    t=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1])
def one(f):
    name=os.path.splitext(os.path.basename(f))[0]; x=pcm(f); m=x.mean(1); hop=1024; B=bands(m,hop); fps=SR/hop; T=len(B)
    e=np.convolve(B.mean(1),np.ones(int(4*fps))/int(4*fps),'same'); on=np.maximum(0,np.diff(B,axis=0,prepend=B[:1])).sum(1)
    C=B-B.mean(0); C/=np.linalg.norm(C,axis=1,keepdims=True)+1e-6; W=int(3*fps); best=None; cs=np.concatenate([[0],np.cumsum(e)])
    starts=[i for i in range(int(3*fps),T-int(78*fps)-W) if on[i]==on[max(0,i-20):i+21].max()]   # จังหวะตกแรงสุดในรอบครึ่งวินาที
    lo,hi=int(75*fps),int(100*fps); mean=e.mean()
    for i in starts:
        L=np.arange(lo,min(hi,T-W-i)); sim=np.convolve
        A=C[i:i+W]; idx=i+L
        s=np.zeros(len(L));
        for q in range(0,W,3): s+=C[idx+q]@A[q]
        s/=len(range(0,W,3)); en=(cs[idx]-cs[i])/L; score=s+1.2*(en/mean-1)
        j=int(score.argmax())
        if best is None or score[j]>best[0]: best=(float(score[j]),i,int(idx[j]),float(s[j]),float(en[j]/mean))
    if best is None: raise SystemExit(name+' too short')
    _,a,b,s,en=best; a*=hop; b*=hop
    # ละเอียดระดับ sample: เลื่อน b ให้คลื่นตรงกับ a
    r=m[a:a+8192]; q=m[b-1024:b+1024+8192]; cc=np.correlate(q,r,'valid'); b=b-1024+int(cc.argmax())
    X=int(.35*SR); y=x[a:b].copy(); t=np.linspace(0,1,X)[:,None]; y[-X:]=y[-X:]*np.cos(t*np.pi/2)+x[a-X:a]*np.sin(t*np.pi/2) if s<.55 else y[-X:]*(1-t)+x[a-X:a]*t
    tmp=f'/tmp/claude-0/s/976907561696/scratchpad/{name}.wav' if os.path.isdir('/tmp/claude-0/s/976907561696/scratchpad') else f'/tmp/{name}.wav'
    enc=lambda g,dst: subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-map_metadata','-1','-af',f'volume={g:.2f}dB,alimiter=limit=0.95:level=false']+(['-c:a','pcm_s16le'] if dst.endswith('.wav') else ['-c:a','libmp3lame','-b:a','128k'])+[dst],input=y.astype(np.float32).tobytes(),check=True)
    enc(0,tmp); g=LUFS-lufs(tmp); os.remove(tmp); dst=f'{OUT}/{name}.mp3'; enc(g,dst)
    print(json.dumps({'name':name,'from':round(a/SR,1),'len':round((b-a)/SR,1),'match':round(s,2),'energy':round(en,2),'gain':round(g,1),'lufs':lufs(dst),'kb':os.path.getsize(dst)//1024}),flush=True)
if __name__=='__main__':
    for n in sys.argv[1:] or sorted(os.path.splitext(os.path.basename(f))[0] for f in glob.glob(SRC+'/*.mp3')): one(f'{SRC}/{n}.mp3')
