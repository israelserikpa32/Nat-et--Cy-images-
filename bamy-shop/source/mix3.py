import subprocess
D=18.4
vo=[('h1',1.4),('c1',4.35),('c2',6.45),('c3',8.35),('c4',11.25),('7',15.0)]
fx=[(1523,1.25,.8,.7),(1143,1.45,.8,1.4),(1492,1.6,.6,1.0)]
fx+=[(1490,t,.28,.6) for t in (2.24,2.95,3.65,4.35,5.05,5.75)]            # passage des modèles
fx+=[(1492,6.15,.6,1.0),(2350,6.4,.5,1.6),(1492,8.1,.6,1.0)]
fx+=[(1430,8.5+i*.37,.35,.4) for i in range(7)]                              # déclic par accessoire
fx+=[(1486,10.9,.5,1.2)]+[(3005,11.2+a,.6,.6) for a in (.55,1.3,2.1,2.7)]
fx+=[(1492,14.4,.6,1.0),(788,14.6,.6,2.0),(3005,15.15,.5,.6),(1430,15.8,.6,.6),(110,17.0,.35,1.4)]
cmd=['ffmpeg','-y','-v','error','-i','mus/113.mp3']
for n,_ in vo: cmd+=['-i',f'{n}.mp3']
for f in fx: cmd+=['-i',f'sfx/{f[0]}.mp3']
cmd+=['-i','hook.wav']
st='aformat=sample_rates=44100:channel_layouts=stereo';N=len(vo)
fc=[f'[{i+1}:a]{st},adelay={int(t*1000)}:all=1[v{i}]' for i,(_,t) in enumerate(vo)]
fc.append(''.join(f'[v{i}]' for i in range(N))+f'amix=inputs={N}:normalize=0,apad=whole_dur={D},volume=1.4,asplit=2[vo][key]')
fc.append(f'[0:a]{st},atrim=0:{D-1.45},volume=0.4,adelay=1450:all=1,afade=t=out:st={D-.8}:d=0.8[mu]')
fc.append('[mu][key]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=250[duck]')
for i,(n,t,v,d) in enumerate(fx): fc.append(f'[{N+1+i}:a]{st},atrim=0:{d},afade=t=out:st={d*.7}:d={d*.3},volume={v},adelay={int(t*1000)}:all=1[f{i}]')
fc.append(f'[{N+1+len(fx)}:a]{st}[hk]')
fc.append('[vo][duck][hk]'+''.join(f'[f{i}]' for i in range(len(fx)))+f'amix=inputs={len(fx)+3}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11[a]')
subprocess.run(cmd+['-filter_complex',';'.join(fc),'-map','[a]','-ar','44100','mix.wav'],check=True)
