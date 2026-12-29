"""Voix v2 : une seule prise de Harry (ElevenLabs v3, essai C choisi par le client).
Seuls les silences sont resserrés : aucun mot coupé, aucune accélération. Écrit vo/voix.wav et montage.json."""
import os,json,numpy as np,librosa,soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)));SR=44100
y=librosa.load('vo/harry.mp3',sr=SR)[0]
# (début et fin dans la prise, pris dans les silences ; position dans la vidéo)
M=[(.06,.74,.03),(1.01,3.68,.95),(4.10,5.99,3.86),(6.61,8.60,5.72),(8.93,11.68,7.66),(12.00,14.05,10.46),(14.57,16.82,12.55),(17.20,18.58,14.83),(19.09,21.32,16.33),(21.75,24.50,18.72),(24.79,25.45,21.62),(26.10,28.46,22.52),(28.88,31.0,25.22)]
o=np.zeros(int(27.9*SR));q=int(.025*SR);prec=0
for a,b,p in M:
    s=y[int(a*SR):int(b*SR)].copy();s[:q]*=np.linspace(0,1,q);s[-q:]*=np.linspace(1,0,q);i=int(p*SR)
    o[i:i+len(s)]+=s[:len(o)-i];print(f'{p:.2f}-{p+b-a:.2f} blanc avant {p-prec:.2f}');prec=p+b-a
sf.write('vo/voix.wav',o,SR);json.dump(M,open('vo/montage.json','w'))
