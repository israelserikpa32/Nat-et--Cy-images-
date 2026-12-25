"""Dossier son pour le Critique, qui ne peut pas entendre : planche visuelle + tableau de mesures.
Usage (depuis motion/) : python3 scripts/son.py out/stems public/<client>/mix.wav ../<client>/captures"""
import sys,json,os,subprocess,re,numpy as np,librosa
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
ST,MIX,OUT=sys.argv[1:4]; SR=22050; H=441 # 20 ms
C=json.load(open(f'{ST}/cues.json'))
L=lambda f:librosa.load(f,sr=SR,mono=True)[0]
A={n:L(f'{ST}/{n}.wav') for n in('voix','musique','effets')}; mix=L(MIX)
db=lambda y:20*np.log10(np.maximum(librosa.feature.rms(y=y,frame_length=H*2,hop_length=H)[0],1e-5))
E={k:db(v) for k,v in A.items()}; T=lambda e:np.arange(len(e))*H/SR
def lev(k,a,b): x=E[k][int(a*SR/H):max(int(a*SR/H)+1,int(b*SR/H))]; return float(x.max()) if len(x) else -99
bt=json.load(open(C['timeline'])); beats=bt['drop']+np.arange(-5,60)*bt['beat']
P=[]; use={}
for c in C['effets']: use[c['id']]=use.get(c['id'],0)+1
for c in C['effets']:
    t=c['t']; e=lev('effets',t-.06,t+.1); m=lev('musique',t-.06,t+.1); near=beats[np.abs(beats-t).argmin()]
    v=any(a<=t<=a+1.6 for _,a in C['voix'])
    P.append((t,c,e-m,(t-near)*1000,v))
r=subprocess.run(['ffmpeg','-nostats','-i',MIX,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
I=re.findall(r'^\s+I:\s+(\S+)',r,re.M)[-1]; LRA=re.findall(r'^\s+LRA:\s+(\S+)',r,re.M)[-1]; pk=re.findall(r'Peak:\s+(\S+)',r)[-1]
sp=(np.abs(librosa.stft(mix))**2).mean(1); fr=librosa.fft_frequencies(sr=SR); share=lambda a,b:100*sp[(fr>=a)&(fr<b)].sum()/sp.sum()
vm=[lev('voix',a,a+1.2)-np.median(E['musique'][int(a*SR/H):int((a+1.2)*SR/H)]) for _,a in C['voix']]
sil=[f'{i*H/SR:.1f}' for i in range(0,len(E['effets'])-50,25) if max(lev('effets',i*H/SR,i*H/SR+1.5),lev('voix',i*H/SR,i*H/SR+1.5))<-50]
w=[f"""# Dossier son (mesuré, pas écouté)
- Musique : {C['origine_musique']}. Voix : {C['origine_voix']}.
- Volume global {I} LUFS (cible réseaux −14 ; télévision européenne −23, donc un mixage à part). Crête {pk} dBFS. Dynamique {LRA} LU.
- Énergie du mix : graves <150 Hz {share(0,150):.0f} %, médiums {share(150,2000):.0f} %, aigus >2 kHz {share(2000,11000):.0f} %.
- Voix au-dessus de la musique, phrase par phrase (dB) : {', '.join(f'{x:+.0f}' for x in vm)}. Repère : +6 à +12.
- Débuts de plages de 1,5 s sans effet ni voix : {', '.join(sil) or 'aucun'}.

« Effet − musique » : sous −10 dB l'effet est probablement masqué, au-dessus de +8 dB il domine. « Écart » : distance au temps musical le plus proche.

| Temps (s) | Geste à l'image | Effet (nom dans la banque) | N° | Emplois | Effet − musique (dB) | Écart (ms) | Sous la voix |
|---|---|---|---|---|---|---|---|"""]
for t,c,d,o,v in P: w.append(f"| {t:.2f} | {c.get('geste','')} | {c['nom']} | {c['source']} {c['id']} | {use[c['id']]}× | {d:+.0f} | {o:+.0f} | {'oui' if v else ''} |")
os.makedirs(OUT,exist_ok=True); open(f'{OUT}/son.md','w').write('\n'.join(w)+'\n')
D=C['duree']; half=[(0,D/2),(D/2,D)]
fig,ax=plt.subplots(4,1,figsize=(18,15),gridspec_kw={'height_ratios':[2,1.5]*2})
S=librosa.power_to_db(librosa.feature.melspectrogram(y=mix,sr=SR,n_mels=96,hop_length=H),ref=np.max)
for k,(a,b) in enumerate(half):
    x=ax[2*k+1]
    for n,col in(('musique','#9aa7b8'),('voix','#1F6FC4'),('effets','#e0342b')): x.plot(T(E[n]),E[n],color=col,lw=1.4,label=n)
    x.set(xlim=(a,b),ylim=(-60,0),ylabel='dB'); x.legend(loc='lower right',fontsize=9)
    for q in beats: x.axvline(q,color='#ccc',lw=.6,zorder=0)
    y=ax[2*k]; y.imshow(S,origin='lower',aspect='auto',extent=(0,len(mix)/SR,0,96),cmap='magma',vmin=-70,vmax=0); y.set(xlim=(a,b),ylabel='grave → aigu',yticks=[])
    for i,(t,c,*_) in enumerate(P):
        if a<=t<b: y.axvline(t,color='#6ee7ff',lw=.8); y.text(t,94-(i%4)*7,f" {c['id']}",color='#fff',fontsize=9,va='top')
    y.set_title(f'Son du mix, {a:.1f} à {b:.1f} s (n° = effet Mixkit)',loc='left',fontsize=11)
plt.tight_layout(); plt.savefig(f'{OUT}/son-planche.png',dpi=75)
