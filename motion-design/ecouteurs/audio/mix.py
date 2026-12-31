"""Voix montee + musique et bruitages Mixkit. usage : python3 mix.py voix.wav sortie.wav"""
import sys,subprocess as sp,numpy as np,wave
SR=44100;D=29.8;L=int(D*SR);MK='mixkit/'
def st(f,ch=2):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
v=st(sys.argv[1],1)[:,0];vo=np.zeros(L);vo[:len(v)]=v[:L];tt=np.arange(L)/SR
# le demarrage fort du morceau (13,85 s) tombe sur "Mais depuis" (8,133 s)
i=int((13.85-8.133)*SR);mus=st(MK+'musique-126-trap-electro-vibes.mp3')[i:i+L]
mus=mus*np.interp(tt,[0,8.07,8.133],[2.3,1.25,1])[:,None]
mus*=np.interp(tt,[2.38,2.42,2.68,2.733],[1,.15,.15,1])[:,None]        # respiration sur "marre"
mus*=np.interp(tt,[26.5,26.6],[1,1.25])[:,None]
fx=np.zeros((L,2))
def S(f,t,g,d=1.2,av=.6):
    x=st(MK+f'sfx-{f}.mp3');e=np.convolve(np.abs(x).mean(1),np.ones(400)/400,'same');k=int(e.argmax());x/=np.abs(x).max()+1e-9
    i0=max(0,k-int(av*SR),k-int(t*SR));x=x[i0:k+int(d*SR)].copy();n=min(len(x),int(.12*SR));x[-n:]*=np.linspace(1,0,n)[:,None];q=int(t*SR)-(k-i0);x=x[:L-q];fx[q:q+len(x)]+=x*g
S(2151,.02,.8);S(3208,.03,.4);S(790,.34,.5,.05,.34);S(2151,.37,.95);S(2595,.4,.55,.7);S(1490,.42,.5)      # entree : choc puis explosion
for t,f,g in((1.45,166,.35),(1.7,166,.3),(2.733,1490,.6),(4.2,166,.4),(4.48,3115,.5),(5.0,1490,.35),(5.5,166,.35),(5.84,1490,.45),(6.48,3115,.5),(8.15,1490,.5),(10.45,166,.35),(10.967,1490,.6),(12.78,3115,.5),(13.25,166,.35),(14.0,1490,.35),(14.98,3115,.5),(15.88,166,.45),(16.84,3115,.5),(17.6,166,.35),(18.5,1490,.5),(19.0,166,.35),(19.967,1490,.6),(21.05,166,.4),(23.37,1490,.5),(25.4,1490,.55),(26.54,3115,.5),(28.1,166,.3)):S(f,t,g)
for t,g in((2.42,.8),(5.48,.6),(6.14,.6),(8.14,.8),(9.5,.45),(14.62,.4),(17.95,.65),(22.5,.75),(24.86,.45),(26.55,.75)):S(2151,t,g)
S(790,8.1,.5,.1,1.5);S(790,17.93,.4,.1,.8);S(790,26.53,.35,.1,1.0);S(2951,6.14,.4,.45);S(2595,22.53,.55,.5);S(2902,8.2,.4,1.6);S(2902,26.6,.45,2)
for t in(2.46,3.74,9.16,9.52,11.78,12.06,19.52,20.62,22.92,23.92,24.22,24.52,27.4):S(2364,t,.38)
for t in(6.68,7.32,7.74,9.66,28.28):S(2568,t,.45)
for j in range(6):S(2358,15.02+.06*j,.25);S(2358,15.97+.06*j,.25)
for j in range(8):S(2358,14.32+.035*j,.22)
S(772,12.12,.45);S(772,19.64,.4);S(2356,28.3,.5)
vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
k=np.minimum(1,np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'))/.05);A=np.exp(-32/(SR*.13));du=np.zeros(L);y=0.
for i in range(0,L,32):x=k[i];y=x if x>y else y*A+x*(1-A);du[i:i+32]=y
du=np.convolve(du,np.ones(1500)/1500,'same');ac=du>.8;B=.55
mus*=(1-B*du)[:,None];mus*=.17*1.15/10**(13.5/20)/mus[ac&(tt>8.1)].mean(1).std();fx*=(1-.5*du)[:,None]
f=lambda a,m:20*np.log10(a[m].std()+1e-9)
for a,b in((0,8.1),(8.2,26.5)):m=ac&(tt>a)&(tt<b);print('voix/musique %.1f dB, voix/bruitages %.1f dB'%(f(vo*1.45,m)-f(mus.mean(1),m),f(vo*1.45,m)-f(fx.mean(1)*.5,m)))
o=(mus+fx*.5+vo[:,None]*1.45)*np.interp(tt,[0,.002,29.1,29.75],[0,1,1,0])[:,None];o=np.tanh(o*1.1)
w=wave.open('/tmp/mix-brut.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.95*32767).astype(np.int16).tobytes());w.close()
sp.run(['ffmpeg','-v','error','-y','-i','/tmp/mix-brut.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar',str(SR),sys.argv[2]],check=True)
