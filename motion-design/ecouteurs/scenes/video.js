// Montage ecouteurs ANC : 1080x1920, 30 i/s, 30,6 s. Images dans travail/f, detourage dans travail/a (voir conforme.py).
const C=document.getElementById('c'),g=C.getContext('2d'),W=1080,H=1920,NF=820,FIN=27.333;
// A COMPLETER par le client : numero affiche sur la carte de fin ('' = pas de numero)
const NUMERO='';
const OR=['#FFE27A','#FF9A1F'],RG=['#FF6B5E','#E3001B'],VT=['#9BFF9E','#17C653'];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),li=(a,b,p)=>a+(b-a)*p,P=(t,a,d)=>cl((t-a)/d);
const oE=p=>p>=1?1:1-2**(-10*p),oC=p=>1-(1-p)**3,iC=p=>p**3,oB=p=>1+2.7*(p-1)**3+1.7*(p-1)**2,io=p=>p<.5?4*p**3:1-(-2*p+2)**3/2;
const cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},T1=cv(),t1=T1.getContext('2d'),T2=cv(),t2=T2.getContext('2d');
const cache=new Map();
function img(d,i,e){const k=`travail/${d}/${String(i).padStart(5,'0')}.${e}`;if(cache.has(k))return cache.get(k);const m=new Image();m.src=k;const p=m.decode().then(()=>m);cache.set(k,p);if(cache.size>14)cache.delete(cache.keys().next().value);return p}
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);f();g.restore()};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const gr=(c,y0,y1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);return q};
const ha=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};

// ---------- mots (fin de chaque mot relevee sur la voix montee)
const MOTS=[.08,.3,.58,.7,.94,1.06,1.28,1.34,1.5,1.74,1.82,1.88,1.98,2.08,2.38,2.66,2.76,2.94,3.26,3.48,3.56,3.76,3.9,3.92,3.98,4.16,4.32,4.72,4.76,5.04,5.12,5.36,5.72,5.84,6.04,6.28,6.48,6.6,6.66,6.82,7.2,7.26,7.42,7.76,8.14,8.3,8.54,8.66,8.92,9.06,9.42,9.9,9.96,10.14,10.28,10.38,10.48,10.58,11.08,11.18,11.3,11.48,11.58,11.84,11.92,12.08,12.36,12.4,12.5,12.98,13.1,13.28,13.34,13.48,13.82,13.92,14.02,14.16,14.4,14.52,14.78,15.16,15.22,15.32,15.72,15.94,16.38,16.48,16.64,17.22,17.4,17.48,17.84,17.98,18.38,18.54,18.72,18.84,19,19.06,19.22,19.26,19.36,19.66,19.84,19.94,20.42,20.58,20.66,20.74,20.86,20.9,21.02,21.34,21.42,21.54,21.92,22.22,22.3,22.42,22.56,22.74,22.92,23.28,23.38,23.82,23.9,23.98,24.28,24.4,25.14,25.56,26.16,26.36,26.94,27.1];
// une ligne = un ecran ; * or, ! rouge, + vert ; un mot affiche = un mot prononce
const TXT=`Chaque matin
je sortais mes|*écouteurs
de la|*poche
et ce que|je trouvais
c'était|!un gros|!nœud
Un côté|!ne marche|!plus
je suis obligé|!de racheter
un nouveau|!à chaque|!fois
Ça fait|*des années
que je|*les utilise
et j'en avais|!marre
Mais depuis|que j'utilise
ces écouteurs|*ANC
je n'ai plus|ce genre de|+problème
Dès que j'ouvre|*le boîtier
se connecte|*directement
à mon|*téléphone
et grâce à|*son écran
je peux avoir accès|à plusieurs|*applications
de mon|*téléphone
à partir de|*mes écouteurs
Avec une|*autonomie
de|*24 heures
j'ai plus besoin|de toucher
à mon|*téléphone
lorsqu'il est|+connecté
Alors si|*toi aussi
tu es fatigué|de ces écouteurs|!filaires
qui ne font|que|!se casser
et|!s'emmêler
je te conseille
les écouteurs|*Bluetooth|*ANC
qui faciliteront|*ta vie`.split('\n');
let k=0;const CAP=TXT.map(l=>{const L=l.split('|').map(s=>{const st='*!+'.includes(s[0])?s[0]:'';return{st,w:(st?s.slice(1).toUpperCase():s).split(' ').map(x=>({x,t:MOTS[k++]-.04}))}});return{t:L[0].w[0].t,L}});
if(k!==MOTS.length)throw new Error(`mots ${k} / ${MOTS.length}`);
CAP.forEach((c,i)=>c.e=i+1<CAP.length?CAP[i+1].t:FIN);
function captions(t,clair,y0=1395){
  const c=CAP.find(c=>t>=c.t&&t<c.e);if(!c)return;
  const out=c.e-t<.07?(c.e-t)/.07:1;let y=y0;
  for(const L of c.L){
    const big=!!L.st;let fs=big?138:70;const f=()=>g.font=`${big?900:500} ${fs}px K`;f();
    let sp=fs*.26,tot=()=>L.w.reduce((a,w)=>a+g.measureText(w.x).width,0)+sp*(L.w.length-1);
    if(tot()>940){fs*=940/tot();sp=fs*.26;f()}
    let x=(W-tot())/2;y+=big?fs*.86:fs*.55;
    for(const w of L.w){const wd=g.measureText(w.x).width,p=P(t,w.t,.2);
      if(p>0){g.save();g.globalAlpha=cl(p*2.2)*out;g.translate(x+wd/2,y+(1-oB(p))*(big?34:22));const s=big?li(1.35,1,oC(p)):li(.85,1,oB(p));g.scale(s,s);
        g.filter=p<.5?`blur(${(1-p*2)*7}px)`:'none';g.textAlign='center';g.textBaseline='alphabetic';
        g.shadowColor=clair?'rgba(0,0,0,.12)':'rgba(0,0,0,.75)';g.shadowBlur=clair?8:22;g.shadowOffsetY=clair?3:6;
        if(!clair){g.lineJoin='round';g.lineWidth=big?12:7;g.strokeStyle='rgba(10,8,14,.55)';g.strokeText(w.x,0,0)}
        g.fillStyle=big?gr({'*':clair?['#FF9A1F','#E85D00']:OR,'!':RG,'+':VT}[L.st],-fs*.75,0):clair?'#17171C':'#fff';g.fillText(w.x,0,0);g.restore()}
      x+=wd+sp}
    y+=big?fs*.1:fs*.42}
}
// ---------- camera
const Z=[5.6,11,20.333,26.1];           // zooms flous
const FL=[3.233,17.133];                // flashs blancs
const LK=[8.067,23.733];                // halos orange
const PU=[[2.9,.1],[7.72,.2],[9.38,.1],[13.4,0],[16.6,.08],[19.94,.08],[20.64,.13],[22.9,.13],[25.52,.1],[27.08,.12]]; // coups de zoom sur un mot
const CUT=[0,3.233,5.6,8.067,11,15.667,17.133,20.333,23.733,26.1,99];
function cam(t){
  const i=CUT.findIndex((c,j)=>t>=c&&t<CUT[j+1]),a=CUT[i],d=Math.min(CUT[i+1],FIN)-a;let s=(i%2?1.09:1.02)+.05*(i%2?-1:1)*P(t,a,d),b=0,dx=Math.sin(t*1.9)*7,dy=Math.cos(t*1.5)*6,r=Math.sin(t*1.1)*.004;
  for(const c of Z){if(t<c&&t>c-.14){const p=iC(P(t,c-.14,.14));s*=1+.4*p;b=.22*p}if(t>=c&&t<c+.32){const p=oE(P(t,c,.32));s*=1+.6*(1-p);b=.26*(1-p)}}
  for(const[c,v]of PU)if(t>=c&&t<c+.6){const p=P(t,c,.6);s*=1+v*(p<.12?p/.12:1-io((p-.12)/.88))}
  if(t<.3)s*=1+.22*(1-oE(P(t,0,.3)));
  for(const[c,v,d]of[[0,20,.35],[3.56,16,.4],[7.74,24,.45],[22.92,20,.4]])if(t>=c&&t<c+d){const q=v*(1-P(t,c,d)),n=Math.floor(t*30);dx+=(ha(n)-.5)*2*q;dy+=(ha(n+9)-.5)*2*q}
  return{s:Math.max(s,1.012),b,dx,dy,r}
}
function drawCam(c,m,k,blur=true){ // zoom centre sur le visage
  const n=blur&&k.b>.004?9:1;c.save();
  for(let i=0;i<n;i++){const s=k.s*(1+k.b*(i/n));c.globalAlpha=1/(i+1);c.setTransform(1,0,0,1,0,0);c.translate(540+k.dx,700+k.dy);c.rotate(k.r);c.scale(s,s);c.drawImage(m,-540,-700,W,H)}
  c.restore()}
// tout ce que dessine f() passe derriere la personne
function derriere(m,a,k,f){f();t1.save();t1.setTransform(1,0,0,1,0,0);t1.globalCompositeOperation='source-over';t1.clearRect(0,0,W,H);t1.restore();drawCam(t1,m,k,false);
  t2.setTransform(1,0,0,1,0,0);t2.clearRect(0,0,W,H);drawCam(t2,a,k,false);t1.save();t1.globalCompositeOperation='destination-in';t1.drawImage(T2,0,0);t1.restore();g.drawImage(T1,0,0)}
// video vivante dans une forme : p=0 plein ecran, p=1 forme finale {x,y,w,h,r,rot}, visage au centre
function forme(m,p,o,bord){const x=li(540,o.x,p),y=li(960,o.y,p),w=li(W,o.w,p),h=li(H,o.h,p),r=li(0,o.r,Math.min(1,p*1.6));
  g.save();g.translate(x,y);g.rotate((o.rot||0)*p);if(bord){g.shadowColor=bord;g.shadowBlur=60*p}rr(-w/2,-h/2,w,h,r);g.fillStyle='#000';g.fill();g.shadowBlur=0;g.clip();
  const s=Math.max(w/W,h/H)*li(1,o.z||1.25,p),cy=li(960,o.cy||600,p);g.scale(s,s);g.drawImage(m,-540,-cy,W,H);g.restore();
  if(bord&&p>.3){g.save();g.translate(x,y);g.rotate((o.rot||0)*p);rr(-w/2,-h/2,w,h,r);g.lineWidth=7;g.strokeStyle=bord;g.globalAlpha=p;g.stroke();g.restore()}}
// ---------- dessins
function sombre(t,c='#FF8A1F'){g.fillStyle='#08070C';g.fillRect(0,0,W,H);const q=g.createRadialGradient(540,780,40,540,780,900);q.addColorStop(0,c+'55');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.strokeStyle=c+'2e';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.arc(540,780,330+i*150+((t*60)%150),0,7);g.stroke()}
  for(let i=0;i<34;i++){const y=(ha(i)*H-t*(40+90*ha(i+50))+H*9)%H;g.globalAlpha=.25+.5*ha(i+7);g.fillStyle=c;g.beginPath();g.arc(ha(i+20)*W,y,2+4*ha(i+3),0,7);g.fill()}g.globalAlpha=1}
const NOEUD=[...Array(420).keys()].map(i=>{const a=i/420*Math.PI*2*5.5,r=.72+.28*Math.sin(a*1.62)+.14*Math.sin(a*3.1);return[r*Math.cos(a*1.03+Math.sin(a*.7)*.6),r*Math.sin(a*.91+.4)]});
function ligne(pts,p,l,c='#F4F4F7'){const n=Math.max(2,Math.floor(pts.length*p));for(const[w,s]of[[l+9,'rgba(0,0,0,.45)'],[l,c],[l*.3,'rgba(255,255,255,.7)']]){g.beginPath();pts.slice(0,n).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.lineWidth=w;g.strokeStyle=s;g.lineCap=g.lineJoin='round';g.stroke()}return pts[n-1]}
function noeud(x,y,rx,ry,p,t,l=15){if(p<=0)return;const q=NOEUD.map(([a,b],i)=>[x+a*rx+Math.sin(t*6+i*.1)*5,y+b*ry+Math.cos(t*5+i*.13)*5]);const e=ligne(q,p,l);at(e[0],e[1],.55,t,()=>oreil())}
function oreil(c='#fff'){ // ecouteur filaire
  g.fillStyle=c;g.strokeStyle='#C9CBD3';g.lineWidth=5;rr(-16,-8,32,120,16);g.fill();g.stroke();g.beginPath();g.ellipse(0,-22,52,46,-.3,0,7);g.fill();g.stroke();g.fillStyle='#3a3b44';g.beginPath();g.ellipse(-14,-26,20,24,-.3,0,7);g.fill()}
const pend=(z,s,t)=>at(z[0],z[1],s,Math.PI+.14*Math.sin(t*6),()=>{g.translate(0,-108);oreil()});
function croix(s,c='#F0142F'){g.lineCap='round';for(const[w,q]of[[42,'#fff'],[28,c]]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(-s,-s);g.lineTo(s,s);g.moveTo(s,-s);g.lineTo(-s,s);g.stroke()}}
function badge(c,f,r=92){g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.shadowOffsetY=10;g.fillStyle=gr(c,-r,r);rr(-r,-r,r*2,r*2,r*.52);g.fill();g.shadowColor='transparent';g.fillStyle=g.strokeStyle='#fff';g.lineWidth=13;g.lineCap=g.lineJoin='round';f()}
const I={
 bt(){g.lineWidth=12;g.beginPath();g.moveTo(-28,-26);g.lineTo(28,26);g.lineTo(0,54);g.lineTo(0,-54);g.lineTo(28,-26);g.lineTo(-28,26);g.stroke()},
 tel(){rr(-32,-56,64,112,14);g.stroke();g.beginPath();g.arc(0,36,5,0,7);g.fill()},
 mus(){g.beginPath();g.moveTo(-18,34);g.lineTo(-18,-38);g.lineTo(34,-50);g.lineTo(34,22);g.stroke();g.beginPath();g.ellipse(-32,36,17,13,-.3,0,7);g.ellipse(20,24,17,13,-.3,0,7);g.fill()},
 cam(){rr(-48,-28,96,68,14);g.stroke();g.beginPath();g.arc(0,6,17,0,7);g.stroke();rr(-18,-46,36,16,5);g.fill()},
 app(){g.beginPath();g.moveTo(-36,-40);g.quadraticCurveTo(-46,44,40,38);g.lineTo(42,14);g.lineTo(16,6);g.lineTo(4,18);g.quadraticCurveTo(-14,8,-20,-8);g.lineTo(-8,-18);g.lineTo(-14,-42);g.closePath();g.fill()},
 msg(){rr(-48,-40,96,68,22);g.fill();g.beginPath();g.moveTo(-26,20);g.lineTo(-32,50);g.lineTo(4,24);g.fill()},
 vol(){g.beginPath();g.moveTo(-46,-16);g.lineTo(-24,-16);g.lineTo(2,-40);g.lineTo(2,40);g.lineTo(-24,16);g.lineTo(-46,16);g.closePath();g.fill();g.beginPath();g.arc(8,0,24,-.9,.9);g.moveTo(34,-36);g.arc(4,0,46,-.9,.9);g.stroke()},
 ok(){g.lineWidth=20;g.beginPath();g.moveTo(-40,2);g.lineTo(-10,34);g.lineTo(44,-32);g.stroke()},
 cal(){rr(-50,-42,100,92,14);g.stroke();g.beginPath();g.moveTo(-50,-14);g.lineTo(50,-14);g.moveTo(-24,-56);g.lineTo(-24,-34);g.moveTo(24,-56);g.lineTo(24,-34);g.stroke()}};
const APPS=[['mus',['#FF5B7F','#E0103C']],['app',['#5BEB7C','#12B23F']],['cam',['#8FA4BC','#4B5F78']],['msg',['#58B7FF','#0A6CF0']],['vol',['#FFC54D','#FF8A00']],['cal',['#B98CFF','#6E35E8']]];
const ico=(n,x,y,s,r=0)=>{if(s>0)at(x,y,s,r,()=>badge(APPS[n][1],I[APPS[n][0]]))};
// boitier blanc a ecran, d'apres le produit filme. o = ouverture 0..1 ; ecran(x,y,w,h) dessine le contenu
function boitier(o,ecran,t){
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=70;g.shadowOffsetY=45;rr(-270,-150,540,350,140);g.fillStyle='#fff';g.fill();g.restore();
  let q=g.createLinearGradient(0,-300,0,-100);q.addColorStop(0,'#fff');q.addColorStop(1,o>.05?'#B9BDCA':'#F1F2F6');g.fillStyle=q;g.beginPath();g.roundRect(-262,li(-200,-330,o),524,240,[110,110,20,20]);g.fill();
  if(o>.3){g.globalAlpha=cl((o-.3)*2);g.fillStyle='rgba(120,125,145,.28)';g.beginPath();g.roundRect(-232,-302,464,190,[88,88,10,10]);g.fill();g.globalAlpha=1}
  if(o>.4)for(const s of[-1,1])at(s*105,-110-78*cl((o-.4)/.6),1,s*.12,()=>{g.fillStyle='#fff';g.strokeStyle='#CDD0DA';g.lineWidth=4;g.beginPath();g.ellipse(0,0,58,50,0,0,7);g.fill();g.stroke();rr(-22,20,44,90,20);g.fill();g.stroke();g.fillStyle='#22232b';rr(-6-s*22,-18,12,34,6);g.fill()});
  q=g.createLinearGradient(0,-130,0,200);q.addColorStop(0,'#fff');q.addColorStop(.6,'#F4F5F9');q.addColorStop(1,'#C6CAD6');g.fillStyle=q;g.beginPath();g.roundRect(-270,-125,540,325,[50,50,140,140]);g.fill();
  g.strokeStyle='rgba(60,60,80,.18)';g.lineWidth=3;g.beginPath();g.moveTo(-268,-112);g.lineTo(268,-112);g.stroke();
  g.fillStyle='#14161d';rr(-205,-88,410,232,58);g.fill();g.save();rr(-180,-66,360,188,34);g.clip();ecran(-180,-66,360,188);g.restore();
  g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(-205,-88);g.lineTo(-60,-88);g.lineTo(-150,144);g.lineTo(-205,144);g.fill();
  g.fillStyle='#8b8f9c';rr(-24,170,48,9,5);g.fill()}
function fondEcran(t){return(x,y,w,h)=>{const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#2B1B66');q.addColorStop(.55,'#C2417C');q.addColorStop(1,'#FF9A3D');g.fillStyle=q;g.fillRect(x,y,w,h);
  APPS.forEach((a,i)=>at(x+68+(i%3)*112,y+52+Math.floor(i/3)*86,.36*oB(P(t,.05*i,.25)),0,()=>badge(a[1],I[a[0]])))}}
// ---------- rendu
window.ready=Promise.all([document.fonts.load('500 40px K','é'),document.fonts.load('800 40px K','É'),document.fonts.load('900 40px K','Ê')]);
window.renderAt=async t=>{
  const i=Math.min(NF-1,Math.floor(t*30+1e-4)),m=await img('f',i,'jpg'),need=t>5.6&&t<FIN,a=need?await img('a',i,'png'):null,c=cam(t);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='source-over';g.shadowColor='transparent';let clair=false,cy=1395,cap=true;
  const plein=(nb=0)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);if(nb)g.filter=`grayscale(${nb}) contrast(1.15)`;drawCam(g,m,c);g.filter='none'};
  const vig=(col='0,0,0')=>{let q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,`rgba(${col},.6)`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(0,0,W,300);q=g.createLinearGradient(0,1150,0,H);q.addColorStop(0,`rgba(${col},0)`);q.addColorStop(1,`rgba(${col},.88)`);g.fillStyle=q;g.fillRect(0,1150,W,H-1150)};
  const der=f=>{derriere(m,a,c,f)};

  if(t<3.233){
    const p=t<2.3?0:oE(P(t,2.3,.6));
    if(p<=0){plein();vig();
      if(t<1.12){const e=1-iC(P(t,.95,.17)),s=li(1.06,.96,oE(P(t,0,.25)));g.save();g.globalAlpha=e;
        noeud(540,1130,500,150,li(.45,1,P(t,0,.8)),t,13);
        at(540,1130,s*(1+.25*(1-e)),-.05,()=>{g.textAlign='center';g.lineJoin='round';for(const[x,y,f,col]of[['ENCORE',-62,150,['#fff','#E8E8F0']],['EMMÊLÉS ?!',104,186,OR]]){g.font=`900 ${f}px K`;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.lineWidth=30;g.strokeStyle='#0B0910';g.strokeText(x,0,y);g.shadowColor='transparent';g.fillStyle=gr(col,y-f*.7,y);g.fillText(x,0,y)}});g.restore();cy=1440}
      else if(t>1.1)for(const s of[-1,1]){const q=[...Array(40).keys()].map(j=>[540+s*(430+40*Math.sin(j*.3+t*5)),-60+j*22]);const e=ligne(q,oC(P(t,1.12,.4)),12);pend(e,.9,t)}}
    else{sombre(t,'#FF3B30');noeud(540,760,470,430,P(t,2.42,.75),t,17);forme(m,p,{x:540,y:760,w:430,h:430,r:215,z:1.15,cy:590},'#FF3B30')}
  }else if(t<4.1){plein(1);g.fillStyle='rgba(200,0,20,.13)';g.fillRect(0,0,W,H);vig('30,0,4');
    if(t>3.5&&t<3.95){const n=Math.floor(t*30);for(let j=0;j<9;j++){const y=ha(n*7+j)*1700,h=20+ha(n+j*3)*70;g.drawImage(C,0,y,W,h,(ha(n*3+j)-.5)*170*(1-P(t,3.5,.45)),y,W,h)}}
    const s=oB(P(t,3.28,.25));at(540,1110,1.75*s,.12*Math.sin(t*9),()=>{oreil();if(t>3.5)at(0,25,li(1.8,1,oE(P(t,3.5,.2))),0,()=>croix(62))})
  }else if(t<5.6){clair=true;g.fillStyle='#F6F5F2';g.fillRect(0,0,W,H);g.strokeStyle='#FF9A1F';g.lineWidth=120;g.beginPath();g.arc(1150,300,li(300,760,oE(P(t,4.1,1.2))),0,7);g.stroke();
    const p=oE(P(t,4.1,.5));g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=50;g.shadowOffsetY=30;g.restore();forme(m,p,{x:540,y:570,w:640,h:720,r:60,rot:-.05,z:1.05,cy:690},null);
    [4.32,4.72,5.1].forEach((c,j)=>{const s=oB(P(t,c,.26));if(t>c)at(250+j*290,1150,s,(j-1)*.06,()=>{rr(-120,-130,240,260,46);g.shadowColor='rgba(0,0,0,.2)';g.shadowBlur=30;g.shadowOffsetY=12;g.fillStyle='#fff';g.fill();g.shadowColor='transparent';at(0,-20,1,.15,()=>oreil('#F1F1F5'));if(t>c+.22)at(0,5,li(1.7,.95,oE(P(t,c+.22,.16))),0,()=>croix(50));g.font='900 62px K';g.textAlign='center';g.fillStyle='#17171C';g.fillText('×'+(j+1),88,-92)})})
  }else if(t<8.067){const col=P(t,7.7,.12);plein(col*.85);
    if(t>6)der(()=>{const s=oB(P(t,6,.3))*(1-iC(P(t,7.1,.15)));if(s>0)at(170,430,s*1.75,-.12,()=>{badge(['#FF7A66','#D9142E'],()=>{g.fillStyle='#fff';rr(-68,-38,136,106,12);g.fill();const f=(t*9)%1;g.fillStyle='#D9142E';for(let j=0;j<12;j++){g.globalAlpha=j/12<((t-6)*1.4)%1?1:.22;g.fillRect(-54+(j%4)*30,-26+Math.floor(j/4)*30,20,20)}g.globalAlpha=1;g.fillStyle='rgba(217,20,46,.18)';rr(-68,-38,136,106*(1-f),12);g.fill()})})});
    vig(col>.1?'60,0,8':'0,0,0');if(col){const q=g.createRadialGradient(540,800,400,540,900,1250);q.addColorStop(0,'rgba(230,0,30,0)');q.addColorStop(1,'rgba(230,0,30,.6)');g.fillStyle=q;g.fillRect(0,0,W,H)}
  }else if(t<11){plein();vig();cible(t,8.45,9.3,[562,905],[558,918]);
    if(t>10.55)at(890,360,1.35*oB(P(t,10.55,.3)),.08*Math.sin(t*5),()=>badge(VT,I.ok))
  }else if(t<12.98){plein();der(()=>{if(t<11.9)return;const p=oC(P(t,11.95,.35));g.save();g.lineCap='round';g.lineWidth=12;g.strokeStyle='#39A0FF';g.shadowColor='#39A0FF';g.shadowBlur=30;g.setLineDash([6,30]);g.lineDashOffset=-t*220;g.beginPath();g.moveTo(170,430);g.quadraticCurveTo(540,120,170+740*p,li(430,430,p));g.stroke();g.restore();
      const b=1+.07*Math.sin(t*14);at(160,430,1.35*oB(P(t,11.9,.3))*b,-.1,()=>badge(['#58B7FF','#0A5CF0'],I.bt));at(920,430,1.35*oB(P(t,12.2,.3)),.1,()=>badge(['#3B3D4A','#14151c'],I.tel))});vig();
    if(t>12.5)at(985,350,.62*oB(P(t,12.5,.25)),0,()=>badge(VT,I.ok))
  }else if(t<15.1){sombre(t);
    const p=oE(P(t,12.98,.6)),y=790+14*Math.sin(t*3),S=1.42*li(.82,1,oE(P(t,12.98,.8))),r=-.05+.03*Math.sin(t*2);
    APPS.forEach((_,j)=>{const q=oB(P(t,14.45+j*.07,.4)),an=j/6*Math.PI*2-1.2+t*.45;ico(j,540+Math.cos(an)*li(0,410,q),y-20+Math.sin(an)*li(0,430,q),1.05*q,.12*Math.sin(t*4+j))});
    const vid=1-P(t,13.75,.15);g.save();g.globalAlpha=cl(p*1.6);at(540,y,S,r,()=>boitier(oC(P(t,13.15,.35))*(1-0),(x,yy,w,h)=>{fondEcran(t-13.8)(x,yy,w,h);if(vid>0){g.globalAlpha=vid;const s=w/W*1.15;g.drawImage(m,0,300,W,W*h/w/1.0,x,yy,w,h);g.globalAlpha=1}},t));g.restore();
    if(p<.97)forme(m,p,{x:540,y,w:360*S,h:188*S,r:34*S,rot:r,z:1,cy:300+W*188/360/2})
  }else if(t<17.133){plein();der(()=>APPS.forEach((_,j)=>{const s=j%2?1:-1,q=oB(P(t,15.12+j*.05,.35)),yy=250+Math.floor(j/2)*245+18*Math.sin(t*3+j*2);ico(j,540+s*li(100,410-20*(j%3),q),yy,1.12*q,.15*Math.sin(t*2.5+j))}));vig()
  }else if(t<17.82){plein();der(()=>{const s=oB(P(t,17.42,.3));if(s>0)at(180,440,1.5*s,-.1,()=>{badge(VT,()=>{rr(-50,-28,88,56,12);g.stroke();rr(46,-12,12,24,4);g.fill();g.fillRect(-40,-18,68*P(t,17.5,.4),36)})})});vig()
  }else if(t<18.72){const p=oE(P(t,17.82,.45))*(1-iC(P(t,18.6,.12)));sombre(t,'#17C653');const q=io(P(t,17.95,.5));g.save();g.lineWidth=46;g.lineCap='round';g.strokeStyle='rgba(255,255,255,.13)';g.beginPath();g.arc(540,760,350,0,7);g.stroke();g.shadowColor='#17C653';g.shadowBlur=45;g.strokeStyle=gr(VT,400,1100);g.beginPath();g.arc(540,760,350,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.01,q));g.stroke();g.restore();
    for(let j=0;j<24;j++)at(540,760,1,j/24*Math.PI*2,()=>{g.fillStyle=j/24<=q?'#9BFF9E':'rgba(255,255,255,.25)';rr(-5,-430,10,j%6?22:38,5);g.fill()});
    forme(m,p,{x:540,y:760,w:560,h:560,r:280,z:1.1,cy:620},'#17C653')
  }else if(t<20.333){plein();der(()=>{const s=oB(P(t,19.0,.3));if(s>0)at(165,430,1.5*s,-.1,()=>{badge(['#3B3D4A','#14151c'],I.tel);if(t>19.3)at(0,0,li(1.8,1,oE(P(t,19.3,.2))),0,()=>croix(48))});const u=oB(P(t,19.9,.3));if(u>0)at(915,430,1.5*u,.1,()=>badge(['#58B7FF','#0A5CF0'],I.bt))});vig();if(t>20)at(1000,330,.6*oB(P(t,20,.22)),0,()=>badge(VT,I.ok))
  }else if(t<23.733){const e=P(t,23.3,.35);plein(.5*P(t,22.86,.1));der(()=>{if(t<21.85)return;const cass=P(t,22.92,.5);
      if(t<23.3)for(const s of[-1,1]){const n=44,q=[...Array(n).keys()].map(j=>[540+s*(400+38*Math.sin(j*.28+t*4)),-60+j*22]),pp=oC(P(t,21.88,.35));if(!cass){const z=ligne(q,pp,15);pend(z,1.15,t)}else{ligne(q.slice(0,20).map(([x,y],j)=>[x+s*cass*j*3,y-cass*60]),1,15);g.save();g.translate(s*cass*40,iC(cass)*1500);g.rotate(0);ligne(q.slice(22),1,15);const z=q[n-1];pend(z,1.15,t);g.restore();const x=q[21][0],y=q[21][1];g.strokeStyle='#FFD23B';g.lineWidth=10;g.lineCap='round';g.globalAlpha=1-cass;for(let j=0;j<9;j++){const an=j/9*6.28,r=40+130*oC(cass);g.beginPath();g.moveTo(x+Math.cos(an)*r*.6,y+Math.sin(an)*r*.6);g.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);g.stroke()}g.globalAlpha=1}}
      else noeud(540,470,520,380,.25+.75*e,t,17)});vig(t>22.9?'50,0,6':'0,0,0')
  }else if(t<FIN){plein();
    if(t<26.1)der(()=>{if(t>25.1)at(165,400,1.5*oB(P(t,25.12,.3)),-.1,()=>badge(['#58B7FF','#0A5CF0'],I.bt));if(t>25.5)at(165,680,1.35*oB(P(t,25.55,.3)),.08,()=>badge(['#B98CFF','#6E35E8'],I.vol))});
    else der(()=>{if(t<26.9)return;const p=P(t,26.92,.7);for(let j=0;j<46;j++){const an=ha(j)*6.28,r=oC(p)*(350+500*ha(j+5));at(540+Math.cos(an)*r,520+Math.sin(an)*r*.9+p*p*260,1,p*9*ha(j+2),()=>{g.fillStyle=['#FFC53D','#FF7A00','#17C653','#58B7FF','#fff'][j%5];g.globalAlpha=1-p*.4;g.fillRect(-13,-8,26,16)})}});
    vig();cible(t,24.5,25.2,[353,763],[295,865])
  }else{cap=false;const u=t-FIN;sombre(t);const y=600+16*Math.sin(t*2.6),p=oB(P(u,0,.45));
    g.save();g.globalAlpha=.9;const q=g.createRadialGradient(540,y,50,540,y,560);q.addColorStop(0,'rgba(255,170,60,.55)');q.addColorStop(1,'rgba(255,140,30,0)');g.fillStyle=q;g.fillRect(0,0,W,1300);g.restore();
    APPS.forEach((_,j)=>{const z=oB(P(u,.25+j*.05,.35)),an=j/6*Math.PI*2+t*.35;ico(j,540+Math.cos(an)*455*z,y+Math.sin(an)*360*z,.62*z,.1*Math.sin(t*3+j))});
    at(540,y,1.3*p*(1+.012*Math.sin(t*10.9)),-.06+.05*Math.sin(t*1.8),()=>boitier(oC(P(u,.2,.35)),fondEcran(u-.25),t));
    const L=(s,yy,f,d,col,wt=900)=>{const z=P(u,d,.22);if(z<=0)return;g.save();g.globalAlpha=cl(z*2);g.translate(540,yy);const e=li(1.4,1,oE(z));g.scale(e,e);g.font=`${wt} ${f}px K`;g.textAlign='center';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=20;g.fillStyle=gr(col,-f*.75,0);g.fillText(s,0,0);g.restore()};
    L('ÉCOUTEURS ANC',1160,116,.3,OR);L('Écran intégré  •  Bluetooth  •  24 h',1238,56,.5,['#fff','#fff'],500);
    const z=oB(P(u,.8,.35)),pu=1+.035*Math.max(0,Math.sin((u-.8)*2*Math.PI*104.5/60));if(z>0)at(540,1430,z*pu,0,()=>{g.shadowColor='rgba(37,211,102,.6)';g.shadowBlur=60;g.fillStyle=gr(['#3BE878','#12A84B'],-95,95);rr(-455,-95,910,190,95);g.fill();g.shadowColor='transparent';
      g.fillStyle='#fff';g.beginPath();g.arc(-345,-4,56,0,7);g.fill();g.beginPath();g.moveTo(-392,18);g.lineTo(-410,64);g.lineTo(-358,48);g.fill();g.save();g.translate(-345,-4);g.scale(.68,.68);g.fillStyle='#17B34F';I.app();g.restore();
      g.fillStyle='#fff';g.textAlign='center';if(NUMERO){g.font='900 92px K';g.fillText(NUMERO,60,32)}else{g.font='900 78px K';g.fillText('ÉCRIS-MOI',62,-8);g.font='500 54px K';g.fillText('sur WhatsApp maintenant',62,56)}});
  }
  // transitions
  for(const c of[...FL,FIN,4.1,...LK]){const v=cl(1-Math.abs(t-c)/(t<c?.07:.16));if(v>0&&t>c-.07){g.fillStyle=`rgba(255,255,255,${v*(c==4.1?.7:.95)})`;g.fillRect(0,0,W,H)}}
  for(const c of LK)if(t>c-.3&&t<c+.55){const v=t<c?iC(P(t,c-.3,.3)):1-oC(P(t,c,.55)),x=li(-100,1150,P(t,c-.3,.85));g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,1100,60,x,1100,1300);q.addColorStop(0,`rgba(255,190,90,${v})`);q.addColorStop(.45,`rgba(255,100,20,${v*.75})`);q.addColorStop(1,'rgba(160,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}
  if(t>11&&t<17.133)cy=1455;
  if(cap)captions(t,clair,cy);
};
// anneau qui attire l'oeil sur le boitier tenu en main : positions relevees sur les images
function cible(t,a,b,p,n){if(t<a||t>b)return;const f=P(t,a,b-a),z=oB(P(t,a,.3))*(1-P(t,b-.12,.12));g.save();g.globalAlpha=cl(z);g.lineWidth=10;g.strokeStyle='#FFC53D';g.shadowColor='#FF8A1F';g.shadowBlur=35;g.setLineDash([150,42]);g.lineDashOffset=-t*160;g.beginPath();g.arc(li(p[0],n[0],f),li(p[1],n[1],f),180*Math.max(.01,z),0,7);g.stroke();g.restore()}
