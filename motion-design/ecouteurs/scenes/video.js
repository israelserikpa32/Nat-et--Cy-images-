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
ça se connecte|*directement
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
    if(big&&/ANC$|VIE$|HEURES$|DIRECTEMENT$|AUSSI$/.test(L.w.at(-1).x)){const p=oC(P(t,L.w.at(-1).t+.14,.22)),w=tot(),a=(W-w)/2;if(p>0){g.save();g.globalAlpha=out;g.strokeStyle='#FF5A1F';g.lineWidth=13;g.lineCap='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=12;g.beginPath();g.moveTo(a,y+30);g.quadraticCurveTo(a+w*p*.5,y+12,a+w*p,y+22);g.stroke();g.restore()}}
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
// ---------- objets reels : photos detourees (Pexels), logos officiels et rendus Blender (voir 3d/objets.py)
const SP={},SEQ={noeud:36,boitier:46};
const ch=(k,f)=>{const m=new Image();m.src='../objets/'+f+'.webp';SP[k]=m;return m.decode()};
const CHARGE=()=>Promise.all([...['ecouteurs-filaires','calendrier','telephone','e-croix','e-coche','e-batterie','e-fatigue','e-colere','wa','bt','sp','yt','tk','fb','ig'].map(n=>ch(n,n)),...Object.entries(SEQ).flatMap(([n,c])=>[...Array(c).keys()].map(i=>ch(n+i,`${n}/${String(i).padStart(3,'0')}`)))]);
// dessine un objet : h = hauteur affichee, ombre portee douce
function ob(k,x,y,h,r=0,om=1){const m=SP[k];if(!m||h<=1)return;const w=h*m.naturalWidth/m.naturalHeight;at(x,y,1,r,()=>{if(om){g.shadowColor=`rgba(0,0,0,${.5*om})`;g.shadowBlur=38;g.shadowOffsetX=8;g.shadowOffsetY=24}g.drawImage(m,-w/2,-h/2,w,h)})}
const NO=t=>'noeud'+Math.floor(t*24)%36,BO=u=>{if(u<1)return'boitier'+Math.max(0,Math.min(29,Math.floor(u*30)));let f=((u-1)*30)%60;f=f>=45?f-60:f>15?30-f:f;return'boitier'+(30+Math.round((f+15)/2))};
const APPS=['wa','yt','tk','sp','ig','fb'],ico=(n,x,y,s,r=0)=>ob(APPS[n],x,y,185*s,r);
// orbites lumineuses (reference : scene « community »)
function orbites(t,cy,c,p=1,R0=300){g.save();g.translate(540,cy);for(let i=0;i<4;i++){const r=(R0+i*150)*li(1.7,1,p);g.globalAlpha=p*(1-i*.2);g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=22;g.lineWidth=i?2.5:5;g.beginPath();g.arc(0,0,r,0,7);g.stroke();for(let j=0;j<2;j++){const a=t*(.9-i*.17)*(i%2?-1:1)+i*2+j*3.1;g.fillStyle=c;g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,i?9:12,0,7);g.fill()}}g.restore()}
// ecouteurs filaires (photo) suspendus : bas des ecouteurs en y, le fil est prolonge jusqu'en haut
function pend(x,y,h,t,o={}){const m=SP['ecouteurs-filaires'],k=h/1300,w=m.naturalWidth*k,ang=(o.r??.05*Math.sin(t*4+x));g.save();g.translate(x,-40);g.rotate(ang);g.translate(0,y+40);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.shadowOffsetY=16;g.drawImage(m,-w/2,-h,w,h);if(!o.court){const L=y+60-h;if(L>0)g.drawImage(m,0,0,m.naturalWidth,130,-w/2,-h-L,w,L+2)}g.restore()}
// fond de studio : lumiere douce, bokeh flou, vignettage
function sombre(t,c='#FF8A1F'){g.fillStyle='#07060A';g.fillRect(0,0,W,H);let q=g.createRadialGradient(540,760,60,540,760,1000);q.addColorStop(0,c+'7a');q.addColorStop(.5,c+'26');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.save();g.globalCompositeOperation='screen';for(let i=0;i<16;i++){const x=(ha(i)*1300+t*30*(ha(i+4)-.5))-110,y=(ha(i+9)*H-t*(20+50*ha(i+2))+H*4)%H,r=40+130*ha(i+6);q=g.createRadialGradient(x,y,r*.55,x,y,r);q.addColorStop(0,c+(i%3?'1c':'30'));q.addColorStop(1,c+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.restore();
  q=g.createRadialGradient(540,900,500,540,900,1250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=q;g.fillRect(0,0,W,H)}
function etincelles(x,y,p,n=26,c='255,190,80'){if(p<=0||p>=1)return;g.save();g.globalCompositeOperation='screen';for(let j=0;j<n;j++){const a=ha(j+n)*6.28,v=120+420*ha(j+3),r=oC(p)*v,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r+p*p*380,l=26*(1-p)+4,q=g.createLinearGradient(X,Y,X-Math.cos(a)*l*2,Y-Math.sin(a)*l*2-p*30);q.addColorStop(0,`rgba(255,245,210,${1-p})`);q.addColorStop(1,`rgba(${c},0)`);g.strokeStyle=q;g.lineWidth=2+5*ha(j+8);g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-Math.cos(a)*l*2,Y-Math.sin(a)*l*2-p*30);g.stroke()}g.restore()}
// ---------- rendu
window.ready=Promise.all([CHARGE(),document.fonts.load('500 40px K','é'),document.fonts.load('800 40px K','É'),document.fonts.load('900 40px K','Ê')]);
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
        ob(NO(t),540,1105,li(1180,1010,oE(P(t,0,.4))),.03*Math.sin(t*9));
        at(540,1130,s*(1+.25*(1-e)),-.05,()=>{g.textAlign='center';g.lineJoin='round';for(const[x,y,f,col]of[['ENCORE',-62,150,['#fff','#E8E8F0']],['EMMÊLÉS ?!',104,186,OR]]){g.font=`900 ${f}px K`;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=30;g.lineWidth=30;g.strokeStyle='#0B0910';g.strokeText(x,0,y);g.shadowColor='transparent';g.fillStyle=gr(col,y-f*.7,y);g.fillText(x,0,y)}});g.restore();cy=1440}
      else if(t>1.1){const d=oB(P(t,1.12,.45));pend(150,li(-60,800,d),760,t);pend(935,li(-60,760,d),700,t+1)}}
    else{sombre(t,'#FF7A1F');orbites(t,700,'#FF7A1F',p,270);forme(m,p,{x:540,y:700,w:430,h:430,r:215,z:1.15,cy:590},'#FF7A1F');const z=oB(P(t,2.42,.4));ob(NO(t),540,740,1130*z,(1-z)*-1.2)}
  }else if(t<4.1){plein(1);g.fillStyle='rgba(200,0,20,.13)';g.fillRect(0,0,W,H);vig('30,0,4');
    if(t>3.5&&t<3.95){const n=Math.floor(t*30);for(let j=0;j<9;j++){const y=ha(n*7+j)*1700,h=20+ha(n+j*3)*70;g.drawImage(C,0,y,W,h,(ha(n*3+j)-.5)*170*(1-P(t,3.5,.45)),y,W,h)}}
    const s=oB(P(t,3.28,.25));pend(870,li(300,1180,s),820,t,{r:.03*Math.sin(t*8)});if(t>3.5)ob('e-croix',905,1075,li(620,300,oE(P(t,3.5,.2))),0)
  }else if(t<5.6){clair=true;const p=oE(P(t,4.1,.5));let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#FFFFFF');q.addColorStop(1,'#DEDFE4');g.fillStyle=q;g.fillRect(0,0,W,H);
    g.strokeStyle='#FFA24A';g.lineWidth=130;g.beginPath();g.arc(-60,120,li(700,1130,oE(P(t,4.1,1.3))),-.3,2);g.stroke();
    // carte des ecouteurs rachetes : une nouvelle carte tombe a chaque mot
    [4.2,4.72,5.1].forEach((c,j)=>{const z=oB(P(t,c,.28));if(t<c)return;at(790+j*8,730+j*10,li(1.7,1,z),.09-.07*j,()=>{g.globalAlpha=cl(z*1.5);g.shadowColor='rgba(0,0,0,.38)';g.shadowBlur=50;g.shadowOffsetY=26;rr(-215,-280,430,560,54);const f=g.createLinearGradient(0,-280,0,280);f.addColorStop(0,'#9EA3AD');f.addColorStop(1,'#3E424B');g.fillStyle=f;g.fill();g.shadowColor='transparent';g.save();g.clip();ob('ecouteurs-filaires',0,-35,600,.04);g.restore();
      if(t>c+.24)ob('e-croix',25,95,li(430,220,oE(P(t,c+.24,.16))));g.font='900 100px K';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.fillText('×'+(j+1),-128,-180)})});
    g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=50*p;g.shadowOffsetY=26;g.translate(li(540,290,p),li(960,700,p));g.rotate(-.07*p);rr(-li(540,225,p),-li(960,290,p),li(W,450,p),li(H,580,p),54*p);g.fillStyle='#000';g.fill();g.restore();
    forme(m,p,{x:290,y:700,w:450,h:580,r:54,rot:-.07,z:1.08,cy:640},null)
  }else if(t<8.067){const col=P(t,7.7,.12);plein(col*.85);
    if(t>6)der(()=>{const s=oB(P(t,6,.3))*(1-iC(P(t,7.1,.15)));ob('calendrier',185,440,360*s,-.12+.05*Math.sin(t*10))});
    vig(col>.1?'60,0,8':'0,0,0');if(col){const q=g.createRadialGradient(540,800,400,540,900,1250);q.addColorStop(0,'rgba(230,0,30,0)');q.addColorStop(1,'rgba(230,0,30,.6)');g.fillStyle=q;g.fillRect(0,0,W,H)}
  }else if(t<11){plein();vig();
    if(t>10.55)ob('e-coche',930,300,250*oB(P(t,10.55,.3)),.08*Math.sin(t*5))
  }else if(t<12.98){plein();der(()=>{if(t<11.9)return;const L=oC(P(t,12.0,.35));g.save();g.lineCap='round';for(const[w,c]of[[16,'rgba(255,140,30,.45)'],[6,'#FFD27A']]){g.lineWidth=w;g.strokeStyle=c;g.shadowColor='#FF8A1F';g.shadowBlur=35;g.beginPath();g.moveTo(165,430);g.lineTo(li(165,925,L),li(430,300,L));g.moveTo(165,430);g.lineTo(li(165,925,L),li(430,640,L));g.stroke()}g.restore();const b=1+.05*Math.sin(t*14);ob('bt',165,420,330*oB(P(t,11.9,.3))*b,-.08);ob('telephone',925,440,470*oB(P(t,12.2,.3)),.1)});vig();
    if(t>12.5)ob('e-coche',980,250,190*oB(P(t,12.5,.25)))
  }else if(t<15.1){sombre(t);
    orbites(t,760,'#FF8A1F',oE(P(t,13.05,.6)),470);const p=oE(P(t,12.98,.5)),y=760+12*Math.sin(t*3),S=1240,u=t-13.15;
    APPS.forEach((_,j)=>{const q=oB(P(t,14.45+j*.07,.4)),an=j/6*Math.PI*2-1.2+t*.45;ico(j,540+Math.cos(an)*li(0,405,q),y-20+Math.sin(an)*li(0,520,q),1.15*q,.12*Math.sin(t*4+j))});
    g.save();g.globalAlpha=cl(p*1.8-.5);ob(BO(u),540,y,S*li(.8,1,oE(P(t,12.98,.8))),0,.8);g.restore();
    if(t<13.6){g.save();g.globalAlpha=1-P(t,13.35,.2);forme(m,p,{x:540,y:y+S*.21,w:S*.44,h:S*.215,r:36,z:1,cy:640});g.restore()}
  }else if(t<17.133){plein();der(()=>APPS.forEach((_,j)=>{const s=j%2?1:-1,q=oB(P(t,15.12+j*.05,.35)),yy=250+Math.floor(j/2)*245+18*Math.sin(t*3+j*2);ico(j,540+s*li(100,410-20*(j%3),q),yy,1.2*q,.15*Math.sin(t*2.5+j))}));vig()
  }else if(t<17.82){plein();der(()=>{const s=oB(P(t,17.42,.3));ob('e-batterie',160,440,300*s,-.08)});vig()
  }else if(t<18.72){const p=oE(P(t,17.82,.45))*(1-iC(P(t,18.6,.12)));sombre(t,'#17C653');const q=io(P(t,17.95,.5));orbites(t,760,'#17C653',p,400);g.save();g.lineWidth=26;g.lineCap='round';g.strokeStyle='#4BF07C';g.shadowColor='#17C653';g.shadowBlur=55;g.beginPath();g.arc(540,760,345,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.004,q));g.stroke();g.restore();
    forme(m,p,{x:540,y:760,w:575,h:575,r:288,z:1.1,cy:620},'#17C653')
  }else if(t<20.333){plein();der(()=>{const s=oB(P(t,19.0,.3));ob('telephone',165,440,480*s,-.1);if(t>19.3)ob('e-croix',165,440,li(520,250,oE(P(t,19.3,.2))));const u=oB(P(t,19.9,.3));ob('bt',915,430,330*u,.08)});vig();if(t>20)ob('e-coche',985,270,190*oB(P(t,20,.22)))
  }else if(t<23.733){const e=P(t,23.3,.35);plein(.5*P(t,22.86,.1));der(()=>{if(t<21.85)return;const cass=P(t,22.92,.5);
      if(t<23.3){const d=oB(P(t,21.88,.4));if(!cass){pend(150,li(-60,830,d),780,t);pend(935,li(-60,800,d),740,t+1)}
        else for(const[x,y,h,s]of[[150,830,780,-1],[935,800,740,1]]){const m=SP['ecouteurs-filaires'],w=489*h/1300,yc=y-h*.72; // le fil casse : le haut remonte, le bas tombe
          g.drawImage(m,0,0,489,130,x-w/2,-80-cass*70,w,yc+80-cass*20);g.save();g.translate(x+s*cass*45,yc+iC(cass)*1700);g.rotate(s*cass*1.3);g.drawImage(m,0,364,489,936,-w/2,0,w,h*.72);g.restore();etincelles(x,yc,cass)}}
      else ob(NO(t),540,520,1250*oB(P(t,23.3,.3)),.1*Math.sin(t*8))});vig(t>22.9?'50,0,6':'0,0,0')
  }else if(t<FIN){plein();
    der(()=>{if(t<26.1){if(t>25.1)ob('bt',170,400,360*oB(P(t,25.12,.3)),-.08)}});
    vig()
  }else{cap=false;const u=t-FIN,y=560+12*Math.sin(t*2.6),p=oB(P(u,0,.45));let q=g.createRadialGradient(540,640,100,540,900,1300);q.addColorStop(0,'#FFFFFF');q.addColorStop(1,'#CFD2DA');g.fillStyle=q;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(40,45,60,.10)';g.lineWidth=2;for(let i=0;i<16;i++){g.beginPath();g.moveTo(i*80-60,0);g.lineTo(i*80-60,H);g.stroke()}for(let i=0;i<25;i++){g.beginPath();g.moveTo(0,i*80);g.lineTo(W,i*80);g.stroke()}
    g.save();g.filter='blur(13px)';g.fillStyle='rgba(30,34,48,.20)';for(const[X,Y,a0,n]of[[1120,-40,2.0,11],[-60,1960,-1.1,11]])for(let k=0;k<n;k++){const a=a0+k*.13+.03*Math.sin(t*1.4+k),l=560-Math.abs(k-5)*24;g.save();g.translate(X,Y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-26,l,0);g.quadraticCurveTo(l*.5,26,0,0);g.fill();g.restore()}g.restore();
    APPS.forEach((_,j)=>{const z=oB(P(u,.45+j*.05,.35)),an=j/6*Math.PI*2+t*.35;ico(j,540+Math.cos(an)*435*z,y+Math.sin(an)*400*z,.85*z,.1*Math.sin(t*3+j))});
    ob(BO(u-.05),540,y,960*p,0,.8);
    const L=(s,yy,f,d,col,wt=900)=>{const z=P(u,d,.22);if(z<=0)return;g.save();g.globalAlpha=cl(z*2);g.translate(540,yy);const e=li(1.4,1,oE(z));g.scale(e,e);g.font=`${wt} ${f}px K`;g.textAlign='center';g.shadowColor='rgba(0,0,0,.22)';g.shadowBlur=12;g.shadowOffsetY=5;g.fillStyle=gr(col,-f*.75,0);g.fillText(s,0,0);g.restore()};
    L('ÉCOUTEURS ANC',1160,116,.3,['#FFA51F','#F05A00']);L('Écran intégré  •  Bluetooth  •  24 h',1238,58,.5,['#20222B','#20222B'],500);
    const z=oB(P(u,.8,.35)),pu=1+.035*Math.max(0,Math.sin((u-.8)*2*Math.PI*104.5/60));if(z>0)at(540,1430,z*pu,0,()=>{g.shadowColor='rgba(37,211,102,.6)';g.shadowBlur=60;g.fillStyle=gr(['#3BE878','#12A84B'],-95,95);rr(-455,-95,910,190,95);g.fill();g.shadowColor='transparent';
      ob('wa',-385,0,200,-.06);
      g.fillStyle='#fff';g.textAlign='center';if(NUMERO){g.font='900 92px K';g.fillText(NUMERO,60,32)}else{g.font='900 78px K';g.fillText('ÉCRIS-MOI',85,-8);g.font='500 50px K';g.fillText('sur WhatsApp maintenant',85,56)}});
  }
  // transitions
  for(const c of[...FL,FIN,4.1,...LK]){const v=cl(1-Math.abs(t-c)/(t<c?.07:.16));if(v>0&&t>c-.07){g.fillStyle=`rgba(255,255,255,${v*(c==4.1?.7:.95)})`;g.fillRect(0,0,W,H)}}
  for(const c of LK)if(t>c-.3&&t<c+.55){const v=t<c?iC(P(t,c-.3,.3)):1-oC(P(t,c,.55)),x=li(-100,1150,P(t,c-.3,.85));g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,1100,60,x,1100,1300);q.addColorStop(0,`rgba(255,190,90,${v})`);q.addColorStop(.45,`rgba(255,100,20,${v*.75})`);q.addColorStop(1,'rgba(160,20,60,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}
  const em=(k,x,y,a,b)=>{if(t>a&&t<b)ob(k,x,y,170*oB(P(t,a,.25))*(1-iC(P(t,b-.1,.1))),.14*Math.sin(t*11),.7)};em('e-colere',930,1230,7.76,8.03);em('e-fatigue',150,1230,21.0,21.86);em('e-fatigue',930,1230,21.1,21.86);em('e-colere',930,1230,22.95,23.3);
  if(t>11&&t<17.133)cy=1455;
  if(cap)captions(t,clair,cy);
};
