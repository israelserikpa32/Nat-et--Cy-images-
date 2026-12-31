// Montage « essais » : images composées dans travail/p (plaques.py) + caméra, éclats et sous-titres. 1080x1920, 30 i/s.
const C=document.getElementById('c'),g=C.getContext('2d'),W=1080,H=1920,FIN=36.95,NF=1139,CY='#35F3E6';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,d)=>cl((t-a)/d),oE=p=>p>=1?1:1-2**(-10*p),oC=p=>1-(1-p)**3,io=p=>p<.5?4*p**3:1-(-2*p+2)**3/2,ha=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
const cache=new Map();function img(i){const k=`travail/p/${String(i).padStart(5,'0')}.jpg`;if(cache.has(k))return cache.get(k);const m=new Image();m.src=k;const p=m.decode().then(()=>m);cache.set(k,p);if(cache.size>8)cache.delete(cache.keys().next().value);return p}
// une ligne = un écran : début de chaque mot (s), * = mot fort
const CAP=[
["Alors, on va|faire des petits|*essais",[-.4,-.4,-.4,-.4,-.4,-.4,-.4]],
["*Claude,",[1.76]],["change|*l'arrière-plan",[2.44,3.1]],["Mets-y une|*forêt",[3.87,4.64,4.83]],
["et qu'on sente|bien le bruit de|*la forêt",[5.38,5.5,5.72,6.06,6.34,6.57,6.86,6.95,7.14]],["les|*animaux",[7.77,7.98]],["les|*rivières|et tout",[8.6,8.78,9.21,9.27]],
["Maintenant,|change|*l'arrière-plan",[9.56,10.07,10.82]],["mets-y un|*désert",[11.53,12.22,12.38]],["et qu'on sente|bien le bruit|*du désert",[13.05,13.14,13.4,13.71,13.88,14.07,14.65,14.79]],
["Maintenant,|change|*l'arrière-plan",[15.2,15.94,16.3]],["mets-y une|*plage",[16.92,17.75,17.94]],["C'est-à-dire|qu'on sente",[18.42,18.68,18.93]],["que je suis|*à la plage",[19.12,19.25,19.31,19.46,19.52,19.65]],["*Voilà",[20.1]],
["Maintenant,|remets",[20.46,20.91]],["l'arrière-plan|*normal",[21.33,21.76]],["*la maison",[22.17,22.36]],
["Crée un|*personnage",[22.92,23.3,23.42]],["Utilise un|*logo",[24.1,24.39,24.49]],["mais crée un|*personnage",[24.89,25.06,25.52,25.6]],["dans|*la main",[26.67,26.8,26.93]],
["et qu'il|*saute",[27.33,27.44,27.76]],["de ma main|pour|*descendre",[27.95,28.05,28.18,28.39,28.5]],
["Maintenant que|je pose|*ma main",[29.1,29.35,29.46,29.61,29.78,29.92]],["qu'il saute sur|*cette main-là",[30.1,30.37,30.56,30.65,30.86]],["qu'il demeure|toujours sur|*ma main",[31.34,31.51,31.76,31.95,32.08,32.21]],
["*Maintenant",[33.64]],["qu'il reste|en|*lévitation",[34.23,34.36,34.51,34.6]],["et qu'il|*disparaisse",[35.5,35.6,35.74]]
].map(([s,T])=>{let k=0;const L=s.split('|').map(l=>{const st=l[0]=='*';return{st,w:(st?l.slice(1):l).split(' ').map(x=>({x,t:T[k++]}))}});if(k!=T.length)throw new Error(s+' '+k+'/'+T.length);return{t:T[0],L}});
CAP.forEach((c,i)=>{const n=i+1<CAP.length?CAP[i+1].t:FIN,d=c.L.at(-1).w.at(-1).t+1.15;c.e=i?Math.min(n,d):n-.03});
function captions(t){
  const c=CAP.find(c=>t>=c.t&&t<c.e);if(!c)return;const out=cl((c.e-t)/.08);let y=90,n=0;
  for(const L of c.L){const big=L.st;let fs=big?142:70;const f=()=>{g.font=`${big?700:500} ${fs}px K`;g.letterSpacing=`${-fs*(big?.04:.02)}px`};f();let sp=fs*.24;const tot=()=>L.w.reduce((a,w)=>a+g.measureText(w.x).width,0)+sp*(L.w.length-1);if(tot()>930){fs*=930/tot();sp=fs*.24;f()}
    const larg=tot();let x=(W-larg)/2;y+=big?fs*.9:fs*.72;
    for(const w of L.w){f();const wd=g.measureText(w.x).width,p=P(t,w.t,big?.3:.2);n++;
      if(p>0){g.save();g.globalAlpha=cl(p*2.4)*out;g.textAlign='center';const X=x+wd/2;g.lineJoin='round';
        if(big){const q=oE(p);g.translate(X,y+(1-q)*fs*.6);g.scale(1+.14*(1-q),1+.32*(1-q));g.filter=p<.45?`blur(${(1-p/.45)*12}px)`:'none';
          g.shadowColor='rgba(0,16,22,.75)';g.shadowBlur=26;g.shadowOffsetY=6;g.strokeStyle='rgba(2,34,42,.9)';g.lineWidth=fs*.1;g.strokeText(w.x,0,0);g.shadowOffsetY=0;g.shadowColor='#00D5D2';g.shadowBlur=30+8*Math.sin(t*9);g.fillStyle=CY;g.fillText(w.x,0,0);g.shadowColor='transparent';const G=g.createLinearGradient(0,-fs*.75,0,0);G.addColorStop(0,'#D6FFFC');G.addColorStop(1,'#25E8DD');g.fillStyle=G;g.fillText(w.x,0,0)}
        else{const q=oC(p);g.translate(X+(ha(n+c.t)-.5)*60*(1-q),y+(ha(n*3+c.t)-.5)*70*(1-q));g.filter=p<.5?`blur(${(1-p*2)*5}px)`:'none';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=16;g.shadowOffsetY=3;g.strokeStyle='rgba(6,20,26,.82)';g.lineWidth=fs*.13;g.strokeText(w.x,0,0);g.shadowColor='transparent';g.fillStyle='#fff';g.fillText(w.x,0,0)}
        g.restore()}
      x+=wd+sp}
    y+=big?fs*.16:fs*.22}
  g.letterSpacing='0px'}
// coupes (carte.json), zooms d'appui, secousses
const CUT=[0,1.733,3.767,4.6,5.367,7.767,8.6,9.533,11.467,13.033,15.2,18.433,20.1,20.433,20.833,22.167,22.867,23.3,24.067,24.867,25.533,27.267,29.1,31.333,35.433,99];
const PU=[[1.26,.1],[1.76,.13],[4.83,.12],[7.98,.08],[8.8,.07],[12.38,.12],[17.94,.12],[20.1,.07],[22.36,.1],[23.42,.07],[25.62,.07],[36.33,.14]];
const SEC=[[0,18,.3],[4.72,12,.3],[12.3,14,.45],[17.9,16,.45],[22.3,14,.25],[24.53,12,.25],[28.47,14,.3],[30.87,13,.3],[36.33,20,.4]];
function cam(t){const i=CUT.findIndex((c,j)=>t>=c&&t<CUT[j+1]),a=CUT[i],d=Math.min(CUT[i+1],38)-a,perso=t>22.8;           // plans du personnage : cadre plus stable, on voit les mains
  let s=perso?1.015+.025*P(t,a,d):(i%2?1.09:1.02)+.045*(i%2?-1:1)*P(t,a,d),b=0,dx=Math.sin(t*1.9)*(perso?3:7),dy=Math.cos(t*1.5)*(perso?3:6);
  if(t<.45){const p=oE(P(t,0,.42));s*=1+.3*(1-p);b=.07*(1-p)}
  for(const[c,v]of PU)if(t>=c&&t<c+.6){const p=P(t,c,.6);s*=1+v*(perso&&t<36?.7:1)*(p<.14?p/.14:1-io((p-.14)/.86))}
  if(t>36.9)s*=1+.05*io(P(t,36.9,1.06));
  for(const[c,v,d]of SEC)if(t>=c&&t<c+d){const q=v*(1-P(t,c,d)),n=Math.floor(t*30);dx+=(ha(n)-.5)*2*q;dy+=(ha(n+9)-.5)*2*q}
  return{s:Math.max(s,1.012),b,dx,dy,cy:perso?1250:820}}
window.renderAt=async t=>{const i=cl(Math.round(t*30),0,NF-1),m=await img(i),k=cam(t);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';
  const D=(s,a)=>{const mx=(s-1)*540,my1=(s-1)*k.cy,my2=(s-1)*(H-k.cy),dx=cl(k.dx,-mx,mx),dy=cl(k.dy,-my2,my1);g.globalAlpha=a;g.drawImage(m,540-540*s+dx,k.cy-k.cy*s+dy,W*s,H*s)};
  g.imageSmoothingQuality='high';D(k.s,1);if(k.b>.01)for(let j=1;j<9;j++)D(k.s*(1+k.b*j/9),1/(j+1));g.globalAlpha=1;
  const v=g.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.26)');g.fillStyle=v;g.fillRect(0,0,W,H);
  if(t<.2){g.fillStyle=`rgba(255,255,255,${.18*(1-t/.2)})`;g.fillRect(0,0,W,H)}
  captions(t);
  if(t>37.75){g.fillStyle=`rgba(0,0,0,${P(t,37.75,.2)})`;g.fillRect(0,0,W,H)}};
window.ready=document.fonts.load('700 80px K').then(()=>document.fonts.load('500 80px K'));
