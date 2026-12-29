"""Mixage AGIBAT : musique Mixkit n° 1000 (125 → 123 BPM), vrais sons Mixkit, voix d'une seule traite.
Écrit public/agibat/mix.wav et les pistes séparées dans out/stems (dossier son : scripts/son.py)."""
import json,os,re,subprocess,numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfiltfilt
os.chdir(os.path.dirname(os.path.abspath(__file__)))
TL=json.load(open('../src/agibat/timeline.json'))
B=TL['beat'];D=TL['duration'];SR=48000;N=int(D*SR);t=np.arange(N)/SR
db=lambda x:10**(x/20)
filt=lambda y,kind,f:sosfiltfilt(butter(2,f,kind,fs=SR,output='sos'),y)
def load(f):
    y=librosa.load(f,sr=SR,mono=False)[0]; return np.stack([y,y]) if y.ndim==1 else y
def rms(y,a,b):
    s=y[:,max(0,int(a*SR)):int(b*SR)].mean(0);w=int(.04*SR)
    return 20*np.log10(max(np.sqrt((s[i:i+w]**2).mean()) for i in range(0,max(1,len(s)-w),w//2))+1e-6)
def place(out,y,t0):
    i=round(t0*SR);a=max(0,-i);i=max(i,0);m=min(y.shape[1]-a,N-i)
    if m>0: out[:,i:i+m]+=y[:,a:a+m]
# --- voix : une seule prise, jamais coupée, posée à 0,00 s
MOTS=json.load(open('vo/mots_elevenlabs.json'));PHRASES=[MOTS[0][1]]+[b[1] for a,b in zip(MOTS,MOTS[1:]) if b[1]-a[2]>.15]
vo=np.zeros((2,N));place(vo,load('vo/voix.wav'),0);vo=filt(vo,'high',100)
def comp(y,th=-20,ra=2.5): # compression douce : syllabes régulières sans toucher au débit
    e=np.sqrt(np.convolve((y**2).mean(0),np.ones(1440)/1440,'same'))+1e-6;return y*db(-np.maximum(20*np.log10(e/e.max())-th,0)*(1-1/ra))
vo=comp(vo);vo*=db(-12-max(rms(vo,p,p+1.2) for p in PHRASES))
# --- musique : les 16 dernières mesures du morceau, d'un seul tenant. Sa vraie fin (mesure 52) tombe sur T64 = 31,22 s.
BPM,PH,FIN=125.0,.024,208 # tempo et phase mesurés sur tout le fichier ; temps n° 208 = accord final qui résonne
m0=librosa.load('musique-1000.mp3',sr=44100,mono=False)[0]
r=BPM*B/60 # rapport 1,016 : ralentie comme un vinyle (0,3 demi-ton), donc attaques intactes
m=librosa.resample(m0,orig_sr=44100,target_sr=44100*r*SR/44100)
o=(PH+(FIN-64)*60/BPM)*r;i0=round((o-.004)*SR);m=m[:,i0:i0+N].copy()
q=int(.004*SR);m[:,:q]*=np.linspace(0,1,q)
mu=m*db(-15-np.median([rms(m,a,a+1) for a in range(1,28)]))
env=np.convolve(np.abs(vo).mean(0),np.ones(int(.05*SR))/int(.05*SR),'same');idx=np.flatnonzero(env>env.max()*.06);tg=np.zeros(N)
for e in np.split(idx,np.flatnonzero(np.diff(idx)>int(.4*SR))+1): tg[max(0,e[0]-int(.1*SR)):e[-1]]=1
c=np.empty(N//48+1);st=1.
for i in range(len(c)):
    q=tg[min(i*48,N-1)];st=min(1,st+.001/.15) if q else max(0,st-.001/.35);c[i]=st
act=np.interp(np.arange(N),np.arange(len(c))*48,c);DUCK=3.5;mu=mu*db(-DUCK*act*act*(3-2*act))
# --- mots faibles : la musique s'efface un peu, la voix monte un peu (début, fin, dB musique, dB voix), pentes de 0,12 s
for a,b,gm,gv,*fo in [(7.7,7.96,-1,.6),(8.5,8.82,-1,.6),(10.5,11.9,-1,.6),(20.88,21.3,-.8,.6),(23.7,24.18,-1.2,.7),(21.6,23.4,.7,-.8),(25.5,27.14,.7,-1),(9.92,10.3,-1,.5),(12.16,12.95,-1.5,.7),(25.35,25.52,-3,1.5,.05)]:
    p=fo[0] if fo else .12;w=np.interp(t,[a-p,a,b,b+p],[0,1,1,0]);w=w*w*(3-2*w);mu=mu*db(gm*w);vo=vo*db(gv*w)
# --- effets : (n°, geste, instant du pic, dB / musique, début et pic dans le fichier, durée après, filtre)
S=json.load(open('effets.json'))
NOMS={int(a):b.strip() for a,b in re.findall(r'(\d{3,4}) ([A-Z][^;\n]+)',open('candidats.md').read())}
fx=np.zeros((2,N))
for n,g,tp,lv,a,p,post,fl in S:
    y=load(f'sfx/{n}.mp3')[:,int(a*SR):int((p+post)*SR)].copy()
    if fl: y=filt(y,*fl)
    L=y.shape[1];e=np.ones(L);q=min(int(.008*SR),int((p-a)*SR*.6)+1);e[:q]=np.linspace(0,1,q);k=max(1,min(int(L*.45),int(post*SR)));e[-k:]*=np.linspace(1,0,k)**1.5;y=y*e
    one=np.zeros((2,N));place(one,y,max(0,tp-(p-a)));w=(max(0,tp-.06),tp+.1)
    fx+=one*db(rms(mu,*w)+lv-rms(one,*w))
fade=np.clip((D-.03-t)/.45,0,1);mu=mu*fade;fx=fx*fade
# --- niveau : -14 LUFS, crête vraie sous -1 dB
def lufs(f):
    r=subprocess.run(['ffmpeg','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'^\s+I:\s+(\S+)',r,re.M)[-1]),float(re.findall(r'Peak:\s+(\S+)',r)[-1])
os.makedirs('../out/stems',exist_ok=True);mix=vo+mu+fx;T='../out/stems/_b.wav';sf.write(T,(mix*db(-6)).T,SR,subtype='FLOAT')
G=-14-lufs(T)[0]
for _ in range(3):
    subprocess.run(['ffmpeg','-y','-v','error','-i',T,'-af',f'volume={G}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=disabled,aresample=48000','-c:a','pcm_s24le','../public/agibat/mix.wav'],check=True)
    I,pk=lufs('../public/agibat/mix.wav');G+=-14-I
os.remove(T);gain=db(G-6)
for n,y in (('voix',vo),('musique',mu),('effets',fx)): sf.write(f'../out/stems/{n}.wav',(y*gain).T,SR,subtype='FLOAT')
json.dump({'duree':D,'timeline':'../motion/out/stems/tl.json','voix':[[str(i+1),p] for i,p in enumerate(PHRASES)],'origine_voix':'voix de synthèse ElevenLabs « Harry »','origine_musique':'Mixkit n° 1000 (titre non vérifié)',
 'effets':[{'id':n,'nom':NOMS[n],'geste':g,'source':'Mixkit','t':round(tp,3)} for n,g,tp,*_ in S]},open('../out/stems/cues.json','w'),ensure_ascii=False,indent=1)
json.dump({'drop':0,'beat':B},open('../out/stems/tl.json','w'))
print('LUFS',I,'crête',pk,'gain',round(G,1),'phrases',PHRASES)
