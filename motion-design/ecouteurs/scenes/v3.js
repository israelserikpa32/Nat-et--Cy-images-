// Montage ecouteurs ANC, version 3 : 1080x1920, 30 i/s, 29,8 s. Images dans travail/f, detourage dans travail/a (voir conforme.py).
// Style de la reference Pinterest : visage plein cadre, petits mots blancs, un mot fort cyan lumineux, cartes cyan clair, objets flous qui traversent.
const C=document.getElementById('c'),g=C.getContext('2d'),W=1080,H=1920,NF=796,FIN=26.533;
const CY='#35F3E6',NR='#1A2027',TE=['#12B9C2','#067F90'];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),li=(a,b,p)=>a+(b-a)*p,P=(t,a,d)=>cl((t-a)/d);
const oE=p=>p>=1?1:1-2**(-10*p),oC=p=>1-(1-p)**3,iC=p=>p**3,oB=p=>1+2.7*(p-1)**3+1.7*(p-1)**2,io=p=>p<.5?4*p**3:1-(-2*p+2)**3/2;
const cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},T1=cv(),t1=T1.getContext('2d'),T2=cv(),t2=T2.getContext('2d');
const cache=new Map();
function img(d,i,e){const k=`travail/${d}/${String(i).padStart(5,'0')}.${e}`;if(cache.has(k))return cache.get(k);const m=new Image();m.src=k;const p=m.decode().then(()=>m);cache.set(k,p);if(cache.size>14)cache.delete(cache.keys().next().value);return p}
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);f();g.restore()};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const gr=(c,y0,y1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);return q};
const ha=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};


// ---------- mots (debut de chaque mot releve sur la voix montee)
const MOTS=[.38,.5,.7,.94,1.16,1.28,1.34,1.48,1.86,1.94,2.08,2.42,2.82,3.04,3.3,3.44,3.66,3.78,4.02,4.08,4.24,4.46,4.54,4.62,4.7,4.8,5.12,5.4,5.48,5.68,5.86,5.94,6.08,6.16,6.36,6.5,6.52,6.58,6.76,6.92,7.3,7.36,7.64,7.72,7.96,8.18,8.36,8.62,8.76,9,9.14,9.5,9.98,10.02,10.14,10.34,10.44,10.54,10.68,11.04,11.14,11.26,11.44,11.52,11.76,11.8,11.86,12.04,12.3,12.34,12.44,12.8,12.92,13.1,13.16,13.3,13.64,13.74,13.84,14,14.22,14.34,14.62,14.98,15.04,15.14,15.54,15.72,16.18,16.28,16.44,16.88,17.08,17.16,17.52,17.66,18.06,18.22,18.26,18.4,18.52,18.68,18.74,18.9,18.94,19.02,19.32,19.52,19.62,20,20.16,20.26,20.32,20.46,20.5,20.62,20.94,21,21.12,21.5,21.8,21.88,22,22.16,22.32,22.5,22.86,22.96,23.4,23.48,23.58,23.86,24,24.44,24.86,25.44,25.6,26.18,26.3];
// une ligne = un ecran ; * mot fort cyan, ! rouge ; un mot affiche = un mot prononce ; ~ = texte dessine par la scene
const TXT=`Ça fait|*des années
que je|*les utilise
et j'en avais|*marre
Chaque|*matin
je sortais mes|*écouteurs
de la|*poche
et ce que|je trouvais
c'était un|*gros nœud
Un côté|*ne marche plus
je suis obligé|*de racheter
un nouveau|*à chaque fois
Mais depuis|que j'utilise
ces écouteurs|*ANC
je n'ai plus|ce genre de|*problème
Dès que j'ouvre|*le boîtier
ça se connecte|*directement
à mon|*téléphone
et grâce à|*son écran
je peux avoir accès|à plusieurs|*applications
de mon|*téléphone
à partir de|*mes écouteurs
~Avec une autonomie de 24 heures
je n'ai plus besoin|de toucher
à mon|*téléphone
lorsqu'il est|*connecté
Alors si|*toi aussi
tu es|*fatigué
de ces écouteurs|*filaires
qui ne font|que|!se casser
et|!s'emmêler
je te|*conseille
les écouteurs|*Bluetooth ANC
qui faciliteront|*ta vie`.split('\n');
let k=0;const CAP=TXT.map(l=>{const nul=l[0]=='~';if(nul)l=l.slice(1);const L=l.split('|').map(s=>{const st='*!'.includes(s[0])?s[0]:'';return{st,w:(st?s.slice(1):s).split(' ').map(x=>({x,t:MOTS[k++]-.04}))}});return{t:L[0].w[0].t,L,nul}});
if(k!==MOTS.length)throw new Error(`mots ${k} / ${MOTS.length}`);
CAP.forEach((c,i)=>c.e=i+1<CAP.length?CAP[i+1].t:FIN);
const txt=(x,X,Y,f,w,col,al='center',ls=-.03)=>{g.font=`${w} ${f}px K`;g.letterSpacing=`${f*ls}px`;g.textAlign=al;g.fillStyle=col;g.fillText(x,X,Y);g.letterSpacing='0px'};
function captions(t,clair,y0){
  const c=CAP.find(c=>t>=c.t&&t<c.e);if(!c||c.nul)return;const out=c.e-t<.07?(c.e-t)/.07:1;let y=y0,n=0;
  for(const L of c.L){
    const big=!!L.st;let fs=big?146:66;const f=()=>{g.font=`${big?700:500} ${fs}px K`;g.letterSpacing=`${-fs*(big?.04:.02)}px`};f();
    let sp=fs*.24,tot=()=>L.w.reduce((a,w)=>a+g.measureText(w.x).width,0)+sp*(L.w.length-1);if(tot()>950){fs*=950/tot();sp=fs*.24;f()}
    const larg=tot();let x=(W-larg)/2;y+=big?fs*.9:fs*.62;
    for(const w of L.w){f();const wd=g.measureText(w.x).width,p=P(t,w.t,big?.3:.2);n++;
      if(p>0){g.save();g.globalAlpha=cl(p*2.4)*out;g.textAlign='center';const X=x+wd/2;
        if(big){ // le mot fort monte de derriere une ligne, flou puis net, halo cyan
          const q=oE(p);g.translate(X,y+(1-q)*fs*.75);g.scale(1+.12*(1-q),1+.35*(1-q));g.filter=p<.45?`blur(${(1-p/.45)*14}px)`:'none';
          if(clair){g.shadowColor='rgba(40,215,225,.75)';g.shadowBlur=26;g.fillStyle=gr(L.st=='!'?['#FF5A66','#D3122B']:TE,-fs*.75,0);g.fillText(w.x,0,0)}
          else{const h=L.st=='!'?'#FF3048':'#00D5D2';g.shadowColor='rgba(0,20,26,.65)';g.shadowBlur=30;g.shadowOffsetY=5;g.fillStyle=L.st=='!'?'#FF6573':CY;g.fillText(w.x,0,0);g.shadowOffsetY=0;g.shadowColor=h;g.shadowBlur=34+10*Math.sin(t*9);g.fillText(w.x,0,0);
            g.shadowColor='transparent';g.fillStyle=gr(L.st=='!'?['#FFC2C7','#FF5566']:['#C9FFFA','#27EADF'],-fs*.75,0);g.fillText(w.x,0,0)}
        }else{ // les petits mots arrivent disperses puis s'alignent
          const q=oC(p);g.translate(X+(ha(n+c.t)-.5)*70*(1-q),y+(ha(n*3+c.t)-.5)*90*(1-q));g.rotate((ha(n+7)-.5)*.3*(1-q));g.filter=p<.5?`blur(${(1-p*2)*5}px)`:'none';
          g.shadowColor=clair?'transparent':'rgba(0,0,0,.8)';g.shadowBlur=16;g.shadowOffsetY=3;g.fillStyle=clair?NR:'#fff';g.fillText(w.x,0,0)}
        g.restore()}
      x+=wd+sp}
    if(big&&/^(marre|directement|ANC|vie|connecté|aussi)$/.test(L.w.at(-1).x)){const p=oC(P(t,L.w.at(-1).t+.12,.25)),a=(W-larg)/2;if(p>0){g.save();g.globalAlpha=out;g.strokeStyle=clair?'#0AA3AE':CY;g.shadowColor='#00D5D2';g.shadowBlur=20;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(a,y+36);g.lineTo(a+larg*p,y+36);g.stroke();g.restore()}}
    y+=big?fs*.12:fs*.4}
  g.letterSpacing='0px'}
// ---------- camera
const Z=[2.733,10.967,19.967,25.4];                                 // zooms flous
const CUT=[0,2.733,5.833,8.133,10.967,12.767,15.5,16.833,19.967,23.367,24.433,25.4,99];
const PU=[[2.42,.24],[5.48,.1],[6.36,.12],[9.5,.12],[10.68,.09],[12.04,.12],[14.62,.08],[19.62,.1],[20.62,.12],[22.5,.16],[24.86,.12],[26.28,.12]];
function cam(t){
  const i=CUT.findIndex((c,j)=>t>=c&&t<CUT[j+1]),a=CUT[i],d=Math.min(CUT[i+1],FIN)-a;let s=(i%2?1.1:1.02)+.055*(i%2?-1:1)*P(t,a,d),b=0,dx=Math.sin(t*1.9)*7,dy=Math.cos(t*1.5)*6,r=Math.sin(t*1.1)*.004;
  for(const c of Z){if(t<c&&t>c-.14){const p=iC(P(t,c-.14,.14));s*=1+.4*p;b=.22*p}if(t>=c&&t<c+.32){const p=oE(P(t,c,.32));s*=1+.6*(1-p);b=.26*(1-p)}}
  for(const[c,v]of PU)if(t>=c&&t<c+.6){const p=P(t,c,.6);s*=1+v*(p<.12?p/.12:1-io((p-.12)/.88))}
  if(t>=CH&&t<CH+.6){const p=oE(P(t,CH,.55));s*=1+.75*(1-p);b=Math.max(b,.3*(1-p))}
  for(const[c,v,d]of[[0,16,.36],[CH,42,.45],[2.42,26,.45],[6.16,18,.35],[22.5,24,.4]])if(t>=c&&t<c+d){const q=v*(1-P(t,c,d)),n=Math.floor(t*30);dx+=(ha(n)-.5)*2*q;dy+=(ha(n+9)-.5)*2*q}
  return{s:Math.max(s,1.012),b,dx,dy,r}
}
const CH=.36; // instant de l'explosion d'entree
function drawCam(c,m,k,blur=true){ // zoom centre sur le visage
  const n=blur&&k.b>.004?9:1;c.save();
  for(let i=0;i<n;i++){const s=k.s*(1+k.b*(i/n));c.globalAlpha=1/(i+1);c.setTransform(1,0,0,1,0,0);c.translate(540+k.dx,700+k.dy);c.rotate(k.r);c.scale(s,s);c.drawImage(m,-540,-700,W,H)}
  c.restore()}
// tout ce que dessine f() passe derriere la personne
function derriere(m,a,k,f){f();t1.save();t1.setTransform(1,0,0,1,0,0);t1.globalCompositeOperation='source-over';t1.clearRect(0,0,W,H);t1.restore();drawCam(t1,m,k,false);
  t2.setTransform(1,0,0,1,0,0);t2.clearRect(0,0,W,H);drawCam(t2,a,k,false);t1.save();t1.globalCompositeOperation='destination-in';t1.drawImage(T2,0,0);t1.restore();g.drawImage(T1,0,0)}
// ---------- objets reels : photos detourees, rendus Blender, icones decoupees dans les photos du boitier (objets/apps)
const SP={},FL={},SEQ={noeud:36,boitier:46},AP=['appel','messages','musique','anc','meteo','appareil-photo','jeux','reveil','lampe','calendrier','navigation','contacts','ecouteurs','minuteur','localiser','assistant','galerie','dictaphone'];
const ch=(k,f)=>{const m=new Image();m.src='../objets/'+f;SP[k]=m;return m.decode()};
const CHARGE=async()=>{await Promise.all([...['ecouteurs-filaires','e-croix','e-fatigue','e-colere','wa','bt'].map(n=>ch(n,n+'.webp')),...AP.map(n=>ch(n,`apps/${n}.png`)),...Object.entries(SEQ).flatMap(([n,c])=>[...Array(c).keys()].map(i=>ch(n+i,`${n}/${String(i).padStart(3,'0')}.webp`)))]);
  // copies floues (profondeur de champ), calculees une fois
  for(const n of['ecouteurs-filaires','noeud0',...AP]){const m=SP[n],s=420/m.naturalHeight,c=document.createElement('canvas');c.width=m.naturalWidth*s+80;c.height=500;const q=c.getContext('2d');q.filter=`blur(${AP.includes(n)?13:9}px)`;q.drawImage(m,40,40,m.naturalWidth*s,420);FL[n]=c}};
function ob(k,x,y,h,r=0,om=1){const m=SP[k];if(!m||h<=1)return;const w=h*m.naturalWidth/m.naturalHeight;at(x,y,1,r,()=>{if(om){g.shadowColor=`rgba(0,30,40,${.45*om})`;g.shadowBlur=38;g.shadowOffsetX=6;g.shadowOffsetY=24}g.drawImage(m,-w/2,-h/2,w,h)})}
// objet flou qui traverse l'ecran entre t0 et t0+d, avec trainee de mouvement (les billets de la reference)
function vole(t,k,t0,d,[x0,y0],[x1,y1],h,r0,r1,ease=x=>x){const p=(t-t0)/d;if(p<0||p>1)return;const m=FL[k],s=h/420,N=6;g.save();
  for(let i=0;i<N;i++){const q=ease(cl(p-(i-N/2)*.012/d*1.1)),x=li(x0,x1,q),y=li(y0,y1,q);g.save();g.globalAlpha*=1/(N*.62-i*.25);g.translate(x,y);g.rotate(li(r0,r1,q));g.scale(s,s);g.drawImage(m,-m.width/2,-m.height/2);g.restore()}g.restore()}
const NO=t=>'noeud'+Math.floor(t*24)%36,BO=u=>{if(u<1)return'boitier'+Math.max(0,Math.min(29,Math.floor(u*30)));let f=((u-1)*30)%60;f=f>=45?f-60:f>15?30-f:f;return'boitier'+(30+Math.round((f+15)/2))};
// ecouteurs filaires (photo) suspendus : bas des ecouteurs en y, le fil est prolonge jusqu'en haut
function pend(x,y,h,t,o={}){const m=SP['ecouteurs-filaires'],k=h/1300,w=m.naturalWidth*k,ang=(o.r??.05*Math.sin(t*4+x));g.save();g.translate(x,-40);g.rotate(ang);g.translate(0,y+40);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=30;g.shadowOffsetY=16;g.drawImage(m,-w/2,-h,w,h);if(!o.court){const L=y+60-h;if(L>0)g.drawImage(m,0,0,m.naturalWidth,130,-w/2,-h-L,w,L+2)}g.restore()}
function etincelles(x,y,p,n=26,c='255,190,80'){if(p<=0||p>=1)return;g.save();g.globalCompositeOperation='screen';for(let j=0;j<n;j++){const a=ha(j+n)*6.28,v=120+420*ha(j+3),r=oC(p)*v,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r+p*p*380,l=26*(1-p)+4,q=g.createLinearGradient(X,Y,X-Math.cos(a)*l*2,Y-Math.sin(a)*l*2-p*30);q.addColorStop(0,`rgba(255,245,210,${1-p})`);q.addColorStop(1,`rgba(${c},0)`);g.strokeStyle=q;g.lineWidth=2+5*ha(j+8);g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-Math.cos(a)*l*2,Y-Math.sin(a)*l*2-p*30);g.stroke()}g.restore()}
// carte cyan clair de la reference
function carte(t,a){g.fillStyle='#EAFCFD';g.fillRect(0,0,W,H);const x=540+90*Math.sin(t*1.3),y=760+70*Math.cos(t*1.1);let q=g.createRadialGradient(x,y,60,540,900,1250);q.addColorStop(0,'#FFFFFF');q.addColorStop(.45,'#E2FAFC');q.addColorStop(1,'#A6EAF0');g.fillStyle=q;g.fillRect(0,0,W,H);
  const p=P(t,a,.9);if(p<1){g.save();g.strokeStyle='#5FE3EA';for(let i=0;i<3;i++){const z=oC(cl(p*1.3-i*.12));g.globalAlpha=.5*(1-p)*cl(z*4);g.lineWidth=26*(1-p)+2;g.beginPath();g.arc(540,800,z*1150,0,7);g.stroke()}g.restore()}}
// petite carte blanche avec icone et nom (scene « Roofing / HVAC / Plumbing » de la reference)
function app(n,nom,x,y,z,r,s=1){if(z<=.01)return;at(x,y,z*s,r,()=>{g.shadowColor='rgba(0,20,30,.45)';g.shadowBlur=36;g.shadowOffsetY=16;g.fillStyle='#fff';rr(-108,-128,216,256,30);g.fill();g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;const h=n=='bt'?150:164,m=SP[n],w=h*m.naturalWidth/m.naturalHeight;g.drawImage(m,-w/2,-30-h/2,w,h);txt(nom,0,102,34,600,NR)})}
function verre(x,y,w,h,p){if(p<=0)return;g.save();g.translate(x,y);const s=li(.7,1,p);g.scale(s,s);g.globalAlpha=cl(p*1.4);rr(-w/2,-h/2,w,h,34);g.save();g.clip();g.filter='blur(16px)';g.drawImage(C,-x,-y);g.filter='none';g.fillStyle='rgba(255,255,255,.2)';g.fillRect(-w/2,-h/2,w,h);g.restore();g.lineWidth=2.5;g.strokeStyle='rgba(255,255,255,.55)';rr(-w/2,-h/2,w,h,34);g.stroke();g.restore()}
function curseur(x,y,clic=0){at(x,y,1.7*(1-.18*clic),0,()=>{g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=12;g.shadowOffsetY=6;g.beginPath();for(const[a,b]of[[0,0],[0,46],[11,36],[19,54],[27,50],[19,33],[34,33]])g.lineTo(a,b);g.closePath();g.fillStyle='#fff';g.fill();g.shadowColor='transparent';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#15191F';g.stroke()})}
const clicP=(t,c)=>t<c?iC(P(t,c-.08,.08)):1-oC(P(t,c,.2));
function onde(x,y,p,c='53,243,230'){if(p<=0||p>=1)return;g.save();g.strokeStyle=`rgba(${c},${1-p})`;g.lineWidth=9*(1-p)+1;g.beginPath();g.arc(x,y,20+150*oC(p),0,7);g.stroke();g.restore()}
// eclair de lumiere qui balaie (reference : retour sur le visage)
function eclair(t,c,x0=1150,x1=-150,y=700){const p=(t-c+.12)/.6;if(p<=0||p>=1)return;const v=Math.sin(p*Math.PI),x=li(x0,x1,p);g.save();g.globalCompositeOperation='screen';let q=g.createRadialGradient(x,y,10,x,y,820);q.addColorStop(0,`rgba(255,255,255,${v})`);q.addColorStop(.16,`rgba(200,255,252,${v*.75})`);q.addColorStop(1,'rgba(0,190,200,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}
// ---------- rendu
window.ready=Promise.all([CHARGE(),document.fonts.load('500 40px K','é'),document.fonts.load('600 40px K','É'),document.fonts.load('700 40px K','Ê')]);
const VISAGE=[5.833,8.133,12.767,14.98,16.833,18.5,23.367,FIN];    // changements visage <-> carte : flash blanc
const EC='ecouteurs-filaires';
window.renderAt=async t=>{
  const i=Math.min(NF-1,Math.floor(t*30+1e-4)),m=await img('f',i,'jpg'),need=t<4.46||(t>10.9&&t<12.8)||(t>19.9&&t<FIN),a=need?await img('a',i,'png'):null,c=cam(t);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='source-over';g.shadowColor='transparent';let clair=false,cy=1255,cap=true;
  const plein=(f='')=>{g.fillStyle='#000';g.fillRect(0,0,W,H);if(f)g.filter=f;drawCam(g,m,c);g.filter='none'};
  const vig=(v=.62)=>{let q=g.createLinearGradient(0,1050,0,H);q.addColorStop(0,'rgba(4,14,20,0)');q.addColorStop(.45,`rgba(4,14,20,${v*.7})`);q.addColorStop(1,`rgba(4,14,20,${v})`);g.fillStyle=q;g.fillRect(0,1050,W,H-1050)};
  const der=f=>derriere(m,a,c,f);

  if(t<2.733){ // ---- entree : le noeud fonce, explose, visage
    if(t<CH){const p=P(t,0,CH);plein('grayscale(1) brightness(.42) contrast(1.15)');ob(NO(t*1.6),540,900,li(1560,2150,p*p),.05*Math.sin(t*30));
      at(540,880,li(1,1.13,p*p),-.03,()=>{g.lineJoin='round';for(const[x,y,f,col,h]of[['MARRE',-40,282,'#fff','#FF2741'],['DE ÇA ?!',180,196,'#FF4C5E','#4A0008']]){g.font=`700 ${f}px K`;g.letterSpacing=`${-f*.04}px`;g.textAlign='center';g.lineWidth=34;g.strokeStyle='rgba(12,8,14,.88)';g.shadowColor=h;g.shadowBlur=60;g.strokeText(x,0,y);g.shadowColor='transparent';g.fillStyle=col;g.fillText(x,0,y)}g.letterSpacing='0px'})}
    else{plein();vig();
      const e=P(t,CH,.5);
      if(e<1){ // eclats : lettres et cables projetes vers les bords
        g.save();g.globalAlpha=1-iC(e);const L=[...'MARRE'];L.forEach((x,j)=>{const an=-2.4+j*.42,v=oC(e)*1250;at(540+(j-2)*175+Math.cos(an)*v,840+Math.sin(an)*v,1+e*1.4,(ha(j)-.5)*5*e,()=>{g.filter=`blur(${e*10}px)`;txt(x,0,0,282,700,'#fff')})});g.restore();
        const z=oC(e);g.save();g.globalAlpha=.55*(1-e)**2;g.translate(540,900);g.scale(1+z*2.2,1+z*2.2);const q=FL.noeud0;g.drawImage(q,-q.width*2.4,-q.height*2.4,q.width*4.8,q.height*4.8);g.restore();etincelles(540,880,e,60,'120,255,250')}
      for(let j=0;j<10;j++){const an=j/10*6.283+.3,R=1500;vole(t,j%3?EC:'noeud0',CH,.55+.3*ha(j),[540,880],[540+Math.cos(an)*R,880+Math.sin(an)*R*1.15],620+ha(j+4)*520,an,an+(ha(j)-.5)*5,oC)}
      vole(t,EC,1.2,.7,[-250,300],[1350,1250],900,.4,2.4);vole(t,EC,1.42,.75,[1300,200],[-300,1500],760,-.5,-2.6);
      if(t>2.42)ob('e-colere',900,1110,210*oB(P(t,2.42,.25)),.14*Math.sin(t*13),.6)}
  }else if(t<4.46){ // ---- chaque matin, la poche
    plein();der(()=>{if(t>3.72){const s=oB(P(t,3.72,.4));pend(150,li(-60,800,s),760,t);pend(930,li(-60,760,s),720,t+1)}});vig();
    if(t>4.08){const s=oE(P(t,4.1,.34));ob(NO(t),540,li(2300,985,s),li(500,560,s),li(.7,0,s))}
    vole(t,EC,2.95,.6,[1300,1500],[-300,500],760,.4,2)
  }else if(t<5.833){ // ---- carte : le gros noeud
    clair=true;cy=1190;carte(t,4.46);const s=oE(P(t,4.46,.5)),z=t>5.4?1+.22*oB(P(t,5.44,.3)):1;
    ob(NO(t),540,690+14*Math.sin(t*3),li(1900,800,s)*z,(1-s)*1.5+.05*Math.sin(t*5));
    vole(t,EC,4.5,.8,[-200,200],[1300,900],1000,.3,2.6);vole(t,EC,4.85,.75,[1300,1500],[-250,900],900,2,-.6);vole(t,EC,5.2,.7,[-250,1700],[1300,300],1100,1,3.4);vole(t,'noeud0',5.3,.6,[1250,-100],[300,2100],760,0,2)
  }else if(t<6.46){ // ---- un cote mort
    plein('grayscale(1) brightness(.82) contrast(1.15)');vig(.75);const n=Math.floor(t*30);
    if(t>6.12&&t<6.46)for(let j=0;j<10;j++){const y=ha(n*7+j)*1700,h=20+ha(n+j*3)*80;g.drawImage(C,0,y,W,h,(ha(n*3+j)-.5)*190*(1-P(t,6.12,.4)),y,W,h)}
    const s=oB(P(t,5.83,.25));pend(895,li(300,1040,s),760,t,{r:.03*Math.sin(t*8)});if(t>6.1)ob('e-croix',930,950,li(700,270,oE(P(t,6.1,.2))));cy=1290
  }else if(t<8.133){ // ---- racheter x1 x2 x3
    clair=true;cy=1440;carte(t,6.46);const T=[6.66,7.3,7.72],n=T.filter(x=>t>=x).length;
    T.forEach((c,j)=>{if(t<c)return;const z=oB(P(t,c,.32)),x=n==1?540:n==2?[350,730][j]:[220,540,860][j];pend(x,li(-100,870+30*(j%2),z),n<3?860:760,t+j,{r:.05*Math.sin(t*6+j*2)})});
    if(n){const c=T[n-1],z=oB(P(t,c,.26));at(540,1330,li(1.9,1,z),0,()=>{g.globalAlpha=cl(P(t,c,.1));g.shadowColor='rgba(40,215,225,.8)';g.shadowBlur=40;txt('×'+n,0,0,330,700,gr(TE,-240,0))})}
    vole(t,EC,6.7,.7,[-250,1500],[1350,500],900,.4,2.6);vole(t,EC,7.35,.65,[1300,200],[-250,1700],1000,1,-2)
  }else if(t<10.967){ // ---- la solution
    plein();vig();
    if(t>8.95&&t<9.98){const o=oB(P(t,8.95,.3))*(1-iC(P(t,9.86,.1)));verre(540,1425,860,440,o);cy=1240;
      app('anc','ANC',150,950,oB(P(t,9.5,.25))*(t>9.88?0:1),-.09);app('ecouteurs','Écouteurs',930,950,oB(P(t,9.14,.25))*(t>9.88?0:1),.09);
      at(540,1575,o*(1-.08*clicP(t,9.66)),0,()=>{g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=20;g.shadowOffsetY=8;g.fillStyle=t>9.66?CY:'#fff';rr(-190,-46,380,92,18);g.fill();g.shadowColor='transparent';txt('Bluetooth',0,17,52,600,NR)});
      onde(640,1590,P(t,9.66,.3));if(t>9.2&&t<9.9)curseur(li(1150,640,oC(P(t,9.2,.4))),li(1950,1585,oC(P(t,9.2,.4))),clicP(t,9.66))}
    vole(t,EC,10.2,.7,[-250,400],[1350,1700],800,.2,2.5);vole(t,'noeud0',10.5,.55,[1200,1500],[1500,-300],700,0,2)
  }else if(t<12.767){ // ---- connexion
    plein();der(()=>{if(t<11.76)return;const L=oC(P(t,12.0,.3)),e=1;g.save();g.lineCap='round';for(const[w,co]of[[20,'rgba(0,213,210,.45)'],[7,'#D8FFFD']]){g.lineWidth=w;g.strokeStyle=co;g.shadowColor='#00D5D2';g.shadowBlur=38;g.beginPath();g.moveTo(150,430);g.quadraticCurveTo(li(150,540,L),li(430,150,L),li(150,930,L),li(430,430,L));g.stroke()}g.restore()});vig();
    if(t>11.7){const b=1+.04*Math.sin(t*14);app('bt','Bluetooth',145,430,oB(P(t,11.76,.28))*b,-.08);app('ecouteurs','Connecté',935,430,oB(P(t,12.04,.28))*b,.08);onde(935,400,P(t,12.1,.5))}
  }else if(t<14.98){ // ---- le boitier et son ecran
    clair=true;cy=1310;carte(t,12.767);const u=t-12.85,p=oE(P(t,12.767,.55)),z=1+.1*io(P(t,13.5,1.2)),y=720+12*Math.sin(t*3);
    vole(t,'appel',12.9,.8,[-150,700],[700,-200],260,0,3);vole(t,'meteo',13.3,.8,[1250,900],[500,-200],260,0,-3);
    const bu=['appel','messages','musique','anc','meteo','appareil-photo','jeux','calendrier'];
    if(t>14.3)bu.forEach((n,j)=>{const q=oB(P(t,14.3+j*.035,.4)),an=j/8*6.283+.35+(t-14.3)*.6;ob(n,540+Math.cos(an)*455*q,y-10+Math.sin(an)*470*q,165*q,.1*Math.sin(t*5+j),.7)});
    ob(BO(u*1.15),540,y,li(1500,1120,p)*z,0,.7);
    vole(t,'jeux',13.6,.9,[1250,1500],[-200,1800],300,0,3);vole(t,'galerie',14.1,.8,[-200,1650],[1300,1850],300,0,-2)
  }else if(t<16.833){ // ---- ses applications
    plein();vig();cy=1300;const V=[[['appel','Appels'],['anc','ANC'],['messages','Messages'],['meteo','Météo'],['musique','Musique'],['appareil-photo','Photo']],[['jeux','Jeux'],['reveil','Réveil'],['calendrier','Calendrier'],['lampe','Lampe'],['contacts','Contacts'],['navigation','Navigation']]];
    V.forEach((v,w)=>{const T0=w?15.95:15.0;v.forEach(([n,nom],j)=>{const c=T0+j*.06,s=j%2?1:-1,o=w?0:iC(P(t,15.82+j*.02,.14)),q=oB(P(t,c,.32));if(t<c||o>=1)return;app(n,nom,540+s*li(60,412,q)+s*o*400,li(1050,300+Math.floor(j/2)*285,q)+12*Math.sin(t*3+j),li(.3,1,q),s*(.07-.05*Math.floor(j/2))+.03*Math.sin(t*4+j),.94)})})
  }else if(t<18.5){ // ---- autonomie
    cap=false;carte(t,16.833);const n=Math.round(24*io(P(t,17.1,.85))),R=oE(P(t,16.9,.5)),bo=['musique','reveil','minuteur','anc','lampe','localiser','assistant','navigation'];
    bo.forEach((k,j)=>{const an=j/8*6.283+t*.9,x=540+Math.cos(an)*430*R,y=800+Math.sin(an)*470*R;ob(k,x,y,170*R*(1+.1*Math.sin(an)),.1*Math.sin(t*4+j),.6)});
    const q=oE(P(t,16.88,.3));g.save();g.globalAlpha=q;txt('Avec une autonomie de',540,1420+40*(1-q),62,500,NR);g.restore();
    const pu=t>17.95?1+.14*(1-oE(P(t,17.95,.4))):1;at(540,900,pu*li(1.6,1,oE(P(t,16.95,.3))),0,()=>{g.globalAlpha=P(t,16.95,.12);g.shadowColor='rgba(40,215,225,.6)';g.shadowBlur=50;txt(n,0,30,440,700,NR,'center',-.05)});
    const z=P(t,17.6,.3);if(z>0){g.save();const e=oE(z);g.globalAlpha=cl(z*2);g.shadowColor='rgba(40,215,225,.8)';g.shadowBlur=30;at(540,1590+80*(1-e),1,0,()=>{txt('24 heures',0,0,170,700,gr(TE,-130,0))});g.restore()}
    const w=P(t,17.85,.25);if(w>0){g.save();g.globalAlpha=w;txt('avec le boîtier chargé',540,1690,58,500,NR);g.restore()}
    vole(t,'musique',17.2,.7,[-200,500],[700,-200],280,0,3);vole(t,'reveil',17.6,.6,[1300,300],[600,-200],260,0,-3)
  }else if(t<19.967){plein();vig();
    if(t>18.7)app('appel','Appels',160,400,oB(P(t,18.76,.28)),-.08+.03*Math.sin(t*4));
    if(t>19.45)app('ecouteurs','Connecté',900,400,oB(P(t,19.5,.28))*(1+.04*Math.sin(t*14)),.08);onde(900,370,P(t,19.6,.4))
  }else if(t<23.367){ // ---- les filaires
    plein(t>22.45?`grayscale(${.7*P(t,22.45,.1)})`:'');der(()=>{if(t<20.98)return;const cass=P(t,22.5,.5);
      if(t<22.9){const d=oB(P(t,20.98,.4));if(!cass){pend(150,li(-60,850,d),800,t);pend(935,li(-60,820,d),760,t+1)}
        else for(const[x,y,h,s]of[[150,850,800,-1],[935,820,760,1]]){const q=SP[EC],w=489*h/1300,yc=y-h*.72; // le fil casse : le haut remonte, le bas tombe
          g.drawImage(q,0,0,489,130,x-w/2,-80-cass*70,w,yc+80-cass*20);g.save();g.translate(x+s*cass*45,yc+iC(cass)*1700);g.rotate(s*cass*1.3);g.drawImage(q,0,364,489,936,-w/2,0,w,h*.72);g.restore();etincelles(x,yc,cass,30,'120,255,250')}}
      else ob(NO(t),540,520,1280*oB(P(t,22.9,.28)),.1*Math.sin(t*8))});vig();
    if(t>20.6&&t<20.92)ob('e-fatigue',900,1110,210*oB(P(t,20.6,.22)),.14*Math.sin(t*13),.6);
    if(t>22.5&&t<23.3){vole(t,EC,22.5,.6,[200,-200],[900,2200],1000,0,3);vole(t,EC,22.6,.65,[900,-200],[150,2200],880,0,-3)}
    vole(t,EC,21.55,.7,[-250,1500],[1350,400],820,.4,2.4)
  }else if(t<FIN){ // ---- recommandation
    plein();vig();cy=1330;
    [['ecouteurs','Bluetooth',245,-.08,23.9],['anc','ANC',540,0,24.2],['musique','Musique',835,.08,24.5]].forEach(([n,nom,x,r,c])=>{const q=oB(P(t,c,.3)),o=iC(P(t,25.28,.14));if(t>c&&o<1)app(n,nom,x+(x-540)*o*2,li(1500,1090-(x==540?28:0),q)+8*Math.sin(t*4+x),li(.4,1,q),r,1.05)});
  }else{ // ---- appel a l'action
    cap=false;const u=t-FIN,p=oE(P(u,0,.6)),y=620+12*Math.sin(t*2.6);carte(t,FIN);
    vole(t,'appel',FIN+.1,.8,[-200,700],[700,-200],280,0,3);vole(t,'meteo',FIN+.4,.8,[1300,900],[400,-200],280,0,-3);vole(t,'jeux',FIN+1.4,.9,[1300,1650],[-200,1900],300,0,3);vole(t,'musique',FIN+2.1,.9,[-200,500],[800,-200],260,0,3);
    ob(BO(u*1.1),540,y,li(1700,1060,p),0,.7);
    const L=(s,yy,f,w,d,col)=>{const z=P(u,d,.3),e=oE(z);if(z<=0)return;g.save();g.globalAlpha=cl(z*2);g.filter=z<.4?`blur(${(1-z/.4)*12}px)`:'none';if(col!=NR){g.shadowColor='rgba(40,215,225,.7)';g.shadowBlur=30}g.translate(540,yy+70*(1-e));txt(s,0,0,f,w,col);g.restore()};
    L('Écouteurs ANC',1230,138,700,.35,gr(TE,-100,0));L('Écran tactile  •  Bluetooth',1320,56,500,.55,NR);
    const z=oB(P(u,.85,.35)),K=1.75;if(z>0){at(540,1520,z*(1+.02*Math.sin(u*7))*(1-.07*clicP(u,K)),0,()=>{g.shadowColor='rgba(18,190,90,.55)';g.shadowBlur=55;g.fillStyle=gr(u>K?['#48F58A','#16B954']:['#35DC73','#12A84B'],-105,105);rr(-440,-105,880,210,105);g.fill();g.shadowColor='transparent';ob('wa',-325,0,150,0,.4);txt('Écris-moi',75,-4,96,700,'#fff');txt('numéro en description',75,62,48,500,'#fff')});
      onde(870,1590,P(u,K,.4),'20,170,80');if(u>1.2)curseur(li(1200,865,oC(P(u,1.2,.45))),li(2000,1585,oC(P(u,1.2,.45))),clicP(u,K))}
  }
  // transitions
  for(const c of[...VISAGE,CH,4.46,6.46]){const v=cl(1-Math.abs(t-c)/(t<c?.06:c==CH?.09:.17));if(v>0&&t>=c-(c==CH?0:.06)){g.fillStyle=`rgba(240,255,255,${v*.95})`;g.fillRect(0,0,W,H)}}
  for(const[c,y]of[[8.133,700],[18.5,600],[23.367,800],[25.42,700]])eclair(t,c+.1,1150,-150,y);
  if(cap&&t>=CH)captions(t,clair,cy);
};
