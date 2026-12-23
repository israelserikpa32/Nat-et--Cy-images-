import re,subprocess,json
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
d=[max(dur(f'c{i}.mp3')+.3,m) for i,m in zip((1,2,3,4),(2.3,2.2,2.6,3.9))]
LS=round(sum(d),3); shift=round(LS-6.5,3)
s=open('ad2.base.html').read()
# scène 4 : vitrines produits
a=s.index("const L=[['Vêtements'"); b=s.index("h+=`<div class=sc id=s5>")
new='''const card=(id,src,w,hh)=>`<img id=${id} src=img/${src}.jpg style="left:${540-w/2}px;top:${1020-hh/2}px;width:${w}px;height:${hh}px;object-fit:cover;border-radius:40px;border:10px solid #fff;box-shadow:0 40px 90px #000b">`;
const CL=['28649427','13530000','40523255','15957898','4947543'],BJ=['36160929','29502932','37485314','29502314'],AC=['39457487','8989539','2965276','27100517'],CI=['DUBAÏ','TURQUIE','DAKAR','CHINE'],RK=['4947543','36200256','29502932','8989539'];
const title=(id,t,size)=>tx(id,120,size,t,'A','text-shadow:0 10px 40px #000b');
sc(4,`<div class=fill id=q0>`+CL.map((n,i)=>card('v'+i,n,640,1180)).join('')+title('t0','Vêtements',230)+tx('u0',1700,88,'qui te mettent en valeur','g','font-family:S')+`</div>`
+`<div class=fill id=q1 style="background:radial-gradient(circle at 50% 55%,#4a1030,#0b0207 75%)">`+BJ.map((n,i)=>card('b'+i,n,900,1150)).join('')+title('t1','Bijoux',300).replace('class="e A"','class="e A" data-gold')+tx('u1',1690,110,'qui brillent','g','font-family:S')+`</div>`
+`<div class=fill id=q2>`+AC.map((n,i)=>`<img id=a${i} src=img/${n}.jpg style="left:${40+(i%2)*520}px;top:${420+Math.floor(i/2)*660}px;width:480px;height:620px;object-fit:cover;border-radius:36px;border:8px solid #fff;box-shadow:0 30px 60px #000a">`).join('')+title('t2','Accessoires',190)+tx('u2',1750,86,'qui complètent ton style','g','font-family:S')+`</div>`
+`<div class=fill id=q3>`+tx('t3',130,84,'ARRIVAGES DE','A','color:#ff9cc8;letter-spacing:6px')+CI.map((n,i)=>`<div id=r${i} style="position:absolute;left:50px;top:${330+i*380}px;width:980px;height:340px"><img src=img/${RK[i]}.jpg style="left:0;top:0;width:980px;height:340px;object-fit:cover;border-radius:36px;border:8px solid #fff;filter:brightness(.62)"><div class=A style="position:absolute;width:100%;top:70px;text-align:center;font-size:150px;text-shadow:0 8px 30px #000">${n}</div></div>`).join('')+`</div>`);
for(const e of document.querySelectorAll('[data-gold]'))e.style.color='#ffd36b';
'''
s=s[:a]+new+s[b:]
a=s.index(" if(n==5){"); b=s.index(" if(n==6){")
D=json.dumps(d)
new=''' if(n==5){const D=%s;let k=0,v=u;while(k<3&&v>=D[k]){v-=D[k];k++}
  for(let i=0;i<4;i++)$('q'+i).style.display=i==k?'block':'none';
  $('q'+k).style.transform=`scale(${1.12-.12*out(v/.3)})`;$('q'+k).style.filter=v<.12?'blur(14px)':'';
  const glint=(cx,cy)=>{seed=Math.floor(t*8)+5;fx.fillStyle='#fff';for(let i=0;i<0;i++);};
  if(k<2){const N=k?4:5,p=k?'b':'v',step=D[k]/N,j=Math.min(N-1,Math.floor(v/step)),q=j==0?0:j-1+out((v-j*step)/.22);
   for(let i=0;i<N;i++){const x=i-q,a=Math.abs(x),el=$(p+i);el.style.zIndex=50-Math.round(a*10);set(p+i,k?`translateX(${x*980}px) rotate(${x*10}deg) scale(${1-.25*cl(a)+.05*(v%%step)})`:`perspective(1800px) translateX(${x*470}px) translateZ(${-a*380}px) rotateY(${-x*36}deg)`,cl(2-a*.7))}
   pop('t'+k,v,0);set('u'+k,'none',cl((v-.35)/.25))}
  if(k==2){for(let i=0;i<4;i++){const at=.08+i*.35;set('a'+i,`translate(${(i%%2?1:-1)*700*(1-out((v-at)/.4))}px,${12*Math.sin(v*3+i)}px) rotate(${(i%%3-1)*4+(i%%2?25:-25)*(1-out((v-at)/.4))}deg)`,cl((v-at)/.1))}pop('t2',v,0);set('u2','none',cl((v-.8)/.25))}
  if(k==3){pop('t3',v,0);[.35,1.1,1.95,2.75].forEach((at,i)=>swipe('r'+i,v,at,i%%2?1100:-1100,0,.35))}}
'''%D
s=s[:a]+new+s[b:]
s=s.replace("const cuts=[0,1.3,2.3,5.2,6.7,9.2,15.7,16.4,18.4]",f"const cuts=[0,1.3,2.3,5.2,6.7,9.2,{15.7+shift},{16.4+shift},{18.4+shift}]")
# éclairs aux changements de vitrine
marks=[round(9.2+sum(d[:i]),3) for i in (1,2,3)]
s=s.replace("$('fl').style.opacity=[2.3,5.2,6.7,9.2,15.7,16.4,18.4]",f"$('fl').style.opacity=[2.3,5.2,6.7,9.2,{marks[0]},{marks[1]},{marks[2]},{15.7+shift},{16.4+shift},{18.4+shift}]")
open('ad2.html','w').write(s)
# son
total=round(23.5+shift,2); L=10.7
starts=[L+sum(d[:i])+.05 for i in range(4)]
vo=[('1',1.55),('2',3.9),('3',6.85),('4',8.35)]+[(f'c{i+1}',starts[i]) for i in range(4)]+[('6',18.0+shift),('7',20.0+shift)]
fx=[(1523,1.27,.9,1.2),(1143,1.47,.8,1.6),(1492,3.85,.7,1.5),(1430,6.75,.9,.8),(2350,8.15,.55,1.6),(1490,10.5,.7,1.2)]
for i in range(1,4): fx.append((1492,L+sum(d[:i])-.2,.55,.9))
for i in range(4): fx.append((1430,L+i*d[0]/5+.02 if i else L,.4,.5))
fx+=[(2350,L+d[0],.5,1.2)]+[(3005,L+d[0]+d[1]+.08+i*.35,.45,.6) for i in range(4)]+[(3005,L+sum(d[:3])+x,.5,.6) for x in (.35,1.1,1.95,2.75)]
fx+=[(1486,17.05+shift,.7,1.6),(788,17.9+shift,.7,2.0),(110,20.8+shift,.45,2.0)]
cmd=['ffmpeg','-y','-v','error','-i','mus/113.mp3']
for n,_ in vo: cmd+=['-i',f'{n}.mp3']
for f in fx: cmd+=['-i',f'sfx/{f[0]}.mp3']
cmd+=['-i','hook.wav']
st='aformat=sample_rates=44100:channel_layouts=stereo';fc=[];N=len(vo)
for i,(_,t) in enumerate(vo): fc.append(f'[{i+1}:a]{st},adelay={int(t*1000)}:all=1[v{i}]')
fc.append(''.join(f'[v{i}]' for i in range(N))+f'amix=inputs={N}:normalize=0,apad=whole_dur={total},volume=1.3,asplit=2[vo][key]')
fc.append(f'[0:a]{st},atrim=0:{total-1.3},volume=0.35,adelay=1300:all=1,afade=t=out:st={total-1.2}:d=1.2[mu]')
fc.append('[mu][key]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=300[duck]')
for i,(n,t,g,du) in enumerate(fx): fc.append(f'[{N+1+i}:a]{st},atrim=0:{du},afade=t=out:st={du*.7}:d={du*.3},volume={g},adelay={int(t*1000)}:all=1[f{i}]')
fc.append(f'[{N+1+len(fx)}:a]{st}[hk]')
fc.append('[vo][duck][hk]'+''.join(f'[f{i}]' for i in range(len(fx)))+f'amix=inputs={len(fx)+3}:normalize=0,atrim=0:{total},loudnorm=I=-14:TP=-1.5:LRA=11[a]')
subprocess.run(cmd+['-filter_complex',';'.join(fc),'-map','[a]','-ar','44100','mix.wav'],check=True)
r=open('render2.js').read(); open('render2.js','w').write(re.sub(r'i<\d+;',f'i<{round(total*30)};',r))
print('durées',d,'total',total,'spécimens à',[round(1.5+9.2+sum(d[:i])+d[i]*.7,2) for i in range(4)])
