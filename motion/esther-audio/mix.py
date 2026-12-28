"""Mixage Esther Shop v2 : musique Mixkit 745 « House Vibez » (122 → 123 BPM), vrais sons Mixkit, voix ElevenLabs.
Écrit public/esther/mix.wav et les pistes séparées dans out/stems (dossier son : scripts/son.py)."""
import json,os,subprocess,numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfiltfilt
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B=60/123;D=24.4;SR=48000;N=int(D*SR);K=lambda n:n*B
db=lambda x:10**(x/20)
filt=lambda y,kind,f:sosfiltfilt(butter(2,f,kind,fs=SR,output='sos'),y)
def load(f):
    y=librosa.load(f,sr=SR,mono=False)[0]; return np.stack([y,y]) if y.ndim==1 else y
def rms(y,a,b):
    s=y[:,max(0,int(a*SR)):int(b*SR)].mean(0);w=int(.04*SR)
    return 20*np.log10(max(np.sqrt((s[i:i+w]**2).mean()) for i in range(0,max(1,len(s)-w),w//2))+1e-6)
def place(out,y,t):
    i=int(t*SR);a=max(0,-i);i=max(i,0);m=min(y.shape[1]-a,N-i)
    if m>0: out[:,i:i+m]+=y[:,a:a+m]
# --- voix : (fichier, début dans le fichier, fin, instant dans la vidéo) ; les phrases sont coupées dans les silences
VO=[('L1',0,None,.35),('L2',0,None,3.35),('L3',0,1.66,6.6),('L3',1.66,2.47,7.86),('L3',2.47,None,9.3),
    ('L4',0,1.67,11.42),('L4',1.67,2.42,12.8),('L4',2.42,None,14.0),('L5',0,None,15.98),('L6',0,None,18.42)]
GV={9.3:-1,12.8:2,18.42:2} # retouches de niveau, phrase par phrase
vo=np.zeros((2,N))
for n,a,b,t in VO:
    y=load(f'vo/{n}.mp3')[:,int(a*SR):int(b*SR) if b else None].copy();e=int(.012*SR)
    y[:,:e]*=np.linspace(0,1,e);y[:,-e:]*=np.linspace(1,0,e);place(vo,y*db(GV.get(t,0)),t)
vo=filt(vo,'high',90);vo*=db(-12-max(rms(vo,t,t+1.2) for *_,t in VO))
# --- musique : mise à 123 BPM, départ sur un temps fort en pleine énergie
P='../out/_m.wav';os.makedirs('../out/stems',exist_ok=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','musique-745.mp3','-af','atempo=1.0082',P],check=True)
m=load(P);os.remove(P)
y=librosa.to_mono(m[:,:SR*60]);y=librosa.resample(y,orig_sr=SR,target_sr=22050)
on=librosa.onset.onset_strength(y=filt(np.stack([y,y]),'low',900)[0],sr=22050,hop_length=128);T=np.arange(len(on))*128/22050
ph=max(np.arange(0,B,.004),key=lambda p:np.interp(p+B*np.arange(8,100),T,on).sum())
low=np.abs(librosa.stft(y,hop_length=128))[:12].sum(0)
bar=max(range(4),key=lambda q:np.interp(ph+B*(np.arange(8,96,4)+q)+.03,np.arange(len(low))*128/22050,low).sum())
o=ph+B*(32+bar) # deuxième partie du morceau : aigus présents dès la première image
m=m[:,int((o-.004)*SR):][:,:N].copy()
t=np.arange(N)/SR
m[:,:int(.01*SR)]*=np.linspace(0,1,int(.01*SR));m*=1-np.clip((t-K(49)-.02)/(D-.02-K(49)-.02),0,1)**1.6
mu=m*db(-15-rms(m,1,12))
env=np.convolve(np.abs(vo).mean(0),np.ones(int(.05*SR))/int(.05*SR),'same');idx=np.flatnonzero(env>env.max()*.06);tg=np.zeros(N)
for e in np.split(idx,np.flatnonzero(np.diff(idx)>int(.3*SR))+1): tg[max(0,e[0]-int(.1*SR)):e[-1]]=1
c=np.empty(N//48+1);st=0.
for i in range(len(c)):
    q=tg[min(i*48,N-1)];st=min(1,st+.001/.15) if q else max(0,st-.001/.3);c[i]=st
act=np.interp(np.arange(N),np.arange(len(c))*48,c);mu=mu*db(-(5+(t>18.3))*act*act*(3-2*act))
# --- effets : (n°, geste, instant du pic, dB / musique, début et pic dans le fichier, durée après, filtre)
S=json.load(open('effets.json'))
NOMS={1124:'Plastic bubble click',166:'Fast small sweep transition',175:'Short transition sweep',1534:'Metallic door sliding',542:'Footsteps on heels on the pavement',1898:'Cloth slide out',2380:'Paper quick movement',1104:'Page turn single',1105:'Big paper page turn',2384:'Paper quick slice',1830:'Metal button push',2580:'Light button',1489:'Air woosh',1474:'Transition windy swoosh',1461:'Short wind swoosh',1143:'Cinematic whoosh deep impact'}
fx=np.zeros((2,N))
for n,g,tp,lv,a,p,post,fl in S:
    y=load(f'sfx/{n}.mp3')[:,int(a*SR):int((p+post)*SR)].copy()
    if fl: y=filt(y,*fl)
    L=y.shape[1];e=np.ones(L);q=min(int(.008*SR),L//4);e[:q]=np.linspace(0,1,q);r=int(L*.45);e[-r:]*=np.linspace(1,0,r)**1.5;y=y*e
    if n==1898: q=int(.10*SR); y[:,:q]*=np.linspace(0,1,q)
    one=np.zeros((2,N));place(one,y,tp-(p-a));fx+=one*db(max(rms(mu,tp-.06,tp+.1),-24)+lv-rms(one,tp-.06,tp+.1))
mix=vo+mu+fx
sf.write('../out/stems/_b.wav',(mix*db(-6)).T,SR,subtype='FLOAT')
r=subprocess.run(['ffmpeg','-nostats','-i','../out/stems/_b.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
G=-14-float([l for l in r.splitlines() if ' I:' in l][-1].split()[1]);gain=db(G-6)
os.makedirs('../public/esther',exist_ok=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','../out/stems/_b.wav','-af',f'volume={G}dB,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=disabled,aresample=48000','-c:a','pcm_s24le','../public/esther/mix.wav'],check=True)
os.remove('../out/stems/_b.wav')
for n,y in (('voix',vo),('musique',mu),('effets',fx)): sf.write(f'../out/stems/{n}.wav',(y*gain).T,SR,subtype='FLOAT')
json.dump({'duree':D,'timeline':'../motion/out/stems/tl.json','voix':[[n,t] for n,_,_,t in VO],'origine_voix':'voix de synthèse ElevenLabs (provisoire)','origine_musique':'Mixkit 745 « House Vibez »',
 'effets':[{'id':n,'nom':NOMS[n],'geste':g,'source':'Mixkit','t':round(tp,3)} for n,g,tp,*_ in S]},open('../out/stems/cues.json','w'),ensure_ascii=False,indent=1)
json.dump({'drop':0,'beat':B},open('../out/stems/tl.json','w'))
print('phase',round(ph,3),'mesure',bar,'gain',round(G,1))
