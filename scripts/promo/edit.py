
import subprocess,sys
from concurrent.futures import ThreadPoolExecutor
Z='675:1200'
# id, first frame, frames, crop (None = full), top caption, name
T=[('k_momo',10,120,Z+':230:380','c1',None),('k_taro',75,45,Z+':200:480','c1',None),
('lv',4,90,None,'c2',None),
('k_mint',42,70,Z+':200:330','c3','n_mint'),('k_cocoa',4,55,Z+':180:330','c3','n_cocoa'),('k_yuzu',55,60,Z+':190:270',None,'n_yuzu'),
('k_b2',54,95,Z+':60:330','c4',None),('k_b9',60,60,Z+':240:350','c4',None),('k_b4',125,55,Z+':0:130','c4',None),
('k_taro',8,60,Z+':200:360','c5','n_taro'),('k_ses',5,80,Z+':150:370','c5','n_sesame'),
('lobby',0,110,None,'end',None)]
print(sum(t[2] for t in T),'frames')
def seg(i):
    d,a,n,crop,cap,nm=T[i]; first=i==0 or T[i-1][4]!=cap
    cmd=['ffmpeg','-v','error','-y','-framerate','30','-start_number',str(a),'-i',f'out/{d}/%04d.jpg']
    f=('[0]'+(f'crop={crop},scale=1080:1920:flags=lanczos,' if crop else '')+(''if d in('lobby','lv') else 'eq=brightness=0.05:contrast=1.06:saturation=1.14,')+'tpad=stop_mode=clone:stop_duration=2,setsar=1[v0]'); k=1; last='v0'
    for c in (cap,nm):
        if not c: continue
        cmd+=['-loop','1','-framerate','30','-i',f'cards/{c}.png']
        pop=c!='end' and (first or c==nm)
        f+=f';[{k}]format=rgba'+(',fade=in:st=0:d=0.13:alpha=1' if (first or c==nm) else '')+f'[c{k}];[{last}][c{k}]overlay=0:'+("'-70*pow(max(0,1-t/0.2),2)'" if pop else '0')+f'[v{k}]'; last=f'v{k}'; k+=1
    cmd+=['-filter_complex',f,'-map',f'[{last}]','-frames:v',str(n),'-r','30','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',f'seg{i:02d}.mp4']
    subprocess.run(cmd,check=True)
with ThreadPoolExecutor(2) as ex: list(ex.map(seg,range(len(T))))
open('list.txt','w').write(''.join(f"file 'seg{i:02d}.mp4'\n" for i in range(len(T))))
