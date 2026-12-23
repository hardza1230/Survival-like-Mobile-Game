A=/home/user/Survival-like-Mobile-Game/assets/audio
python3 edit.py && ffmpeg -v error -y -f concat -i list.txt -c copy silent.mp4
# starts (s): lv 5.17 · pick 7.3 · mint 8.17 · cocoa 10.5 · bosses 14.33 · taro 21.67 · end 26.33
ffmpeg -v error -y -i silent.mp4 -ss 14 -t 30 -i $A/bgm/skyfire_pursuit.mp3 -i $A/sfx/a31/sfx_a31_levelup.mp3 -i $A/sfx/a27/sfx_a27_pick_reveal.mp3 -i $A/sfx/build_paths/mint_glacier_bloom.mp3 -i $A/sfx/event_refresh/boss_warn.mp3 -i $A/sfx/a31/sfx_a31_levelup_alt.mp3 -filter_complex "
[1]aresample=48000,aformat=channel_layouts=stereo,afade=in:d=0.15,afade=out:st=28.3:d=1.7[m];
[2]aresample=48000,aformat=channel_layouts=stereo,volume=.8,adelay=5500:all=1[a];[3]aresample=48000,aformat=channel_layouts=stereo,volume=.7,adelay=7550:all=1[b];
[4]aresample=48000,aformat=channel_layouts=stereo,volume=.8,adelay=8500:all=1[c];[5]aresample=48000,aformat=channel_layouts=stereo,volume=.9,adelay=14650:all=1[d];[6]aresample=48000,aformat=channel_layouts=stereo,volume=.8,adelay=26300:all=1[e];
[m][a][b][c][d][e]amix=inputs=6:normalize=0:duration=first,atrim=0:30,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[x]" -map 0:v -map "[x]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -t 30 -movflags +faststart MochiMayhem_Promo_30s.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -show_entries format=size,duration -of compact MochiMayhem_Promo_30s.mp4
ffmpeg -v info -i MochiMayhem_Promo_30s.mp4 -af ebur128=peak=true -vf blackdetect=d=0.1 -f null - 2>&1 | grep -E "I:  |Peak:|black_start" | tail -4
ffmpeg -v error -y -i silent.mp4 -vf "fps=2/3,scale=190:-1,tile=10x2" -frames:v 1 final.jpg
