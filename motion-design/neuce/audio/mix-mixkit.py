"""Bande son Neuce, 32,5 s : voix off + musique et bruitages Mixkit (licence gratuite : pub en ligne et reseaux sociaux oui, TV et radio non).
usage : python3 mix-mixkit.py voix-brute.mp3 sortie.wav A|B      A = Let's Move, B = Banjo Man in Africa"""
import sys,subprocess,numpy as np,wave
SR=44100;OFF=2.5;ECART=8.5;BAISSE=.45;L=int((30+OFF)*SR);r=np.random.default_rng(7)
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
    s=h[int(a*SR):int(b*SR)].copy();s[:200]*=np.linspace(0,1,200);s[-900:]*=np.linspace(1,0,900);s*=np.sqrt((v[np.abs(v)>.02]**2).mean())/np.sqrt((s[np.abs(s)>.02]**2).mean())*(1.75 if t==0 else 1.12);i=int(t*SR);vo[i:i+len(s)]+=s

# --- musique : (debut dans le film, debut dans le morceau, fin dans le film). Tout est a 120 BPM, coupes sur le temps fort
MK='mixkit/'
def st(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',MK+f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
if sys.argv[3]=='A':m0=st('musique-836-lets-move.mp3');seg=[(0,19.53,32.5)]              # la montee du morceau (32,03 s) tombe sur le plan 5
else:m0=st('musique-822-banjo-man-in-africa.mp3');seg=[(0,41.605,2.5),(2.5,16.105,12.5),(12.5,44.105,32.5)]   # le silence du morceau tombe sur "repeindre, encore"
mus=np.zeros((L,2));F=int(.012*SR)
for a,b,c in seg:
    i,j,k=int(a*SR),int(b*SR),int(c*SR);x=m0[j:j+k-i+F].copy();x[:F]*=np.linspace(0,1,F)[:,None];x[-F:]*=np.linspace(1,0,F)[:,None];x=x[:L-i];mus[i:i+len(x)]+=x
tt=np.arange(L)/SR
if sys.argv[3]=='A':
    from scipy.signal import butter,sosfilt
    lo=sosfilt(butter(2,480,fs=SR,output='sos'),mus,axis=0);f=np.interp(tt,[9.5,9.9,11.9,12.45,12.5],[1,0,0,.3,1])[:,None];mus=mus*f+lo*(1-f)
# --- bruitages : (fichier, instant du pic dans le film, volume, duree max apres le pic)
fx=np.zeros((L,2));O=OFF
def S(f,t,g,d=1.5,av=.9):
    x=st('sfx-%d.mp3'%f);e=np.convolve(np.abs(x).mean(1),np.ones(400)/400,'same');k=int(e.argmax());x/=np.abs(x).max()+1e-9
    i0=max(0,k-int(av*SR),k-int(t*SR));x=x[i0:k+int(d*SR)].copy();n=min(len(x),int(.15*SR));x[-n:]*=np.linspace(1,0,n)[:,None];q=int(t*SR)-(k-i0);x=x[:L-q];fx[q:q+len(x)]+=x*g
S(2902,.62,.6,1.4,.06);S(3208,.62,.55);S(2151,.02,.5);S(790,2.42,.35);S(1143,2.52,.55,1)
S(772,1.76,.4)
for t,f,g in((.6,1143,.4),(1.8,166,.45),(7.25,1490,.45),(9.95,1490,.4),(12.1,1490,.45),(14.65,166,.4),(17.15,3115,.45),(19.05,166,.45),(21.35,3115,.45),(24.9,1490,.45)):S(f,t+O,g)
S(1490,2.8+O,.3)                                     # passage du rouleau
for t,g in((12.73,.55),(23.95,.3),(24.12,.3)):S(2151,t+O,g)
for t in(3.62,4.42,4.82,17.72,18.12,18.52,18.92):S(2364,t+O,.32)
for t in(26.05,26.3,26.55,26.8):S(2358,t+O,.28)
S(772,24.25+O,.4);S(2902,28.0+O,.4,2)
# --- mixage
vo*=.17/np.sqrt((vo[np.abs(vo)>.01]**2).mean())
en=np.sqrt(np.convolve(vo**2,np.ones(3000)/3000,'same'));k=np.minimum(1,en/.05);A=np.exp(-32/(SR*.14));duck=np.zeros(L);y=0.
for i in range(0,L,32):
    x=k[i];y=x if x>y else y*A+x*(1-A);duck[i:i+32]=y
duck=np.convolve(duck,np.ones(1500)/1500,'same')
actif=duck>.8;mus*=.17*1.15/10**(ECART/20)/(mus[actif].mean(1).std()*(1-BAISSE))
mus*=(1-BAISSE*duck)[:,None];fx*=(1-.35*duck)[:,None]
print('voix/musique : %.1f dB, musique seule %.1f dB plus haut'%(20*np.log10(vo[actif].std()*1.15/mus[actif].mean(1).std()),-20*np.log10(1-BAISSE)))
mus*=np.interp(tt,[0,.5,.62],[.45,.45,1])[:,None]   # laisse la place au cri STOP
o=(mus+fx*.55+vo[:,None]*1.15)*np.interp(tt,[0,.002,31.3,32.5],[0,1,1,0])[:,None]
o=np.tanh(o*1.1);w=wave.open('/tmp/brut.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.95*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/brut.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=7','-ar',str(SR),sys.argv[2]],check=True)
