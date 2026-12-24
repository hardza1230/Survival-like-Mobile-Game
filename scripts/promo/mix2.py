import json,subprocess,sys
A='/home/user/Survival-like-Mobile-Game/assets/audio/';k=sys.argv[1];out=sys.argv[2];J=json.load(open(k+'.json'))
mus,ss=(A+'bgm/gates_of_the_calamity.mp3',160) if k=='boss' else (A+'bgm/skyfall_sprint.mp3',60)
C=[c/30 for c in J['cuts']];ev=[(A+'sfx/a27/sfx_a27_cine_whoosh_%d.mp3'%(1+i%2),max(0,t-.12),.38) for i,t in enumerate(C) if i]
if k=='boss': ev+=[(A+'sfx/event_refresh/boss_warn.mp3',C[2],.7),(A+'sfx/build_paths/mint_glacier_bloom.mp3',C[11],.7)]
else: ev+=[(A+'sfx/a31/sfx_a31_levelup.mp3',t,.7) for t in(C[1],C[3],C[4],C[5])]+[(A+'sfx/a27/sfx_a27_pick_reveal.mp3',C[2],.7),(A+'sfx/build_paths/mint_glacier_bloom.mp3',C[6],.7),(A+'sfx/event_refresh/boss_warn.mp3',C[-1],.6)]
ev.append((A+'sfx/a31/sfx_a31_levelup_alt.mp3',J['end']/30,.8))
cmd=['ffmpeg','-v','error','-y','-i',k+'_v.mp4','-ss',str(ss),'-t','30','-i',mus];f='[1]aresample=48000,aformat=channel_layouts=stereo,afade=in:d=0.05,afade=out:st=28:d=2[m];'
for i,(p,t,v) in enumerate(ev): cmd+=['-i',p];f+=f'[{i+2}]aresample=48000,aformat=channel_layouts=stereo,volume={v},adelay={int(t*1000)}:all=1[e{i}];'
f+='[m]'+''.join(f'[e{i}]' for i in range(len(ev)))+f'amix=inputs={len(ev)+1}:normalize=0:duration=first,atrim=0:30,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[x]'
subprocess.check_call(cmd+['-filter_complex',f,'-map','0:v','-map','[x]','-c:v','libx264','-preset','veryfast','-crf','22','-maxrate','10M','-bufsize','20M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t','30','-movflags','+faststart',out])
