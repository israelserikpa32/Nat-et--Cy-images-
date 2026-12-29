"""Bande son Neuce, 32,5 s (accroche 2,5 s + film 30 s) : musique et bruitages synthetises ici (aucun droit tiers) + voix off placee phrase par phrase.
usage : python3 mix.py voix-brute.mp3 sortie.wav"""
import sys,subprocess,numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100;OFF=2.5;L=int((30+OFF)*SR);r=np.random.default_rng(7)
lire=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=85,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3.5:attack=4:release=110:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
v=lire(sys.argv[1])
e=np.sqrt(np.convolve(v**2,np.ones(882)/882,'same'))
# coupes au plus calme pres des silences releves
cut=[0]+[max(0,int(a*SR)+int(np.argmin(e[int(a*SR):int(b*SR)]))) for a,b in[(2.6,3.08),(6.78,7.18),(9.7,10.45),(12.05,12.5),(13.8,14.12),(17.05,17.45),(19.2,19.58),(21.7,22.15),(23.6,24.02),(24.9,25.48),(27.65,28.1)]]+[len(v)]
dt=[.15,.5,.3,-.35,-.37,-.04,-.33,-.5,-.58,-.47,-.3,-.42]
vo=np.zeros(L)
for i,d in enumerate(dt):
    s=v[cut[i]:cut[i+1]].copy();f=min(220,len(s)//2);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
    a=cut[i]+int((d+OFF)*SR);k=max(0,-a);a+=k;s=s[k:][:L-a];vo[a:a+len(s)]+=s
    print(i+1,'coupe %.2f'%(cut[i]/SR),'pose %.2f-%.2f'%(a/SR,(a+len(s))/SR),'niveau coupe %.4f'%e[min(cut[i],len(e)-1)])
# accroche : STOP a 0,02 s ; question a 0,75 s
h=lire('voix-accroche.mp3')
for a,b,t in((.12,.95,0.),(1.46,3.12,.68)):
    s=h[int(a*SR):int(b*SR)].copy();s[:200]*=np.linspace(0,1,200);s[-900:]*=np.linspace(1,0,900);s*=np.sqrt((v[np.abs(v)>.02]**2).mean())/np.sqrt((s[np.abs(s)>.02]**2).mean())*1.12;i=int(t*SR);vo[i:i+len(s)]+=s
flt=lambda x,f,t='lowpass':sosfilt(butter(2,f,t,fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
mus=np.zeros((L,2));fx=np.zeros((L,2))
def add(b,x,t,g=1,pan=0):
    i=int((t+OFF)*SR);x=x[:max(0,L-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
def kick():t=T(.32);return np.sin(2*np.pi*(48*t+ (105/28)*(1-np.exp(-28*t))))*np.exp(-t*10)
def clap():t=T(.2);x=flt(r.standard_normal(len(t)),[900,5200],'bandpass');return x*(np.exp(-t*26)+.7*np.exp(-((t-.012)%.012)*300)*(t<.036))
def hat(d=.05):t=T(d+.05);return flt(r.standard_normal(len(t)),7500,'highpass')*np.exp(-t/d*3)
def log(f):t=T(.4);return np.tanh(2.2*np.sin(2*np.pi*(f*t+ f*.5/22*(1-np.exp(-22*t)))))*np.exp(-t*7)
def pluck(f):
    t=T(.5);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*k))/k for k in(1,2,3,4))
def pad(fs,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*(1+q)*t+r.random()*6)+.4*np.sin(4*np.pi*f*(1+q)*t) for f in fs for q in(-.003,.003));e=np.minimum(1,np.minimum(t/.08,(d-t)/.12));return x*e/len(fs)
K,C,HH=kick(),clap(),hat();n=lambda m:440*2**((m-69)/12)
def scie(f,d,fc,k=5):   # accord cuivre / basse en dents de scie
    t=T(d);x=sum(2*((f*q*t+r.random())%1)-1 for q in(.994,1,1.006))/3;e=np.exp(-t*k)*np.minimum(1,t/.004);return flt(x,fc)*e*np.minimum(1,(d-t)/.02)
def conga(f):t=T(.22);return (np.sin(2*np.pi*(f*t+f*.35/45*(1-np.exp(-45*t))))+.15*r.standard_normal(len(t))*np.exp(-t*160))*np.exp(-t*19)
def caisse():t=T(.18);return .5*np.sin(2*np.pi*195*t)*np.exp(-t*28)+flt(r.standard_normal(len(t)),1600,'highpass')*np.exp(-t*24)
def crash():t=T(1.8);return flt(r.standard_normal(len(t)),4200,'highpass')*np.exp(-t*2.6)
SN,CR=caisse(),crash();CG={m:conga(m) for m in(210,290,390)}
bas=np.zeros((L,2));bat=np.zeros((L,2))   # bas : tout ce qui respire avec la grosse caisse
prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]
MEL=[(0,81),(.375,81),(.75,79),(1.0,76),(1.5,79)],[(0,77),(.375,77),(.75,76),(1.0,72),(1.5,76)],[(0,79),(.375,79),(.75,76),(1.0,72),(1.25,74),(1.5,76)],[(0,74),(.375,74),(.75,76),(1.0,79),(1.5,83)]
def tour(t0,b,calme=False,plein=False):
    root,ch=prog[b%4];lo=root-(12 if root>43 else 0)
    add(bas,pad([n(x) for x in ch],2.05),t0,.07)
    for i in range(16):add(bas,pluck(n(ch[(0,2,1,2,0,1,2,1)[i%8]]+12+(12 if i%8 in(3,6) else 0))),t0+i*.125,.05 if i%2 else .075,pan=.4*(-1)**i)   # guitare
    for q,o in((0,0),(.25,0),(.375,12),(.75,0),(1.,0),(1.25,7),(1.375,12),(1.75,0)):
        add(bas,log(n(lo+o)),t0+q,.26);add(bas,scie(n(lo+o),.24,700),t0+q,.17)
    for q in(.25,.75,1.25,1.75)if not plein else(0,.375,.75,1.25,1.625):   # coups d'accords
        for x in ch:add(bas,scie(n(x+12),.26,3200 if plein else 2200,9),t0+q,.05 if plein else .032,pan=.25)
    if plein:
        for q,x in MEL[b%4]:add(bas,scie(n(x),.32,4200,6),t0+q,.085,pan=-.15);add(bas,pluck(n(x)),t0+q,.07,pan=.15)
    for q in range(4):add(bat,K,t0+q*.5,.8)
    for q in(.5,1.5):add(bat,C,t0+q,.24);add(bat,SN,t0+q,.2)
    for q in range(16):add(bat,HH,t0+q*.125,.12 if q%4==2 else .045,pan=.25)
    for q,m in((.125,290),(.375,390),(.625,210),(.75,290),(1.125,390),(1.25,390),(1.375,210),(1.625,290),(1.75,390),(1.875,390)):add(bat,CG[m],t0+q,.2,pan=-.35 if m<300 else .35)
# accroche : percussions qui montent
for i in range(14):add(bat,CG[(210,290,390)[i%3]],-1.75+i*.125,.12+.015*i,pan=.3*(-1)**i)
for i in range(8):add(bat,K,-1.5+i*.1875*1.0,.0)
for t0 in(-1.5,-1.,-.5):add(bat,K,t0,.7)
for i in range(8):add(bat,SN,-.5+i*.0625,.06+.03*i)
add(bas,scie(n(33),1.6,900,1.2),-1.7,.2)
for b in range(14):tour(b*2.,b,plein=b in(0,1,2) or b>=5)
for t0 in(0,10,14,17,21.5,25):add(bat,CR,t0,.2)
for t0 in(9.5,13.5,16.5,21,24.5,27.5):   # roulements avant les changements
    for i in range(8):add(bat,SN,t0+i*.0625,.05+.025*i)
for x in(45,57,60,64,69):add(bas,scie(n(x),1.9,2400,1.6),28,.09)
add(bat,K,28,.9);add(bat,CR,28,.25)
tt=np.arange(L)/SR-OFF;ph=(tt%.5);pompe=np.where((tt>=0)&(tt<28),1-.55*np.exp(-ph*9),1)[:,None];mus=bas*pompe+bat
m=mus.copy();f=np.interp(tt,[7.0,7.4,9.3,9.95,10],[1,0,0,.35,1])[:,None]   # respiration courte au plan 4, puis explosion au plan 5
low=np.stack([flt(mus[:,i],520) for i in(0,1)],1);mus=m*f+low*.95*(1-f)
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
# accroche : impact, craquements de peinture, aspiration vers le film
def crac():t=T(.09);return flt(r.standard_normal(len(t)),[1200,7000],'bandpass')*np.exp(-t*70)
add(fx,boom(),-2.5,1.);add(fx,thud(),-2.5,.8);add(fx,boom(),-1.23,.5);add(fx,boom(),-.74,.6)
for i in range(26):add(fx,crac(),-2.2+i*.026+r.random()*.03,.25+.3*r.random(),pan=r.random()-.5)
add(fx,whoosh(.5),-1.95,.5);add(fx,riser(.8),-.8,.3);add(fx,boom(),0,.6)
# signature : 4 notes
for i,x in enumerate((69,72,76,81)):add(fx,pluck(n(x)),28.0+i*.14,.16)
vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
en=np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'));k=np.minimum(1,en/.05);a=np.exp(-1/(SR*.12));duck=np.zeros(L);y=0.
for i in range(0,L,32):
    x=k[i];y=x if x>y else y*a**32+x*(1-a**32);duck[i:i+32]=y
duck=flt(duck,30);mus*=(1-.42*duck)[:,None];fx*=(1-.35*duck)[:,None]
MV=.52
fade=np.interp(np.arange(L)/SR,[0,.002,31.7,32.5],[0,1,1,0])[:,None]
o=(mus*MV+fx*.8+vo[:,None]*1.15)*fade;print('voix/musique pendant la voix : %.1f dB'%(20*np.log10(vo[duck>.8].std()*1.15/(mus[duck>.8].mean(1).std()*MV))))
o=np.tanh(o*1.1);w=wave.open('/tmp/brut.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.95*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/brut.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar',str(SR),sys.argv[2]],check=True)
