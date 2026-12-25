"""Mixage Coquette Boutique v3 : musique Mixkit 744, vrais sons Mixkit, voix ElevenLabs.
Chaque effet est réglé au volume demandé par le Critique (dB par rapport à la musique au même instant).
Lit src/coquette/timeline.json. Écrit public/coquette/mix.wav et les pistes séparées dans out/stems (dossier son)."""
import json,os,subprocess,numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfiltfilt
os.chdir(os.path.dirname(os.path.abspath(__file__)))
TL=json.load(open('../src/coquette/timeline.json'));k=TL['k'];D=TL['duration'];DR=TL['drop'];K=lambda n:DR+n*TL['beat'];SR=48000;N=int(D*SR)
def load(f):
    y=librosa.load(f,sr=SR,mono=False)[0]; return np.stack([y,y]) if y.ndim==1 else y
def filt(y,kind,f): return sosfiltfilt(butter(2,f,kind,fs=SR,output='sos'),y)
db=lambda x:10**(x/20)
def rms(y,a,b): # niveau max sur 20 ms
    s=y[:,max(0,int(a*SR)):int(b*SR)].mean(0); w=int(.04*SR); h=w//2 # en mono, comme sur un téléphone
    return 20*np.log10(max(np.sqrt((s[i:i+w]**2).mean()) for i in range(0,max(1,len(s)-w),h))+1e-6)
def place(out,y,t):
    i=int(t*SR); a=max(0,-i); i=max(i,0); m=min(y.shape[1]-a,N-i)
    if m>0: out[:,i:i+m]+=y[:,a:a+m]
# --- voix
vo=np.zeros((2,N))
for n,t in TL['vo']: place(vo,load(f'vo/{n}.mp3'),t)
vo*=db(-17-max(rms(vo,t,t+1.5) for _,t in TL['vo'])+5)
# --- musique : filtrée avant le drop, creux juste avant, puis pleine
m=load('musique-744.mp3'); o=.3135+16*60/123-DR; m=m[:,int(o*SR):int(o*SR)+N]
t=np.arange(N)/SR; ramp=lambda a,b:np.clip((t-a)/(b-a),0,1)
mu=filt(m,'low',420)*1.2*ramp(0,.12)*(1-ramp(DR-.30,DR-.14))+m*(t>=DR-.004)
mu*=1-ramp(K(46)+.14,D-.01)**.8
mu*=db(-14-rms(mu,DR,12))
act=np.zeros(N) # baisse sous la voix : 0,15 s à l'aller, 0,3 s au retour
env=np.convolve(np.abs(vo).mean(0),np.ones(int(.05*SR))/int(.05*SR),'same'); on=env>env.max()*.06
idx=np.flatnonzero(on); tgt=np.zeros(N)
hold=int(.22*SR)
if len(idx):
    ends=np.split(idx,np.flatnonzero(np.diff(idx)>hold)+1)
    for e in ends: tgt[max(0,e[0]-int(.12*SR)):e[-1]]=1
c=np.empty(N//48+1); st=0.
for i in range(len(c)):
    q=tgt[min(i*48,N-1)]; st=min(1,st+.001/.15) if q else max(0,st-.001/.30); c[i]=st
act=np.interp(np.arange(N),np.arange(len(c))*48,c); act=act*act*(3-2*act)
mu=mu*db(-4.5*act)
# --- effets : (n°, geste, instant du pic, dB / musique, début et pic dans le fichier, durée après le pic, filtre)
S=[(1104,'carte « chaussures » se pose',.49,-4,.04,.145,.22,None),(2384,'carte « sacs » se pose',.73,-4,.02,.11,.2,None),
 (1492,'caméra plonge dans le logo',2.20,0,0,1.10,.3,None),(1143,'drop, ouverture du cercle',DR,6,0,.59,1.2,None),
 (1898,'pinceau, croissant',K(k['paint'][0])+.42,-6,.30,.80,.62,('high',500)),(1898,'pinceau, lettre B',K(k['paint'][2])+.40,-6,.80,1.20,.53,('high',900)),
 (1474,'tenue 1',K(8),-1,.75,1.10,.45,('high',200)),(1461,'tenue 2',K(10),-6,0,.16,.3,None),(2380,'tenue 3, tissu',K(12),-6,.10,.33,.35,('low',6000)),(168,'tenue 4',K(14),-1,0,.28,.4,None),
 (542,'talon, mule',10.56,0,1.33,1.41,.24,('high',140)),(542,'talon, escarpins',11.54,-2,1.93,2.00,.22,('high',140)),(542,'talon, bottine',12.53,0,4.20,4.28,.24,('high',140)),
 (1489,'chaussures réunies',K(22),-2,.30,.71,.5,None),
 (1492,'caméra monte vers le portant',K(24),-2,.55,1.10,.3,None),
 (1534,'cintre sur le portant 1',14.75,-6,.03,.12,.42,('high',450)),(1534,'cintre sur le portant 2',15.96,-5,.60,.78,.54,('high',450)),(1534,'cintre sur le portant 3',17.18,-4,1.45,1.57,.56,('high',450)),
 (1143,'slogan',18.15,-3,.25,.59,.9,None),(1105,'carte de la façade',K(36),-1,0,.32,.45,None),
 (1830,'bouton 1',K(k['tap']),-4,.08,.11,.2,None),(2580,'bouton 2',K(k['tap']+3),-4,0,.012,.15,None)]
NOMS={542:'Footsteps on heels on the pavement',1898:'Cloth slide out',2380:'Paper quick movement',1104:'Page turn single',1105:'Big paper page turn',2384:'Paper quick slice',1534:'Metallic door sliding',1830:'Metal button push',2580:'Light button',1489:'Air woosh',168:'Fast air sweep transition',1474:'Transition windy swoosh',1461:'Short wind swoosh',1492:'Cinematic whoosh fast transition',1143:'Cinematic whoosh deep impact'}
fx=np.zeros((2,N))
for n,geste,tp,lv,a,p,post,fl in S:
    y=load(f'sfx/{n}.mp3')[:,int(a*SR):int((p+post)*SR)].copy()
    if fl: y=filt(y,*fl)
    L=y.shape[1]; e=np.ones(L); q=min(int(.008*SR),L//4); e[:q]=np.linspace(0,1,q); r=int(post*.65*SR); e[-r:]*=np.linspace(1,0,r)**1.5; y=y*e
    one=np.zeros((2,N)); place(one,y,tp-(p-a)); ref=max(rms(mu,tp-.06,tp+.1),-24)
    fx+=one*db(ref+lv-rms(one,tp-.06,tp+.1))
mix=vo+mu+fx
os.makedirs('../out/stems',exist_ok=True)
sf.write('../out/stems/_brut.wav',(mix*db(-6)).T,SR,subtype='FLOAT')
r=subprocess.run(['ffmpeg','-nostats','-i','../out/stems/_brut.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
G=-14-float([l for l in r.splitlines() if ' I:' in l][-1].split()[1]); gain=db(G-6)
subprocess.run(['ffmpeg','-y','-v','error','-i','../out/stems/_brut.wav','-af',f'volume={G}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=disabled,aresample=48000','-c:a','pcm_s24le','../public/coquette/mix.wav'],check=True)
os.remove('../out/stems/_brut.wav')
for n,y in (('voix',vo),('musique',mu),('effets',fx)): sf.write(f'../out/stems/{n}.wav',(y*gain).T,SR,subtype='FLOAT')
json.dump({'duree':D,'timeline':'src/coquette/timeline.json','voix':TL['vo'],'origine_voix':'voix de synthèse ElevenLabs','origine_musique':'Mixkit 744 « House 02 »',
 'effets':[{'id':n,'nom':NOMS[n],'geste':g,'source':'Mixkit','t':round(tp,3)} for n,g,tp,*_ in S]},open('../out/stems/cues.json','w'),ensure_ascii=False,indent=1)
