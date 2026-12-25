import subprocess
D=20.6;B=lambda k:2.13+k*.3544
vo=[(1,2.16),(2,4.5),(3,8.45),(4,12.7),(5,15.3),(6,16.7)]
seg=[(2.69,9.0),(3.329,9.0),(3.329,9.0),(3.329,6.2)];X=.03
fx=[(759,2.09,.75,1.45),(1143,2.13,.7,1.4),(1523,2.13,.5,.7),(1492,B(2)-.1,.5,1),(1486,B(6)-.15,.45,1.2)]
fx+=[(1490,B(k)-.05,.4,.6) for k in(10,13,16)]+[(1430,B(k),.3,.4) for k in(11,14,15,17)]
fx+=[(1492,B(k)-.15,.45,.9) for k in(19,21,23,25)]+[(1490,B(k)-.1,.35,.5) for k in(27,28,29)]
fx+=[(1492,B(30)-.1,.5,1),(1490,13.15,.4,.6),(1490,13.8,.4,.6)]+[(1430,13.98+i*.17,.3,.4) for i in range(4)]
fx+=[(1492,B(37)-.1,.5,1),(2350,B(41)-.1,.45,1.6),(3005,B(44),.4,.6),(1485,B(45),.45,.5),(1485,B(46),.45,.5)]
c=['ffmpeg','-y','-v','error','-i','forge.wav']
for n,_ in vo:c+=['-i',f'vo/L{n}.mp3']
for f in fx:c+=['-i',f'sfx/{f[0]}.mp3']
S='aformat=sample_rates=44100:channel_layouts=stereo';N=len(vo);n=len(seg)
g=[f'[0:a]{S},asplit={n+1}[hk0]'+''.join(f'[m{i}]' for i in range(n)),f'[hk0]atrim=0.03:2.15,asetpts=PTS-STARTPTS,volume=2,afade=t=out:st=2.08:d=0.04[hk]']
for i,(a,b) in enumerate(seg):g.append(f'[m{i}]atrim={a}:{b+(X if i<n-1 else 0)},asetpts=PTS-STARTPTS[s{i}]')
p='s0'
for i in range(1,n):g.append(f'[{p}][s{i}]acrossfade=d={X}:c1=tri:c2=tri[q{i}]');p=f'q{i}'
g.append(f'[{p}]volume=.62,adelay=2130:all=1,atrim=0:{D},afade=t=out:st={D-.6}:d=0.6[mu]')
for i,(_,t) in enumerate(vo):g.append(f'[{i+1}:a]{S},adelay={int(t*1000)}:all=1[v{i}]')
g.append(''.join(f'[v{i}]' for i in range(N))+f'amix=inputs={N}:normalize=0,apad=whole_dur={D},volume=1.6,asplit=2[vo][key]')
g.append('[mu][key]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=220[dk]')
for i,(_,t,v,d) in enumerate(fx):g.append(f'[{N+1+i}:a]{S},atrim=0:{d},afade=t=out:st={d*.7}:d={d*.3},volume={v},adelay={int(t*1000)}:all=1[f{i}]')
g.append('[vo][dk][hk]'+''.join(f'[f{i}]' for i in range(len(fx)))+f'amix=inputs={len(fx)+3}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.84:level=disabled[a]')
subprocess.run(c+['-filter_complex',';'.join(g),'-map','[a]','-ar','44100','mix.wav'],check=True)
