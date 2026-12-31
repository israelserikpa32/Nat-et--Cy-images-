"""Les rushs (camera selfie) sont en miroir : hflip les remet a l'endroit.
Coupe les blancs et assemble les prises. usage : python3 conforme.py dossier_rushs dossier_travail dossier_voix [--son]
dossier_voix : d<prise>.wav nettoyees par DeepFilterNet
Sort : f/00000.jpg (images 1080x1920, 30 i/s), voix.wav."""
import sys,glob,json,subprocess as sp,os,numpy as np,wave
for d in 'fa':os.makedirs(f'{sys.argv[2]}/{d}',exist_ok=True)
R,W=sys.argv[1:3];VX=sys.argv[3];V=1.08;FPS=30;SR=44100
# prise, debut, fin (secondes dans le rush)
# la prise 192587 (« j'en avais marre ») ouvre la video ; 0,3 s d'image avant la voix pour le choc d'entree
SEG=[('192587',.35,3.30),('192589',.28,3.64),('192591',0,2.48),('192592',.66,3.72),('192594',.66,2.62),('192594',2.74,5.68),('192594',5.96,7.40),('192598',.83,4.22),('192596',1.03,4.70),('192596',4.93,6.07),('192596',6.38,7.44),('192596',16.64,17.88)]
n=0;au=[];tl=[]
for c,a,b in SEG:
    f=glob.glob(f'{R}/*{c}.mp4')[0];k=round((b-a)/V*FPS)
    if '--son' not in sys.argv:sp.run(['ffmpeg','-v','error','-y','-ss',str(a),'-i',f,'-an','-vf',f'setpts=(PTS-STARTPTS)/{V},fps={FPS},hflip,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.6,eq=contrast=1.07:saturation=1.12:gamma=0.97','-frames:v',str(k),'-start_number',str(n),'-q:v','2',f'{W}/f/%05d.jpg'],check=True)
    # chaine "micro-cravate" : voix nettoyee, chaleur, moins de boite, presence, de-esser, double compression
    ch=f"atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={V},highpass=f=75,equalizer=f=150:t=q:w=1:g=3,equalizer=f=380:t=q:w=1.1:g=-4,equalizer=f=3200:t=q:w=1.1:g=3.5,treble=g=3:f=8500,deesser=i=0.35,acompressor=threshold=-28dB:ratio=3:attack=6:release=120:makeup=4,acompressor=threshold=-14dB:ratio=5:attack=1.5:release=60:makeup=2"
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f'{VX}/d{c}.wav','-af',ch,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
    L=round(k/FPS*SR);x=np.pad(x,(0,max(0,L-len(x))))[:L];e=np.abs(x)>.15*np.abs(x).max();x*=.16/np.sqrt((x[e]**2).mean());h=500;x[:h]*=np.linspace(0,1,h);x[-h:]*=np.linspace(1,0,h);au.append(x)
    tl.append(dict(prise=c,entree=a,sortie=b,debut=round(n/FPS,3),duree=round(k/FPS,3)));n+=k
x=np.concatenate(au);w=wave.open(f'{W}/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.tanh(x)*32000).astype(np.int16).tobytes());w.close()
json.dump(tl,open('decoupe.json','w'),indent=1);print(n,n/FPS);[print(t) for t in tl]
