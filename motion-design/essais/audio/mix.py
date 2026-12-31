"""Voix + ambiances + musique et bruitages Mixkit. usage : python3 mix.py <travail> <sortie.wav>"""
import sys,glob,os,subprocess as sp,numpy as np,wave
N,OUT=sys.argv[1:3];SR=44100;D=1139/30;L=int(D*SR);tt=np.arange(L)/SR;MK=os.path.dirname(os.path.abspath(__file__))+'/mixkit/'
def lire(f,ch=2):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).astype(np.float64)
mk=lambda n:lire(glob.glob(MK+n+'-*.mp3')[0])
env=lambda p:np.interp(tt,*zip(*p))[:,None]
# mots faibles remontés, puis limiteur : voix dense et proche
sp.run(['ffmpeg','-v','error','-y','-i',N+'/voix.wav','-af','equalizer=f=125:t=q:w=1.4:g=-2,treble=g=-4:f=5500,dynaudnorm=f=250:g=9:p=0.8:m=2.5,alimiter=level_in=1.6:limit=0.8:attack=3:release=60:level=0',N+'/voix2.wav'],check=True)
v=lire(N+'/voix2.wav',1)[:,0];vo=np.zeros(L);n=min(L,len(v));vo[:n]=v[:n];vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
def grave(x,fc):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/np.sqrt(1+(f/fc)**4)[:,None],len(x),axis=0)
# ---- ambiances : niveau efficace fixé, elles montent quand on les nomme
am=np.zeros((L,2))
def A(n,deb,pts,g):
    x=mk(n)[int(deb*SR):];x=np.tile(x,(int(np.ceil(L/len(x))),1))[:L];a=int(pts[0][0]*SR);y=np.zeros((L,2));y[a:]=x[:L-a];y*=env(pts);m=y[np.abs(y).max(1)>1e-4];am[:]+=y/(m.std()+1e-9)*g
A('foret',5,[(4.6,0),(4.9,1),(6.6,1),(7.2,1.9),(8.6,1.7),(12.1,1.3),(12.45,0)],.032);A('riviere',4,[(4.6,0),(5.0,.5),(8.6,.5),(8.85,1.7),(9.6,1.5),(11.8,.7),(12.4,0)],.017)
A('desert',6,[(12.2,0),(12.7,1),(17.6,1),(18,0)],.012);A('vent',1.6,[(12.1,0),(12.5,1.5),(13.3,.8),(14,1.1),(14.9,1.6),(16,1),(17.6,.8),(18.0,0)],.036)
A('vagues',0,[(17.7,0),(18.0,1.5),(19,1),(19.7,1.6),(21.8,1.2),(22.3,1),(22.42,0)],.036);A('mer',17,[(17.9,0),(18.3,1),(19.6,1.5),(22.2,1),(22.4,0)],.022)
# ---- musique
M=mk('musique');mu=np.zeros((L,2));q=int(4.75*SR);mu[:]=M[int(16*SR):int(16*SR)+L]*env([(0,1.15),(4.5,1.05),(4.85,.42),(22.2,.42),(22.36,0),(D,0)]);bas=grave(mu,900);k=env([(4.5,0),(4.9,1),(22.4,1)]);mu=mu*(1-k)+bas*k
i0=int((8.0-(24.53-22.55))*SR);a=int(22.55*SR);B=np.zeros((L,2));B[a:]=M[i0:i0+L-a];B*=env([(22.55,0),(22.7,1.1),(24.5,1.1),(33.9,1),(34.4,.55),(36.30,.6),(36.33,0),(D,0)]);bb=grave(B,1100);k=env([(33.95,0),(34.35,1)]);B=B*(1-k)+bb*k;mu+=B
# ---- bruitages : la crête tombe sur l'instant donné
fx=np.zeros((L,2))
def S(n,t,g,d=1.2,av=.6,deb=False,pan=0):
    x=mk(n);x=x/np.abs(x).max();e=np.convolve(np.abs(x).mean(1),np.ones(400)/400,'same');c=int(np.argmax(e>.12*e.max()))if deb else int(e.argmax());j=max(0,c-int(av*SR),c-int(t*SR));x=x[j:c+int(d*SR)].copy();m=min(len(x),int(.1*SR));x[-m:]*=np.linspace(1,0,m)[:,None];p=int(t*SR)-(c-j);x=x[:L-p];fx[p:p+len(x)]+=x*g*np.array([1-max(0,pan),1+min(0,pan)])
S('tape',.03,.9);S('air',.12,.4,.5)
S('baguette',4.66,.5,1.4,.3);S('vent2',4.74,.45,.8)
S('perroquet',5.55,.28,1.2,.2,pan=.5);S('singe',7.96,.5,1.6,.1,True,-.4);S('singe2',9.75,.26,1.5,.1,True,.5)
S('sable',12.3,.7,1.,.5);S('vent2',12.36,.9,1.);S('faucon',13.0,.3,1.6,.1,True,.4)
S('vague1',17.98,.95,1.6,.7);S('air',22.33,.6,.5,.5)
S('touche',22.95,.3,1.6,.2);S('air',24.42,.35,.3,.3);S('tape',24.53,.8);S('boing',24.55,.32,.6,.1,True)
for t in(25.60,25.67,25.74):S('pop',t,.55)
S('glitter',25.66,.35,1.2,.2);S('rire',26.35,.3,1.0,.1,True)
S('boing',27.79,.5,.7,.1,True);S('air',28.0,.35,.4,.3);S('tape',28.47,.9)
for j in range(5):S('pop',29.34+j*.094,.3,.12,.03)
S('boing',30.41,.5,.7,.1,True);S('air',30.6,.35,.4,.3);S('tape',30.87,.8);S('touche',30.95,.22,1.2,.1)
S('sifflet',32.6,.16,1.2,.1,True);S('air',34.1,.55,.5,.4);S('nappe',34.7,.4,2.2,.8);S('glitter',35.3,.2,1.2,.3)
c=lire(N+'/clac.wav',2);p=int((36.333-.04)*SR);c=c[:L-p];cx=np.zeros((L,2));cx[p:p+len(c)]=c*.62
S('poof',36.40,.75,1.6,.06);S('baguette',36.55,.4,1.35,.1);S('tape',36.35,.5)
# ---- la voix passe devant
k=np.minimum(1,np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'))/.05);R=np.exp(-32/(SR*.13));du=np.zeros(L);y=0.
for i in range(0,L,32):x=k[i];y=x if x>y else y*R+x*(1-R);du[i:i+32]=y
du=np.convolve(du,np.ones(1500)/1500,'same');ac=du>.8;ref=ac&(tt>24.6)&(tt<33.5)
mu*=(1-.62*du)[:,None];mu*=.17*1.45/10**(13.5/20)/mu[ref].mean(1).std();am*=1.8*(1-.4*du)[:,None];fx*=(1-.4*du)[:,None]*.55
mu*=.5;am*=.5;fx*=.7                                    # fond baissé à la demande de Christ : -6 dB, bruitages -3 dB
f=lambda a,m:20*np.log10(a[m].std()+1e-9)
for nm,a,b in(('intro',0,4.6),('foret',5,12),('desert',12.7,17.6),('plage',18.2,22.2),('personnage',24.6,33.5)):m=ac&(tt>a)&(tt<b);r=~(du>.3)&(tt>a)&(tt<b);V=f(vo*1.9,m);print(nm,'voix - musique %.1f | voix - ambiance %.1f | voix - bruitages %.1f dB'%(V-f(mu.mean(1),m),V-f(am.mean(1),m),V-f(fx.mean(1),m)))
o=(mu+am+fx+cx+vo[:,None]*1.9)*env([(0,1),(D-.35,1),(D-.02,0)]);o*=.9/np.abs(o).max()
w=wave.open(N+'/brut-mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype(np.int16).tobytes());w.close()
# gain fixe vers -9 LUFS, crêtes tenues par un limiteur (la voix garde le même niveau du début à la fin)
import re
lu=lambda f:float(re.findall(r'I:\s+(-?[\d.]+) LUFS',sp.run(['ffmpeg','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
g=-9-lu(N+'/brut-mix.wav')
for _ in range(3):
    sp.run(['ffmpeg','-v','error','-y','-i',N+'/brut-mix.wav','-af',f'volume={g:.2f}dB,aresample=176400,alimiter=limit=0.82:attack=4:release=80:level=0,aresample={SR}',OUT],check=True);g+=-9-lu(OUT)
