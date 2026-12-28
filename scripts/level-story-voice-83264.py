#!/usr/bin/env python3
"""v8.3.264 owner: the hold and swipe lines of the opening were 8-9 dB quieter than the rest, and shot 3 spoke shot 4's caption.
Raises quiet story lines to the level of their own scene (from the delivered masters) and splits vo_story_s00_3 at its pause into 3a / 3b.
Same recordings, no new audio. Output: 32k mono 24 kHz MP3 (voice packing standard)."""
import glob, re, subprocess
OUT='assets/audio/acting/'
def lufs(p,af=''):
    t=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af',af+'ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',t)[-1])
def dur(p): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
def pack(src,dst,af): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',af,'-ac','1','-ar','24000','-b:a','32k','-map_metadata','-1',dst],check=True)
LIFT={'s00_7':-17.2,'s00_8':-17.2,'s06_2':-21.7,'s07_2':-21.7,'s08_2':-21.3,'s09_2':-21.3,'s15_1':-16.8,'s16_3':-21.6,'s16_8':-21.6}   # target = the other lines of the same scene
if __name__=='__main__':
    for k,want in LIFT.items():
        key='vo_story_'+k; ship=OUT+key+'.mp3'; now=lufs(ship)[0]
        if abs(now-want)<1 and lufs(ship)[1]<=-1: print(key,'already',now); continue
        c=[p for p in glob.glob(f'assets/incoming/**/{key}.mp3',recursive=True) if '/takes/' not in p and '/originals/' not in p and abs(dur(p)-dur(ship))<.12]
        c.sort(key=lambda p:abs(lufs(p)[0]-now)); src=c[0] if c else ship; g=want-lufs(src)[0]
        for _ in range(3):   # the limiter eats a little loudness, so correct the gain
            pack(src,'/tmp/lv.mp3',f'volume={g:.2f}dB,alimiter=limit=0.74:attack=2:release=60:level=false'); g+=want-lufs('/tmp/lv.mp3')[0]
        subprocess.run(['cp','/tmp/lv.mp3',ship],check=True); print(key,now,'->',*lufs(ship),'from',src)
    a='assets/incoming/audio_a28/vo_story_s00_3.mp3'
    pack(a,OUT+'vo_story_s00_3a.mp3','atrim=0:2.86,afade=t=out:st=2.76:d=0.1'); pack(a,OUT+'vo_story_s00_3b.mp3','atrim=start=2.80,asetpts=PTS-STARTPTS,afade=t=in:d=0.06')
    for x in '3a','3b': p=OUT+f'vo_story_s00_{x}.mp3'; print(x,round(dur(p)*1000),*lufs(p))
