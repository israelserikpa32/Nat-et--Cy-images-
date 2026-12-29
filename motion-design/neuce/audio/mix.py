"""Bande son Neuce, 30 s : musique et bruitages synthetises ici (aucun droit tiers) + voix off placee phrase par phrase.
usage : python3 mix.py voix-brute.mp3 sortie.wav"""
import sys,subprocess,numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100;L=30*SR;r=np.random.default_rng(7)
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-af','highpass=f=85,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3.5:attack=4:release=110:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.float32).copy()
e=np.sqrt(np.convolve(v**2,np.ones(882)/882,'same'))
# coupes au plus calme pres des silences releves
cut=[0]+[max(0,int(a*SR)+int(np.argmin(e[int(a*SR):int(b*SR)]))) for a,b in[(2.6,3.08),(6.78,7.18),(9.7,10.45),(12.05,12.5),(13.8,14.12),(17.05,17.45),(19.2,19.58),(21.7,22.15),(23.6,24.02),(24.9,25.48),(27.65,28.1)]]+[len(v)]
dt=[.15,.5,.3,-.35,-.37,-.04,-.33,-.5,-.58,-.47,-.3,-.42]
vo=np.zeros(L)
for i,d in enumerate(dt):
    s=v[cut[i]:cut[i+1]].copy();f=min(220,len(s)//2);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
    a=cut[i]+int(d*SR);k=max(0,-a);a+=k;s=s[k:][:L-a];vo[a:a+len(s)]+=s
    print(i+1,'coupe %.2f'%(cut[i]/SR),'pose %.2f-%.2f'%(a/SR,(a+len(s))/SR),'niveau coupe %.4f'%e[min(cut[i],len(e)-1)])
flt=lambda x,f,t='lowpass':sosfilt(butter(2,f,t,fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
mus=np.zeros((L,2));fx=np.zeros((L,2))
def add(b,x,t,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,L-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
def kick():t=T(.32);return np.sin(2*np.pi*(48*t+ (105/28)*(1-np.exp(-28*t))))*np.exp(-t*10)
def clap():t=T(.2);x=flt(r.standard_normal(len(t)),[900,5200],'bandpass');return x*(np.exp(-t*26)+.7*np.exp(-((t-.012)%.012)*300)*(t<.036))
def hat(d=.05):t=T(d+.05);return flt(r.standard_normal(len(t)),7500,'highpass')*np.exp(-t/d*3)
def log(f):t=T(.4);return np.tanh(2.2*np.sin(2*np.pi*(f*t+ f*.5/22*(1-np.exp(-22*t)))))*np.exp(-t*7)
def pluck(f):
    t=T(.5);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*k))/k for k in(1,2,3,4))
def pad(fs,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*(1+q)*t+r.random()*6)+.4*np.sin(4*np.pi*f*(1+q)*t) for f in fs for q in(-.003,.003));e=np.minimum(1,np.minimum(t/.08,(d-t)/.12));return x*e/len(fs)
K,C,HH=kick(),clap(),hat();n=lambda m:440*2**((m-69)/12)
# la m / fa / do / sol, 2 s par accord, 120 BPM
prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]
for b in range(15):
    t0=b*2.;root,ch=prog[b%4];soft=3.5<=t0+1.9 and t0<10;end=t0>=28
    add(mus,pad([n(x) for x in ch],2.05),t0,.05 if not soft else .06)
    if end:add(mus,pad([n(x) for x in(57,60,64,69)],2),t0,.04);continue
    for i,x in enumerate([0,2,1,2,0,2,1,0]):   # arpege marimba
        add(mus,pluck(n(ch[x]+12+(12 if i==5 else 0))),t0+i*.25,.05 if soft else .075,pan=.35*(-1)**i)
    if soft:
        for q in range(4):add(mus,HH,t0+q*.5+.25,.035)
        continue
    for q in range(4):add(mus,K,t0+q*.5,.62)
    for q in(.5,1.5):add(mus,C,t0+q,.17)
    for q in range(16):add(mus,HH,t0+q*.125,.07 if q%4==2 else .025,pan=.2)
    for q,o in((0,0),(.375,0),(.75,12),(1.125,0),(1.25,7),(1.625,0),(1.75,12)):add(mus,log(n(root-(12 if root>43 else 0)+o)),t0+q,.24)
m=mus.copy();f=np.interp(np.arange(L)/SR,[6.9,7.4,9.6,10],[1,0,0,1])[:,None]   # etouffe au plan 4, repart au plan 5
low=np.stack([flt(mus[:,i],650) for i in(0,1)],1);mus=m*f+low*.9*(1-f)
def whoosh(d,up=1):
    t=T(d);x=r.standard_normal(len(t));e=np.sin(np.pi*(t/d)**(1.6 if up else .7))**2;return (flt(x,[300,1400],'bandpass')*(1-t/d)+flt(x,[900,5000],'bandpass')*(t/d))*e
def boom():t=T(1.3);return np.sin(2*np.pi*(38*t+70/12*(1-np.exp(-12*t))))*np.exp(-t*3.4)+.25*flt(r.standard_normal(len(t)),2500)*np.exp(-t*30)
def pop(f=520):t=T(.12);return np.sin(2*np.pi*(f*t+f*.6/40*(1-np.exp(-40*t))))*np.exp(-t*34)
def riser(d):t=T(d);return flt(r.standard_normal(len(t)),[600,7000],'bandpass')*(t/d)**3
def roll():t=T(.6);return flt(r.standard_normal(len(t)),[500,2600],'bandpass')*(.6+.4*np.sin(2*np.pi*23*t))*np.sin(np.pi*t/.6)
def thud():t=T(.35);return np.sin(2*np.pi*95*t)*np.exp(-t*14)+.4*flt(r.standard_normal(len(t)),1500)*np.exp(-t*45)
for d,t,g in((.8,0,.5),(.35,1.62,.5),(.6,6.95,.6),(.4,9.75,.5),(.65,11.75,.6),(.45,14.4,.4),(.5,16.95,.45),(.35,18.9,.5),(.35,21.2,.5),(.5,24.65,.55)):add(fx,whoosh(d),t,g)
for t,g in((.6,.55),(10.0,.75),(15.14,.4),(20.0,.5),(24.2,.65),(25.2,.35)):add(fx,boom(),t,g)
for t,f in((3.58,480),(4.4,560),(4.8,660),(17.5,600),(17.9,680),(18.3,760),(18.7,860),(26,620),(26.25,700),(26.5,780),(26.75,880),(27.7,980)):add(fx,pop(f),t,.28)
add(fx,roll(),2.5,.4);add(fx,thud(),12.7,.6);add(fx,thud(),23.95,.35);add(fx,thud(),24.1,.35);add(fx,riser(1.0),9.0,.22);add(fx,riser(.7),23.5,.16)
# signature : 4 notes
for i,x in enumerate((69,72,76,81)):add(fx,pluck(n(x)),28.0+i*.14,.16)
vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
en=np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'));k=np.minimum(1,en/.05);a=np.exp(-1/(SR*.12));duck=np.zeros(L);y=0.
for i in range(0,L,32):
    x=k[i];y=x if x>y else y*a**32+x*(1-a**32);duck[i:i+32]=y
duck=flt(duck,30);mus*=(1-.62*duck)[:,None];fx*=(1-.35*duck)[:,None]
fade=np.interp(np.arange(L)/SR,[0,.02,29.2,30],[0,1,1,0])[:,None]
o=(mus*.62+fx*.8+vo[:,None]*1.15)*fade;print('voix/musique pendant la voix : %.1f dB'%(20*np.log10(vo[duck>.8].std()*1.15/(mus[duck>.8].mean(1).std()*.62))))
o=np.tanh(o*1.1);w=wave.open('/tmp/brut.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.95*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/brut.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar',str(SR),sys.argv[2]],check=True)
