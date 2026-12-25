# boucle la musique du clip de la forge : 2,69 s -> 9,0 s puis retour 16 temps plus tôt (5,671 s)
import numpy as np,wave
w=wave.open('forge.wav');sr=w.getframerate();a=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2).astype(float)
D=20.6;o=np.zeros((int(D*sr)+sr,2));X=int(.03*sr);t=2.13;seg=[(2.69,9.0)]+[(3.329,9.0)]*3
for i,(s,e) in enumerate(seg):
    b=a[int(s*sr):int(e*sr)+X].copy();r=np.linspace(0,1,X)[:,None]
    if i:b[:X]*=r
    b[-X:]*=r[::-1];p=int(t*sr);n=min(len(b),len(o)-p);o[p:p+n]+=b[:n];t+=e-s
o=o[:int(D*sr)];f=int(.6*sr);o[-f:]*=np.linspace(1,0,f)[:,None]
w=wave.open('music.wav','wb');w.setparams((2,2,sr,0,'NONE',''));w.writeframes(np.clip(o,-32767,32767).astype('<i2').tobytes());w.close()
print([round(float(np.sqrt((o[int(k*sr):int((k+1)*sr)]**2).mean())/32768),3) for k in range(20)])
