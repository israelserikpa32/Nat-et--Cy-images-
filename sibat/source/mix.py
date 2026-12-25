import subprocess,numpy as np
D=23.4;M='mus/622.mp3'
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-t','60','-i',M,'-ac','1','-ar','11025','-f','f32le','-'],capture_output=True).stdout,np.float32)
h=64;n=len(a)//h;e=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1));on=np.maximum(np.diff(e),0);fr=11025/h
# temps et phase des battements
per=max(np.arange(fr*60/139,fr*60/133,.05),key=lambda p:max(sum(on[int(k)] for k in np.arange(o,len(on),p)) for o in range(0,int(p),3)))
ph=max(range(int(per)),key=lambda o:sum(on[int(k)] for k in np.arange(o,len(on),per)))
beat=per/fr;off=(ph/fr-3.7)%(beat*4);print('bpm',60/beat,'offset',off)
vo=[(1,4.68),(2,6.2),(3,9.5),(4,13.2),(5,16.15),(6,19.75)]
fx=[('1492.mp3',1.75,.35,.9),('1490.mp3',3.0,.7,.6),('759.mp3',3.68,.8,1.45),('1143.mp3',3.7,.8,1.4),('1523.mp3',3.72,.5,.7),('1492.mp3',4.1,.55,1),
('sfx_bouncy.wav',4.58,.9,.65),('sfx_bouncy.wav',5.38,.6,.65),('1490.mp3',5.82,.4,.6),('sfx_slide_up.wav',6.0,.9,.85)]+[('1430.mp3',6.4+i*.3,.3,.3) for i in range(6)]+[('1490.mp3',9.12,.4,.6),('sfx_slide_left.wav',9.3,.9,.8),('759.mp3',10.5,.65,.8),('1490.mp3',12.42,.4,.6),
('1492.mp3',12.8,.35,1),('sfx_blur_reveal.wav',13.05,.8,1.2),('1490.mp3',15.72,.4,.6),('sfx_flicker.wav',15.98,.9,.55),('sfx_flicker.wav',16.33,.7,.55),('sfx_blur_fade.wav',17.4,.7,.65),('1490.mp3',18.9,.45,.6),('sfx_random.wav',20.5,.6,1.0),('1486.mp3',21.2,.4,1.0)]
c=['ffmpeg','-y','-v','error']
for i,_ in vo:c+=['-i',f'vo/S{i}.mp3']
for f in fx:c+=['-i','sfx/'+f[0]]
c+=['-ss',str(off),'-i',M];S='aformat=sample_rates=44100:channel_layouts=stereo';N=len(vo)
g=[f"[{N+len(fx)}:a]{S},atrim=0:{D},volume='if(lt(t,3.68),0.28,0.5)':eval=frame,afade=t=in:d=0.3,afade=t=out:st={D-1.2}:d=1.2[mu]"]
for i,(_,t) in enumerate(vo):g.append(f'[{i}:a]{S},adelay={int(t*1000)}:all=1[v{i}]')
g.append(''.join(f'[v{i}]' for i in range(N))+f'amix=inputs={N}:normalize=0,apad=whole_dur={D},volume=1.7,asplit=2[vo][key]')
g.append('[mu][key]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=220[dk]')
for i,(_,t,v,d) in enumerate(fx):g.append(f'[{N+i}:a]{S},atrim=0:{d},afade=t=out:st={d*.7}:d={d*.3},volume={v},adelay={int(t*1000)}:all=1[f{i}]')
g.append('[vo][dk]'+''.join(f'[f{i}]' for i in range(len(fx)))+f'amix=inputs={len(fx)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1dB,alimiter=limit=0.6:level=disabled[a]')
subprocess.run(c+['-filter_complex',';'.join(g),'-map','[a]','-ar','44100','mix.wav'],check=True)
