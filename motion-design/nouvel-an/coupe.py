"""Coupe les blancs des rushes « face caméra » du Nouvel An et traite la voix (micro-cravate).
usage : python3 coupe.py <dossier_rushes> <travail> <sortie.mp4>
<travail> contient <n>.json (transcription mot par mot) et <n>.wav (son nettoyé par DeepFilterNet, dans net/)."""
import sys,json,glob,subprocess as sp,wave,re,os,numpy as np
R,W,OUT=sys.argv[1:4];ICI=os.path.dirname(os.path.abspath(__file__));SR=48000;FPS=30
ORDRE=['195204','195207','195210','195208']   # accueil, église, retour et cuisine, vœux de fin
ff=lambda *a:sp.run(['ffmpeg','-v','error','-y',*a],check=True)
segs=[]
for n in ORDRE:
    mots=[w for w in json.load(open(f'{W}/{n}.json'))['words'] if w['type']=='word']
    gr=[[mots[0]]]
    for w in mots[1:]:
        gr.append([w]) if w['start']-gr[-1][-1]['end']>.5 else gr[-1].append(w)
    for g in gr:
        a=max(0,g[0]['start']-.1);b=g[-1]['end']+.2
        segs.append((n,round(a*FPS)/FPS,round((b-a)*FPS)))
audio=[];f=[];entrees=[]
for i,(n,a,k) in enumerate(segs):
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f'{W}/net/{n}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    d=int(k*SR/FPS);s=x[int(a*SR):int(a*SR)+d];s=np.pad(s,(0,d-len(s))).copy();r=np.linspace(0,1,int(.015*SR));s[:len(r)]*=r;s[-len(r):]*=r[::-1];audio.append(s)
    entrees+=['-ss',f'{a:.4f}','-t',f'{k/FPS+.2:.4f}','-i',glob.glob(f'{R}/*-{n}.mp4')[0]]
    z=1.08 if i%2 else 1.0   # alterne le cadrage pour masquer les coupes
    f.append(f'[{i}:v]fps={FPS},tpad=stop_mode=clone:stop_duration=1,trim=end_frame={k},setpts=PTS-STARTPTS,scale={int(1080*z/2)*2}:{int(1920*z/2)*2}:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920:(iw-1080)/2:(ih-1920)*0.3,setsar=1[v{i}]')
x=np.concatenate(audio);w=wave.open(f'{W}/coupe.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
sp.run(['python3',f'{ICI}/../essais/audio/voix.py',f'{W}/coupe.wav',f'{W}/timbre.wav'],check=True)
ff('-i',f'{W}/timbre.wav','-af','highpass=f=75,agate=threshold=0.012:ratio=2:range=0.25:attack=3:release=140,deesser=i=0.3,acompressor=threshold=-26dB:ratio=3:attack=8:release=130:makeup=3,acompressor=threshold=-15dB:ratio=5:attack=2:release=70:makeup=2,equalizer=f=125:t=q:w=1.4:g=-2,treble=g=-4:f=5500,dynaudnorm=f=250:g=9:p=0.8:m=2.5',f'{W}/dense.wav')
lu=lambda p:float(re.findall(r'I:\s+(-?[\d.]+) LUFS',sp.run(['ffmpeg','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
g=-10-lu(f'{W}/dense.wav')
for _ in range(3):
    ff('-i',f'{W}/dense.wav','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=4:release=80:level=0,aresample={SR}',f'{W}/voix.wav');g+=-10-lu(f'{W}/voix.wav')
n=len(segs)
ff(*entrees,'-i',f'{W}/voix.wav','-filter_complex',';'.join(f)+';'+''.join(f'[v{i}]'for i in range(n))+f'concat=n={n}:v=1:a=0[v]','-map','[v]','-map',f'{n}:a','-c:v','libx264','-preset','medium','-crf','22','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT)
for s in segs:print(s[0],round(s[1],2),round(s[2]/FPS,2))
