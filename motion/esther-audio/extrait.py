"""Extrait à écouter : une prise de voix d'une seule traite + musique + vraie fin (arrêt net sur un temps, impact, résonance)."""
import os,sys,subprocess,numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfiltfilt,fftconvolve
os.chdir(os.path.dirname(os.path.abspath(__file__)))
n=sys.argv[1];SR=48000;B=60/123;db=lambda x:10**(x/20)
def load(f):
    y=librosa.load(f,sr=SR,mono=False)[0];return np.stack([y,y]) if y.ndim==1 else y
v=load(f'vo2/{n}.mp3');v=sosfiltfilt(butter(2,90,'high',fs=SR,output='sos'),v)
v=v[:,:np.flatnonzero(np.abs(v[0])>.01)[-1]+int(.05*SR)]
fin=.3+v.shape[1]/SR;H=np.ceil((fin+.15)/B)*B;D=H+2.4;N=int(D*SR)
vo=np.zeros((2,N));i=int(.3*SR);vo[:,i:i+v.shape[1]]=v
R=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-9)
vo*=db(-17-R(v))
P=f'../out/_{n}.wav';subprocess.run(['ffmpeg','-y','-v','error','-i','musique-745.mp3','-af','atempo=1.0082',P],check=True)
m=load(P);os.remove(P);m=m[:,int((.088+B*33-.004)*SR):][:,:N].copy();t=np.arange(N)/SR
m*=db(-19-R(m[:,:SR*12]))
g=np.where((t>.2)&(t<fin),db(-6),1.);k=int(.2*SR);g=np.convolve(g,np.ones(k)/k,'same');g[:k]=db(-6);m*=g
h=int((H+.12)*SR);cut=np.ones(N);q=int(.05*SR);cut[h:]=0;cut[h-q:h]=np.linspace(1,0,q)
dry=m*cut
r=np.random.default_rng(1);L=int(2.2*SR);ir=r.normal(size=(2,L))*np.exp(-np.arange(L)/SR*2.6);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
seg=np.zeros((2,N));a=int((H-.25)*SR);seg[:,a:h]=dry[:,a:h]
wet=np.stack([fftconvolve(seg[c],ir[c])[:N] for c in(0,1)]);wet=sosfiltfilt(butter(2,5000,'low',fs=SR,output='sos'),wet)
x=load('sfx/1143.mp3')[:,int(.26*SR):];s=int((H-.36)*SR);x=x[:,:N-s];fx=np.zeros((2,N));fx[:,s:s+x.shape[1]]=x*db(-16-R(x[:,int(.2*SR):int(.7*SR)]))
o=(vo+dry+wet*.9+fx);o*=1-np.clip((t-(D-.5))/.5,0,1)
sf.write(f'../out/_x{n}.wav',(o*.5).T,SR)
os.makedirs('../../esther-shop/voix',exist_ok=True)
subprocess.run(['ffmpeg','-y','-v','error','-i',f'../out/_x{n}.wav','-af','loudnorm=I=-14:TP=-1:LRA=7','-ar','48000','-b:a','192k',f'../../esther-shop/voix/{sys.argv[2]}.mp3'],check=True)
print(n,'voix finit',round(fin,2),'impact',round(H,2),'durée',round(D,2))
