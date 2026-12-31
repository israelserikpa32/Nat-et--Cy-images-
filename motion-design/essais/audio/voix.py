"""Timbre « micro-cravate » : la voix nettoyée est ramenée vers le spectre moyen d'une voix d'homme captée de près (Byrne 1994),
avec un peu plus de corps (125-250 Hz) et de présence (2,5-5 kHz). usage : python3 voix.py <voix_nettoyee.wav> <sortie.wav>"""
import sys,subprocess as sp,numpy as np,wave
SR=44100;st=lambda f:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(np.float64)
B=np.array([100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500])
REF=np.array([54.5,57.7,56.8,60.2,60.3,59,62.1,62.1,60.5,56.8,53.7,53,52,48.7,48.1,46.8,45.6,44.5,44.3,43.7,43.4,41.3])
PLUS=np.array([1,3,3,3,2,0,-1.5,-1.5,-.5,0,0,.5,1,2,3,3.5,3.5,3,1.5,1,1,0])
def ltas(x):
    n=4096;F=np.array([x[i:i+n]*np.hanning(n)for i in range(0,len(x)-n,n//2)]);e=(F**2).sum(1);P=(np.abs(np.fft.rfft(F[e>e.max()*.005]))**2).mean(0);f=np.fft.rfftfreq(n,1/SR);return np.array([10*np.log10(P[(f>=b/1.122)&(f<b*1.122)].sum()+1e-12)for b in B])
if __name__=='__main__':
    x=st(sys.argv[1])
    for _ in range(2):
        d=REF+PLUS-ltas(x);d-=d[6:14].mean();d=np.clip(np.convolve(np.pad(d,1,'edge'),[.25,.5,.25],'valid'),-12,9);f=np.fft.rfftfreq(len(x),1/SR);G=np.interp(np.log(np.maximum(f,20)),np.log(B),d);G=np.where(f<75,-30,G);x=np.fft.irfft(np.fft.rfft(x)*10**(G/20),len(x))
    x*=.7/np.abs(x).max();w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
