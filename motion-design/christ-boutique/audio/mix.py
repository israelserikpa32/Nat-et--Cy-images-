"""Mixe la bande son démo (15 s). usage: python3 mix.py musique.wav sortie.wav"""
import sys,wave,numpy as np
SR=44100; D=15.0
w=wave.open(sys.argv[1]); m=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768
rng=np.random.default_rng(3)
env=lambda x:np.sqrt(np.convolve((x.mean(1)**2),np.ones(441)/441,'same'))[::441]
e=env(m); X=0.4 # fondu
# meilleur raccord : sortie vers 8.5-9.6 s, reprise plus tot
best=None; n=int(X*SR); mono=m.mean(1)[::8]; k=n//8
for a in np.arange(8.4,9.5,0.02):
    A=mono[int(a*SR/8):][:k]
    for b in np.arange(1.0,3.4,0.02):
        B=mono[int(b*SR/8):][:k]; c=(A@B)/(np.sqrt((A@A)*(B@B))+1e-9)
        if best is None or c>best[0]: best=(c,a,b)
c,a,b=best; print("raccord corr=%.2f sortie=%.2f reprise=%.2f"%best)
f=np.linspace(0,np.pi/2,n)[:,None]; ia,ib=int(a*SR),int(b*SR)
bed=np.concatenate([m[:ia],m[ia:ia+n]*np.cos(f)+m[ib:ib+n]*np.sin(f),m[ib+n:]])[:int(D*SR)]
out=np.zeros((int(D*SR),2)); out[:len(bed)]=bed; print("musique jusqu'a",len(bed)/SR)
t=np.arange(len(out))/SR
g=np.interp(t,[0,10.75,10.9,10.99,11.02,14.2,15],[1,1,.25,.25,1,1,0]); out*=g[:,None]*1.6
def add(sig,at,gain):
    i=int(at*SR); s=sig[:len(out)-i]; out[i:i+len(s)]+=(s*gain)[:,None]
def whoosh(d=0.34):
    N=int(d*SR); x=rng.standard_normal(N); y=np.zeros(N); l=0.
    fc=np.sin(np.linspace(0,np.pi,N))**2*0.25+0.02
    for i in range(N): l+=fc[i]*(x[i]-l); y[i]=l
    return y*np.sin(np.linspace(0,np.pi,N))**2
def impact():
    N=int(1.6*SR); s=np.arange(N)/SR; f=45+75*np.exp(-s*14)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-s*3.2)+0.35*rng.standard_normal(N)*np.exp(-s*38)
for k in range(1,6): add(whoosh(),3+k*4/3-0.2,0.55)
add(whoosh(.4),2.65,0.5); add(whoosh(.5),10.5,0.6); add(impact(),11.0,0.6)
s=np.arange(int(.05*SR))/SR; add(np.sin(2*np.pi*1900*s)*np.exp(-s*120),13.75,0.25)
out=np.tanh(out); out*=0.89/np.abs(out).max()
o=wave.open(sys.argv[2],"wb"); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((out*32767).astype(np.int16).tobytes())
