"""Coupe les blancs, monte la voix et relie chaque image de sortie à l'instant du rush. usage : python3 coupe.py <travail> <voix_nettoyee.wav>
Sort : voix.wav, carte.json {tau:[instant du rush par image], seg:[...], mots:[[mot, t]]}"""
import sys,json,subprocess as sp,numpy as np,wave
N,VX=sys.argv[1:3];FPS=30;SR=44100;V=1.06
# debut, fin dans le rush, vitesse
SEG=[(.27,2.10,V),(2.76,4.90,V),(5.40,6.28,V),(6.72,7.55,V),(10.55,13.08,V),(13.40,14.30,V),(16.36,17.34,V),(17.88,19.93,V),(20.30,21.95,V),(22.93,25.22,V),(25.98,29.42,V),(29.72,31.50,V),(32.34,32.68,V),(34.26,34.70,V),(35.06,36.46,V),(36.98,37.72,V),
(38.54,39.0,V),(40.68,41.50,V),(44.46,45.32,V),(45.58,46.28,V),(48.40,50.24,V),(51.08,53.02,V),(54.74,57.12,V),(58.34,59.5,V),(59.5,61.36,1.6),(61.36,63.3,V),(64.86,67.4,1.0)]
MUTE=[(61.63,61.83)]                                        # « qu'il » répété
tau=[];au=[];info=[]
raw=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',N+'/brut.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
for a,b,v in SEG:
    k=round((b-a)/v*FPS);n0=len(tau);tau+=[a+j/FPS*v for j in range(k)]
    mu=''.join(f",volume=0:enable='between(t,{x-a:.3f},{y-a:.3f})'" for x,y in MUTE if a<=x<b)
    ch=f"atrim={a}:{b},asetpts=PTS-STARTPTS{mu},atempo={v},highpass=f=75,equalizer=f=150:t=q:w=1:g=3,equalizer=f=380:t=q:w=1.1:g=-4,equalizer=f=3200:t=q:w=1.1:g=3.5,treble=g=3:f=8500,deesser=i=0.35,acompressor=threshold=-28dB:ratio=3:attack=6:release=120:makeup=4,acompressor=threshold=-14dB:ratio=5:attack=1.5:release=60:makeup=2"
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',VX,'-af',ch,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy();L=k*SR//FPS;x=np.pad(x,(0,max(0,L-len(x))))[:L]
    if v>1.2:x*=0
    if a==64.86:x[int((65.70-a)*SR):]=0                      # le claquement vient de la prise brute, dans le mixage
    e=np.abs(x)>.15*np.abs(x).max()
    if np.abs(x).max()>0:x*=.16/np.sqrt((x[e]**2).mean())
    h=400;x[:h]*=np.linspace(0,1,h);x[-h:]*=np.linspace(1,0,h);au.append(x);info.append([a,b,n0/FPS,k/FPS])
def T(s):
    for (a,b,v),i in zip(SEG,info):
        if a-1e-6<=s<b:return i[2]+(s-a)/v
x=np.concatenate(au);w=wave.open(N+'/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.tanh(x)*32000).astype(np.int16).tobytes());w.close()
cl=raw[int(65.72*SR):int(66.05*SR)];w=wave.open(N+'/clac.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((cl/np.abs(cl).max()*30000).astype(np.int16).tobytes());w.close()
mots=[]
for m in json.load(open(N+'/stt.json'))['words']:
    if m['type']=='word':
        t=T(m['start'])
        if t is not None and not any(p<=m['start']<q for p,q in MUTE):mots.append([m['text'],round(t,3)])
json.dump(dict(tau=tau,seg=info,mots=mots),open(N+'/carte.json','w'))
print(len(tau),len(tau)/FPS);print(mots);print([(round(i[0],2),round(i[2],2)) for i in info])
