"""Voix montee + musique et bruitages Mixkit. usage : python3 mix.py voix.wav sortie.wav"""
import sys,subprocess as sp,numpy as np,wave
SR=44100;D=30.6;L=int(D*SR);MK='mixkit/'
def st(f,ch=2):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
v=st(sys.argv[1],1)[:,0];vo=np.zeros(L);vo[:len(v)]=v[:L];tt=np.arange(L)/SR
# le demarrage fort du morceau (13,85 s) tombe sur "Mais depuis" (8,067 s)
i=int((13.85-8.067)*SR);mus=st(MK+'musique-126-trap-electro-vibes.mp3')[i:i+L]
mus=mus*np.interp(tt,[0,8.0,8.067],[2.3,1.25,1])[:,None]
mus*=np.interp(tt,[7.74,7.78,8.03,8.067],[1,.12,.12,1])[:,None]        # respiration sur "marre", puis explosion
mus*=np.interp(tt,[27.3,27.4],[1,1.25])[:,None]
fx=np.zeros((L,2))
def S(f,t,g,d=1.2,av=.6):
    x=st(MK+f'sfx-{f}.mp3');e=np.convolve(np.abs(x).mean(1),np.ones(400)/400,'same');k=int(e.argmax());x/=np.abs(x).max()+1e-9
    i0=max(0,k-int(av*SR),k-int(t*SR));x=x[i0:k+int(d*SR)].copy();n=min(len(x),int(.12*SR));x[-n:]*=np.linspace(1,0,n)[:,None];q=int(t*SR)-(k-i0);x=x[:L-q];fx[q:q+len(x)]+=x*g
S(2151,.03,.75);S(3208,.05,.4)                                            # accroche
for t,f,g in((1.15,166,.35),(2.36,1490,.5),(4.12,3115,.5),(5.6,1490,.6),(11,1490,.6),(13.05,1143,.5),(15.12,166,.45),(17.13,3115,.5),(17.85,1490,.4),(20.33,1490,.6),(21.95,166,.35),(26.1,1490,.55),(27.33,3115,.5)):S(f,t,g)
for t,g in((2.92,.55),(3.56,.6),(7.74,.75),(8.08,.8),(9.4,.4),(18.0,.4),(22.92,.7),(25.55,.4),(27.36,.75)):S(2151,t,g)
S(790,8.05,.5,.1,1.6);S(790,27.33,.35,.1,1.2);S(2951,3.55,.35,.5);S(2595,22.95,.5,.5);S(2902,8.1,.4,1.6);S(2902,27.38,.45,2)
for t in(4.32,4.72,5.1,6.02,11.92,12.22,17.45,19.02,19.92,23.32,25.15,25.58):S(2364,t,.38)
for t in(4.54,4.94,5.32,19.32):S(2568,t,.45)
for j in range(6):S(2358,14.47+.07*j,.3);S(2358,15.14+.05*j,.2);S(2358,27.6+.05*j,.22)
S(772,10.58,.45);S(772,20.02,.4);S(772,26.95,.45);S(2356,28.2,.5)
vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
k=np.minimum(1,np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'))/.05);A=np.exp(-32/(SR*.13));du=np.zeros(L);y=0.
for i in range(0,L,32):x=k[i];y=x if x>y else y*A+x*(1-A);du[i:i+32]=y
du=np.convolve(du,np.ones(1500)/1500,'same');ac=du>.8;B=.42
mus*=(1-B*du)[:,None];mus*=.17*1.15/10**(10.5/20)/mus[ac&(tt>8.1)].mean(1).std();fx*=(1-.35*du)[:,None]
f=lambda a,m:20*np.log10(a[m].std()+1e-9)
for a,b in((0,8),(8.1,27.3)):m=ac&(tt>a)&(tt<b);print('voix/musique %.1f dB, voix/bruitages %.1f dB'%(f(vo*1.15,m)-f(mus.mean(1),m),f(vo*1.15,m)-f(fx.mean(1)*.5,m)))
o=(mus+fx*.5+vo[:,None]*1.15)*np.interp(tt,[0,.002,29.9,30.55],[0,1,1,0])[:,None];o=np.tanh(o*1.1)
w=wave.open('/tmp/mix-brut.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.95*32767).astype(np.int16).tobytes());w.close()
sp.run(['ffmpeg','-v','error','-y','-i','/tmp/mix-brut.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar',str(SR),sys.argv[2]],check=True)
