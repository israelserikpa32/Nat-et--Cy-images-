import subprocess
D=23.5
vo=[1.55,3.9,6.85,8.35,10.8,18.0,20.0]
fx=[(1492,2.35,.7,1.5),(1430,5.25,.9,.8),(2350,6.65,.55,1.6),(1490,9.0,.7,1.2)]
fx+=[(3005,9.3+x,.45,.6) for x in (0,.9,1.5,3.6,4.3,5.0,5.55)]
fx+=[(1486,15.55,.7,1.6),(788,16.4,.7,2.0),(110,19.3,.45,2.0)]
fx=[(1523,1.27,.9,1.2),(1143,1.47,.8,1.6)]+[(n,t+1.5,g,d) for n,t,g,d in fx]
cmd=['ffmpeg','-y','-v','error','-i','mus/113.mp3']
for i in range(1,8): cmd+=['-i',f'{i}.mp3']
for f in fx: cmd+=['-i',f'sfx/{f[0]}.mp3']
fc=[];st='aformat=sample_rates=44100:channel_layouts=stereo'
for i,t in enumerate(vo): fc.append(f'[{i+1}:a]{st},adelay={int(t*1000)}:all=1[v{i}]')
fc.append(''.join(f'[v{i}]' for i in range(7))+f'amix=inputs=7:normalize=0,apad=whole_dur={D},volume=1.3,asplit=2[vo][key]')
fc.append(f'[0:a]{st},atrim=0:{D-1.3},volume=0.35,adelay=1300:all=1,afade=t=out:st={D-1.2}:d=1.2[mu]')
fc.append('[mu][key]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=300[duck]')
cmd+=['-i','hook.wav']
fc.append(f'[{8+len(fx)}:a]{st}[hk]')
for i,(n,t,g,d) in enumerate(fx): fc.append(f'[{8+i}:a]{st},atrim=0:{d},afade=t=out:st={d*.7}:d={d*.3},volume={g},adelay={int(t*1000)}:all=1[f{i}]')
fc.append('[vo][duck]'+''.join(f'[f{i}]' for i in range(len(fx)))+'[hk]'+f'amix=inputs={len(fx)+3}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11[a]')
subprocess.run(cmd+['-filter_complex',';'.join(fc),'-map','[a]','-ar','44100','mix.wav'],check=True)
