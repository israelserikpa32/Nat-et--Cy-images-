"""Mixage Coquette Boutique : musique Mixkit 744, effets Mixkit, voix ElevenLabs.
Lit src/coquette/timeline.json : image et son partagent les mêmes repères."""
import json,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
TL=json.load(open('../src/coquette/timeline.json'));k=TL['k'];D=TL['duration'];DR=TL['drop'];K=lambda n:DR+n*TL['beat']
PIC={110:.32,1143:.59,1430:.17,1485:.13,1486:.64,1490:.71,1492:1.10,1714:1.12,2350:.46,3005:.06,759:.06,2369:0}  # instant du pic dans chaque son
fx=[(1714,.75,.35,1.2),(1492,2.2,.55,.25),(1143,DR,.75,1.3),(759,DR,.6,1.2),(3005,K(k['name']),.35,.2),
    (1490,K(k['looks'])-.05,.8,.4),(1486,K(k['looks'])+.1,.35,.8)]
fx+=[(2369,K(k['paint'][0])+.1,1.9,1.05),(2369,K(k['paint'][2])+.05,1.9,1.05),(1490,K(k['paint'][3])+.3,.5,.3)]
fx+=[(1490,K(b)-.02,.8,.4) for b in k['look'][1:]]+[(1430,K(b)+.06,.4,.35) for b in k['look']]
fx+=[(1492,K(k['shoes'])-.02,.45,.3)]+[(759,K(b)+.04,.38,.5) for b in k['shoe']]+[(1490,K(b)-.12,.6,.3) for b in k['shoe'][1:]]+[(1490,K(k['trio']),.7,.4)]+[(3005,K(k['trio'])+.12+i*.12,.4,.2) for i in range(3)]
fx+=[(1492,K(k['bags']),.55,.3)]+[(1490,K(b)-.02,.7,.4) for b in k['bag'][1:]]+[(1485,K(b)+.3,.3,.3) for b in k['bag']]
fx+=[(1492,K(k['tag'])-.15,.5,.3),(1143,K(k['tag'])+.1,.4,1.2)]+[(3005,K(k['tag'])+.05+i*.1,.3,.2) for i in range(4)]
fx+=[(1486,K(k['end']),.45,1.0),(2350,K(k['end'])+.35,.5,1.8),(3005,K(k['phone']),.5,.2),(1430,K(k['tap']),.55,.35),(110,K(k['tap'])+.1,.28,1.6),(1430,K(k['tap']+3),.45,.35)]
S='aformat=sample_rates=48000:channel_layouts=stereo';vo=TL['vo'];N=len(vo)
c=['ffmpeg','-y','-v','error']
for n,_ in vo:c+=['-i',f'vo/{n}.mp3']
for f in fx:c+=['-i',f'sfx/{f[0]}.mp3']
c+=['-ss',f'{0.3135+16*60/123-DR:.4f}','-i','musique-744.mp3']   # le 17e temps du morceau tombe sur le « drop »
M=f'[{N+len(fx)}:a]'
g=[f'{M}{S},asplit=2[m1][m2]',
   f'[m1]atrim=0:{DR-.12},lowpass=f=420,afade=t=in:d=0.15,afade=t=out:st={DR-.3}:d=0.16,volume=0.75[in]',
   f"[m2]volume='if(lt(t,{DR-.01}),0,0.62)':eval=frame,atrim=0:{D},afade=t=out:st={D-1.1}:d=1.1[mu]",'[in][mu]amix=inputs=2:normalize=0[bed]']
for i,(_,t) in enumerate(vo):g.append(f'[{i}:a]{S},adelay={int(t*1000)}:all=1[v{i}]')
g.append(''.join(f'[v{i}]' for i in range(N))+f'amix=inputs={N}:normalize=0,apad=whole_dur={D},volume=1.75,asplit=2[vo][key]')
g.append('[bed][key]sidechaincompress=threshold=0.035:ratio=5:attack=15:release=220[dk]')
for i,(n,t,v,d) in enumerate(fx):
    s=max(0,PIC[n]-t);a=t-PIC[n]+s;L=PIC[n]-s+d
    g.append(f'[{N+i}:a]{S},atrim={s}:{s+L},asetpts=PTS-STARTPTS,{'lowpass=f=2800,' if n==2369 else ''}afade=t=out:st={L-d*.6:.3f}:d={d*.6:.3f},volume={v},adelay={int(a*1000)}:all=1[f{i}]')
g.append('[vo][dk]'+''.join(f'[f{i}]' for i in range(len(fx)))+f'amix=inputs={len(fx)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.8:level=disabled[a]')
subprocess.run(c+['-filter_complex',';'.join(g),'-map','[a]','-ar','48000','../public/coquette/mix.wav'],check=True)
