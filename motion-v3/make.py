import json,subprocess,base64,numpy as np
SR=44100
def load(p): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-af","silenceremove=start_periods=1:start_threshold=-45dB","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32)
V=[load(f"l{i}.mp3") for i in range(7)]
starts=[];t=0
for i,v in enumerate(V):
    starts.append(round(t,3)); t+=0.12+len(v)/SR+(0.35 if i in(2,3) else 0.15)
total=t+1.6; N=int(total*SR)
voice=np.zeros(N,np.float32)
for s,v in zip(starts,V):
    a=int((s+0.12)*SR); voice[a:a+len(v)]+=v[:N-a]
music=np.zeros(N,np.float32)
def add(at,sig,g):
    a=int(at*SR); n=min(len(sig),N-a)
    if n>0: music[a:a+n]+=sig[:n]*g
tt=lambda d:np.arange(int(d*SR))/SR
def tone(f,d,k): x=tt(d); return np.sin(2*np.pi*f*x)*np.exp(-k*x)*np.minimum(1,x*200)
rng=np.random.default_rng(1)
pivot=starts[3]
for k in np.arange(0,starts[2],0.5): add(k,tone(1800,0.05,90),0.25); add(k,tone(110,0.4,6),0.2)
for i,f in enumerate([220,207.7,196,185]): add(starts[2]+i*0.7,tone(f,1.2,2),0.18)
x=tt(0.6); add(pivot-0.5,rng.standard_normal(len(x))*(x/0.6)**3,0.12)
kick=np.sin(2*np.pi*np.cumsum(50+90*np.exp(-30*tt(0.25)))/SR)*np.exp(-14*tt(0.25))
chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]]
beat=60/112
for n,k in enumerate(np.arange(pivot,total-0.3,beat/2)):
    ch=chords[(n//8)%4]
    if n%2==0: add(k,kick,0.45); add(k,tone(ch[0]/4,0.3,8),0.25)
    else: h=rng.standard_normal(int(0.05*SR))*np.exp(-80*tt(0.05)); add(k,h,0.07)
    add(k,tone(ch[n%3]*2,0.3,11),0.1)
mix=voice*1.0+music*0.45*(1-0.3*(np.convolve(np.abs(voice),np.ones(4410)/4410,'same')>0.02))
mix[-SR//2:]*=np.linspace(1,0,SR//2)
mix/=max(1,np.abs(mix).max()/0.95)
mix.astype(np.float32).tofile("mix.f32")
json.dump({"starts":starts,"total":total},open("timing.json","w"));print(total,starts)
