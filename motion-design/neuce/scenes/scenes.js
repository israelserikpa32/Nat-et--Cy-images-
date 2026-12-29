// Neuce, 32,5 s : accroche de 2,5 s puis le film de 30 s (OFF decale tout le film).
// Chaque plan est une fonction pure du temps (secondes). Flou de mouvement par sous-images.
const R='#D8243A',J='#F0C42C',N='#1A1A1D',B='#FFFFFF',W=1080,H=1920,X=document.getElementById('c').getContext('2d',{willReadFrequently:false});
let c=X; const I={},S={};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const oE=x=>x>=1?1:1-2**(-10*x),oC=x=>1-(1-x)**3,iC=x=>x*x*x,iE=x=>x<=0?0:2**(10*x-10),io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,oB=x=>1+2.4*(x-1)**3+1.4*(x-1)**2;
const g=f=>{c.save();f();c.restore()};
const spr=(n,im,w,o={})=>{const h=im.height*w/im.width,m=o.m??90,k=document.createElement('canvas');k.width=w+2*m;k.height=h+2*m;const q=k.getContext('2d');q.imageSmoothingQuality='high';
  let a=im;if(o.f){a=document.createElement('canvas');a.width=w;a.height=h;const z=a.getContext('2d');z.imageSmoothingQuality='high';z.filter=o.f;z.drawImage(im,0,0,w,h)}
  if(o.s!==0){q.shadowColor=`rgba(0,0,0,${o.s??.36})`;q.shadowBlur=60;q.shadowOffsetY=30}q.drawImage(a,m,m,w,h);S[n]={k,w,h,m}};
// dessine un sprite : coin haut gauche x,y ; echelle s ; rotation r (deg) autour de (ox,oy) relatifs
const D=(n,x,y,s=1,r=0,a=1,ox=.5,oy=.5)=>g(()=>{const q=S[n];c.globalAlpha*=a;c.translate(x+q.w*ox,y+q.h*oy);c.rotate(r*Math.PI/180);c.scale(s,s);c.drawImage(q.k,-q.w*ox-q.m,-q.h*oy-q.m)});
const F=(z,w=700,sp=-.045)=>{c.font=`${w} ${z}px IN`;c.letterSpacing=z*sp+'px';c.textBaseline='alphabetic'};
const larg=(s,z,w,sp)=>{F(z,w,sp);return c.measureText(s).width};
// texte simple, y = ligne de base
const T=(s,x,y,z,col,w=700,sp)=>{F(z,w,sp);c.fillStyle=col;c.fillText(s,x,y)};
// mots qui apparaissent sur la voix : [[mot,instant],...]
const M=(t,ws,x,y,z,col,w=700,o={})=>{F(z,w,o.sp);const e=c.measureText(' ').width,tot=c.measureText(ws.map(v=>v[0]).join(' ')).width;if(o.c)x=(W-tot)/2;
  for(const[s,a]of ws){const k=p(t,a-.06,a+.2);if(k>0)g(()=>{c.globalAlpha*=oC(k);if(o.sh){c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=36;c.shadowOffsetY=8}c.fillStyle=col;c.fillText(s,x,y+(1-oC(k))*z*.35)});x+=c.measureText(s).width+e}};
// mot fort : arrive grand et se pose
const G=(t,s,a,x,y,z,col,o={})=>{const k=p(t,a-.08,a+.34);if(k<=0)return;F(z,700);const w=c.measureText(s).width;if(o.c)x=(W-w)/2;
  g(()=>{c.globalAlpha*=cl(k*3);const e=mix(o.de??1.7,1,oE(k));c.translate(x+w/2,y-z*.3);c.rotate((o.r||0)*Math.PI/180);c.scale(e,e);if(o.sh){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=40;c.shadowOffsetY=8}c.fillStyle=col;c.fillText(s,-w/2,z*.3)})};
const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const disc=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()};
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const deg=(y0,y1,a,b,x=0)=>{const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(-50,Math.min(y0,y1)-1,W+100,Math.abs(y1-y0)+2)};
const zoom=(s,x=540,y=960)=>{c.translate(x,y);c.scale(s,s);c.translate(-x,-y)};
const logo=(n)=>c.drawImage(S[n].k,64-S[n].m,76-S[n].m);
const url=col=>{F(32,500,0);c.fillStyle=col;c.fillText('www.neuce.com',(W-c.measureText('www.neuce.com').width)/2,1832)};

function s1(t){ // 0 - 1.8
  const k=oE(p(t,.0,1.15)*.98),w=mix(4300,1500,k)*(1-.02*p(t,1,2)),h=w*I.maison.height/I.maison.width;
  const fx=mix(.45,.47,k),fy=mix(.30,.475,k);
  c.drawImage(I.maison,540-w*fx,960-h*fy,w,h);rect(0,0,W,H,'rgba(0,0,0,.2)');deg(0,560,'rgba(0,0,0,.45)','rgba(0,0,0,0)');deg(1350,1920,'rgba(0,0,0,0)','rgba(0,0,0,.6)');
  g(()=>{zoom(1+.03*p(t,.6,2),300,760);
    M(t,[['Voilà',.15]],95,632,92,B,700,{sh:1});G(t,'pourquoi',.57,85,820,232,B,{sh:1,de:4});M(t,[['vos',1.09],['murs',1.4]],90,955,92,B,700,{sh:1})});
  const m=oE(p(t,.62,1.35));if(m>0)D('homme',330,mix(1950,850,m)-10*p(t,1,2),1+.03*p(t,1,2),0,1,.5,1);
  logo('lb');url(B)}
function s2(t){ // 1.8 - 3.5
  rect(-5,0,W+400,H,R);
  g(()=>{zoom(1+.035*p(t,2,3.5),540,800);
  M(t,[['perdent',1.85],['leur',2.15]],150,650,96,B,500);
  const a=p(t,2.24,2.44),z=262,x=80,y=880,w=larg('couleur',z);
  // rouleau : traverse de droite a gauche en vidant le mot, puis redescend
  const q=io(p(t,2.52,3.08)),d=oC(p(t,3.0,3.4)),rx=mix(mix(1130,760,oE(p(t,1.8,2.2))),-330,q)+d*560,ry=mix(690,1010,d);
  const lim=mix(1110,20,q);
  if(a>0)g(()=>{c.globalAlpha=oC(a);F(z);
    g(()=>{c.beginPath();c.rect(0,0,q>0?lim:W,H);c.clip();c.fillStyle=B;c.fillText('couleur',x,y)});
    if(q>0)g(()=>{c.beginPath();c.rect(lim,0,W,H);c.clip();c.strokeStyle=B;c.lineWidth=5;c.lineJoin='round';c.strokeText('couleur',x,y)})});
  D('mainNB',rx,ry,1,mix(12,0,p(t,1.8,2.4))+Math.sin(t*5)*.8)});
  logo('lb');url(B)}
const ZH=228; // humidite
function s3txt(t){M(t,[['Soleil,',3.6],['pluie,',4.4]],250,815,84,R,500);G(t,'humidité',4.8,75,1010,ZH,R,{de:1.5});M(t,[['rien',5.85],['ne',6.15],['les',6.35],['épargne',6.6]],250,1140,72,N,500)}
function s3(t){ // 3.5 - 7.5
  rect(0,0,W,H,B);const z=io(p(t,6.95,7.5)),s=2**(z*5.6);
  const pop=(n,a,x,y,vx,vy)=>{const k=p(t,a-.08,a+.42);if(k>0)D(n,x+(t-a)*vx,y+(t-a)*vy+Math.sin(t*2+x)*10,oB(k),(1-k)*-30+Math.sin(t*1.6+y)*3,cl(k*4))};
  F(ZH);const dx=75+c.measureText('humi').width+ZH*.265,dy=1010-ZH*.265; // centre du creux du d
  g(()=>{const e=io(p(t,6.95,7.42));c.translate(mix(dx,540,e),mix(dy,960,e));c.scale(s,s);c.translate(-dx,-dy);
    pop('soleil',3.6,-70,1250,6,-8);pop('nuage',4.3,-120,455,14,0);pop('goutte',4.42,880,520,0,16);pop('goutteG',4.8,800,1110,-4,8);
    s3txt(t);
    if(t>7.0){c.beginPath();c.ellipse(dx,dy,ZH*.125,ZH*.185,0,0,7);c.clip();c.scale(1/s,1/s);c.translate(dx*s-540,dy*s-960);femme(t)}
  });
  g(()=>{c.globalAlpha=1-p(t,6.95,7.1);logo('ln');url('#777')})}
function femme(t){const h=H*mix(1.2,1.1,p(t,7,10)),w=h*I.femme.width/I.femme.height;c.drawImage(I.femme,-(w-W)*.56,-(h-H)*.6,w,h);rect(-50,-50,W+100,H+100,'rgba(0,0,0,.18)');deg(1100,1920,'rgba(0,0,0,0)','rgba(0,0,0,.6)')}
function s4(t){ // 7.5 - 10
  rect(0,0,W,H,B);const x=-1200*iC(p(t,9.82,10.12));g(()=>{c.translate(x,0);femme(t);
  M(t,[['Et',8.0],['vous',8.1],['devez',8.25]],90,1305,84,B,500,{sh:1});G(t,'repeindre',8.46,80,1488,218,B,{sh:1});G(t,'encore',9.46,650,1610,104,B,{sh:1,de:2.6})});
  logo('lb');url(B)}
function s5w(t){const k=oE(p(t,10.0,10.6)),b=oE(p(t,10.05,10.9)),d=p(t,10.4,12.2);
  disc(mix(1000,550,k),mix(-250,280,k),mix(300,810,k)+d*40,J);
  D('immeuble',-150+mix(500,0,b),mix(1500,755,b)-25*d,1+.04*d,0,1,.45,1);
  g(()=>{c.translate(550+mix(260,0,oE(p(t,10.1,10.7))),425+mix(180,0,oE(p(t,10.1,10.7)))-25*d);c.rotate(35*Math.PI/180);
    M(t,[['Une',10.15],['belle',10.31],['façade',10.49]],0,70,78,N);M(t,[['ça',10.98],['se',11.05],['remarque',11.17]],60,152,64,N,500)})}
function s5(t){rect(0,0,W,H,B);s5w(t);logo('lm');url(B)}
function s6w(t){const k=oB(p(t,12.35,12.75)),d=p(t,12.3,14.1);
  disc(930,1830,750+30*d,R);
  g(()=>{c.translate(540,600);c.rotate(-4*Math.PI/180);c.translate(-540,-600);M(t,[['Tout',12.15],['part',12.27],['de',12.6],['la',12.75]],150,450,92,N,500);G(t,'peinture',12.95,95,640,246,R,{de:1.4})});
  D('fan',330,810,1+.035*d,0,1,.5,1);
  if(t>12.35){const f=p(t,12.4,12.72),r=p(t,12.72,13.1),y=mix(-700,1140,f*f)-Math.sin(r*Math.PI)*70*(1-r*.4);D('ngP',40,y,1,mix(-28,-7,p(t,12.4,13.1)))}}
function s6(t){ // 12 - 14 : rotation du monde depuis le plan 5
  rect(0,0,W,H,B);const e=io(p(t,11.78,12.42));
  if(e<1)g(()=>{c.translate(1080,2300);c.rotate(-Math.PI/2*e*1.1);c.translate(-1080,-2300);s5w(t)});
  if(e>0)g(()=>{c.translate(1080,2300);c.rotate(Math.PI/2*(1-e)*1.1);c.translate(-1080,-2300);c.translate(0,0);s6w(t)});
  logo(e<.35?'lm':'ln')}
function s7(t){ // 14 - 17
  rect(0,0,W,H,B);const a=oB(p(t,14,14.35)),e=io(p(t,14.38,14.95)),w=mix(560,1080,e)*mix(.3,1,a),q=I.magasin,h=w*q.height/q.width,x=540-w/2,y=mix(960-h/2,0,e);
  if(e<1)g(()=>{logo('ln')});
  if(e>0)rect(0,mix(1920,1300,e),W,700,N);
  const z=1+.05*p(t,15,17);g(()=>{if(e<1){c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=60*(1-e);c.shadowOffsetY=30*(1-e)}zoom(z,540,500);c.drawImage(q,x,y,w,h)});
  if(e>0)g(()=>{c.globalAlpha=e;c.beginPath();c.rect(x,0,w,H);c.clip();deg(720,1370,'rgba(26,26,29,0)',N);rect(0,1370,W,550,N)});
  M(t,[['Chez',14.42],['Neuce,',14.55],['il',14.84],['y',14.92],['a',15]],0,1420,80,B,500,{c:1,sh:1});G(t,'une peinture',15.14,0,1575,172,J,{c:1,de:1.4});M(t,[['pour',15.56],['chaque',15.84],['mur',16.26]],0,1690,96,B,700,{c:1});
  if(e>.9)url(B)}
const mur=document.createElement('canvas');
function s8(t){ // 17 - 19
  rect(0,0,W,H,N);const k=oE(p(t,17.0,17.75)),d=p(t,17.2,19.1);
  M(t,[['DE',17.15],['L’INTÉRIEUR',17.42]],0,500,96,B,700,{c:1,sp:-.02});M(t,[['À',18.1],['LA',18.22],['FAÇADE',18.38]],0,605,96,J,700,{c:1,sp:-.02});
  // mur en perspective, par bandes
  const X0=mix(1300,120,k)-30*d,w=850,cy=1230,st=3,h=960;for(let x=0;x<w;x+=st){const u=x/w,v=.86+.2*u,uu=u*1.0/(1.0+.16*(1-u)*1)*(1);const sx=(u*(1.06)/(1.0+.06*u))*mur.width;const hh=h*v*(1+.03*d);c.drawImage(mur,Math.min(sx,mur.width-4),0,mur.width*st/w,mur.height,X0+x,cy-hh/2,st+.8,hh)}
  // cartes qui s'avancent, une par temps
  [['bel',17.5],['euro',17.9],['gold',18.3],['ngC',18.7]].forEach(([n,a],i)=>{const q=Math.sin(Math.PI*p(t,a,a+.55));if(q>0){const s=S[n];g(()=>{c.translate(X0+[125,335,545,755][i],cy+[-300,0,-300,0][i]);const z=mix(.55,1.05,q);c.globalAlpha=cl(q*4);c.scale(z,z);c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=60;c.fillStyle=[J,B,R,J][i];rr(-170,-235,340,470,14);c.fill();c.shadowColor='transparent';c.drawImage(s.k,-s.w/2-s.m,-s.h/2-s.m)})}});
  logo('lb');url(B)}
function s9(t){ // 19 - 21.5
  const x0=1080*(1-oE(p(t,18.95,19.3)));rect(x0,0,W,H,B);g(()=>{c.translate(x0,0);
  M(t,[['peinture',19.1],['100 %',19.6]],0,510,86,N,500,{c:1});
  const z=430,w=larg('acrylique',z),k=p(t,20.0,21.4);if(t>20)g(()=>{c.shadowColor='rgba(0,0,0,.18)';c.shadowBlur=50;c.shadowOffsetY=30;T('acrylique',mix(1100,W-w-40,mix(oC(k),k,.35)),860,z,R)});
  const m=oB(p(t,19.25,19.85)),q=p(t,19.8,21.5);disc(540,1980,650*oE(p(t,19.05,19.7))+20*q,J);D('ngG',165,mix(2000,915,m),1+.04*q,0,1,.5,1);logo('ln')})}
function s10(t){ // 21.5 - 23.5
  const k=oE(p(t,21.5,22.1)),b=oE(p(t,21.6,22.3)),d=p(t,21.8,23.6);
  rect(0,0,W,H,B);disc(mix(200,580,k),mix(-600,240,k),1000+30*d,R);disc(50,10,430*k,B);
  M(t,[['Votre',21.6],['chantier',21.84],['est',22.18]],0,640,84,B,500,{c:1});M(t,[['prêt',22.34],['à',22.48],['démarrer ?',22.56]],0,765,120,B,700,{c:1});
  D('villa',-90,mix(2000,835,b)-20*d,1+.04*d,0,1,.5,1);logo('ln');url(B)}
function bandes(t){ // 21.25 - 21.5 fermeture
  for(let i=0;i<5;i++){const k=io(p(t,21.22+i*.03,21.42+i*.03));const w=W/5;if(k>0)rect(i*w+w/2*(1-k),0,w*k+1,H,B)}}
function s11(t){ // 23.5 - 25
  rect(0,0,W,H,B);const a=oE(p(t,23.5,24)),d=p(t,23.8,25.1);disc(540,2030,700*a+20*d,J);disc(1140,120,280*a+20*d,R);
  M(t,[['Donnez-lui',23.56],['de',24.0],['la',24.1]],0,465,96,N,500,{c:1});G(t,'couleur',24.21,0,670,262,R,{c:1,de:1.8});
  const u=(a,b)=>oB(p(t,a,b));D('euroG',120,mix(2100,840,u(23.65,24.15)),1,0);D('goldG',40,mix(2100,1245,u(23.52,24.0)),1,0);D('mainC',560,mix(2150,965,u(23.75,24.3)),1,Math.sin((t-24)*7)*3*p(t,24.2,24.4),1,.6,1);logo('ln')}
function s12(t){ // 25 - 30
  rect(0,0,W,H,B);
  const lp=io(p(t,25.2,25.85));g(()=>{c.beginPath();c.rect(170,200,740*lp,300);c.clip();c.drawImage(I.logo,190,260,700,700/4.23)});
  if(lp>0&&lp<1)rect(172+740*lp,275,8,120,R);
  const up=(a,f)=>{const k=oE(p(t,a,a+.6));if(k>0)g(()=>{c.globalAlpha=cl(k*2);c.translate(0,(1-k)*220);f()})},ct=(s,y,z,col,w,sp)=>{F(z,w,sp);T(s,(W-c.measureText(s).width)/2,y,z,col,w,sp)};
  up(25.35,()=>{c.fillStyle=J;rr(90,520,900,330,36);c.fill();ct('Rond-point de la cité,',655,62,N,500);ct('en face de la mosquée',750,80,N,700,-.05)});
  const pr=Math.sin(Math.PI*p(t,27.7,28.05))+.35*Math.sin(Math.PI*p(t,28.6,29))+.35*Math.sin(Math.PI*p(t,29.2,29.6));
  up(25.6,()=>{g(()=>{c.translate(540,965);c.scale(1+.09*pr,1+.09*pr);c.fillStyle=N;rr(-320,-65,640,130,65);c.fill();c.translate(-540,-965);ct('Appelez-nous',984,54,B,700,0)})});
  up(25.5,()=>{c.fillStyle=R;rr(90,1080,900,620,36);c.fill()});
  [['07 58 75 41 17',62],['07 69 35 70 84',62],['sanpedro@neuce.com',50],['www.neuce.com',50]].forEach(([s,z],i)=>up(26.0+i*.25,()=>{const y=1140+i*132;c.strokeStyle=B;c.lineWidth=3;rr(180,y,720,106,53);c.stroke();ct(s,y+53+z*.36,z,B,700,0)}))}
function iris(t){const a=io(p(t,24.72,25.0)),b=io(p(t,24.86,25.16));if(a>0)disc(1140,120,mix(300,2300,a),R);if(b>0)disc(1140,120,mix(0,2300,b),B)}
const OFF=2.5,rouge=document.createElement('canvas'),ECL=[];
const alea=(a=>()=>{a=a*16807%2147483647;return a/2147483647})(4242);
function s0(t){ // accroche : STOP, la peinture se fissure et tombe
  const z=mix(1.35,1.12,oE(p(t,.45,1.5)))+.05*p(t,1.2,2.3)+2.2*iC(p(t,2.28,2.5)),q=I.ecaille,h=H*z,x=540-h*.5,y=960-h*.5;
  c.drawImage(q,x,y,h,h);rect(0,0,W,H,'rgba(20,12,8,.42)');
  g(()=>{zoom(1+1.2*iC(p(t,2.28,2.5)));
    M(t,[['Vos',.76],['murs',.98]],90,800,150,B,700,{sh:1});G(t,'vieillissent',1.27,72,985,188,B,{sh:1,de:1.9});G(t,'trop vite ?',1.76,85,1180,205,J,{sh:1,de:2.2})});
  const sec=(1-p(t,0,.42))**2,dx=Math.sin(t*95)*26*sec,dy=Math.cos(t*80)*20*sec;
  for(const e of ECL){const k=Math.max(0,t-e.a);if(k>1.1)continue;const f=k*k*4200-k*260*e.u;
    g(()=>{c.translate(e.x+dx+e.v*k*420,e.y+dy+f);c.rotate(e.r*k*3.2);c.scale(1-Math.min(.35,k*.6),1);
      c.beginPath();e.q.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();
      if(k>0){g(()=>{c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.shadowOffsetY=16;c.fillStyle='#8f1424';c.fill()})}
      c.clip();c.drawImage(rouge,-e.x-60,-e.y-60)})}
  // fissures juste avant la chute
  const f=p(t,.3,.5);if(f>0&&t<.62)g(()=>{c.globalAlpha=f*(1-p(t,.5,.62));c.strokeStyle='#5d0b17';c.lineWidth=5;for(const e of ECL)if(e.d<f*1300){c.beginPath();e.q.forEach(([a,b],i)=>i?c.lineTo(e.x+a+dx,e.y+b+dy):c.moveTo(e.x+a+dx,e.y+b+dy));c.closePath();c.stroke()}});
  logo('lb')}
function prepS0(){rouge.width=W+120;rouge.height=H+120;const q=rouge.getContext('2d');q.fillStyle=R;q.fillRect(0,0,W+120,H+120);q.fillStyle=B;q.textAlign='center';q.font='700 375px IN';q.letterSpacing='-16px';q.fillText('STOP',592,1115);
  q.fillStyle=J;q.fillRect(330,1210,540,34);
  const nx=7,ny=11,P=[];for(let j=0;j<=ny;j++){P.push([]);for(let i=0;i<=nx;i++){const bx=i==0||i==nx,by=j==0||j==ny;P[j].push([-60+i*(W+120)/nx+(bx?0:(alea()-.5)*130),-60+j*(H+120)/ny+(by?0:(alea()-.5)*140)])}}
  const add=v=>{const x=v.reduce((a,b)=>a+b[0],0)/v.length,y=v.reduce((a,b)=>a+b[1],0)/v.length,d=Math.hypot(x-540,y-980);ECL.push({x,y,d,q:v.map(([a,b])=>[a-x+Math.sign(a-x)*.8,b-y+Math.sign(b-y)*.8]),a:.46+d/1300*.26+alea()*.07,r:(alea()-.5)*2,v:(x-540)/540+(alea()-.5)*.5,u:alea()})};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1];if(alea()<.5){add([a,b,d]);add([b,e,d])}else add([a,b,e,d])}}
function scene(t){ if(t<0)return s0(t+OFF);
  if(t<1.72)s1(t);else if(t<1.95){s1(t);const k=oC(p(t,1.72,1.95));g(()=>{c.translate(W*(1-k),0);c.beginPath();c.rect(0,0,W+500,H);c.clip();s2(t)})}
  else if(t<3.5)s2(t);else if(t<7.5)s3(t);else if(t<10.0)s4(t);
  else if(t<10.12){s5(t);g(()=>{const x=-1200*iC(p(t,9.82,10.12));c.beginPath();c.rect(0,0,W+x,H);c.clip();c.translate(x,0);femme(t)})}
  else if(t<11.78)s5(t);else if(t<14)s6(t);else if(t<17)s7(t);else if(t<18.95)s8(t);else if(t<19.3){s8(t);s9(t)}
  else if(t<21.56){s9(t);bandes(t)}else if(t<23.5)s10(t);else if(t<25.16){s11(t);iris(t)}else s12(t)}
// instants ou le mouvement est rapide : plus de sous-images
const vifs=[[-2.5,-1.3],[-1.28,-.4],[-.25,1.3],[1.7,2.3],[2.5,3.4],[6.9,7.5],[8.4,8.7],[9.8,11],[11.7,13.2],[14,15],[17,17.8],[18.9,21.6],[21.6,22.4],[23.5,25.6]];
const acc=document.createElement('canvas');acc.width=W;acc.height=H;const A=acc.getContext('2d');
window.renderAt=t=>{t-=OFF;const n=t>6.95&&t<7.5?28:vifs.some(([a,b])=>t>=a&&t<=b)?12:1;for(let i=0;i<n;i++){c=n>1?A:X;c.save();scene(t+(i/n)*.6/30);c.restore();if(n>1){X.globalAlpha=1/(i+1);X.drawImage(acc,0,0);X.globalAlpha=1}}};
window.ready=(async()=>{await Promise.all([document.fonts.load('500 40px IN'),document.fonts.load('700 40px IN')]);
  const L={ecaille:'33634506.jpg',maison:'41089140.jpg',femme:'3967022.jpg',magasin:'magasin.jpg',homme:'p18814060.png',fan:'p28586906.png',main:'p13857726.png',imm:'b39462286.png',villa:'b1115804.png',ng:'ng.png',euro:'euro.png',gold:'gold.png',bel:'bel.png',logo:'logo.png',lb:'logo-blanc.png'};
  await Promise.all(Object.entries(L).map(async([k,f])=>{const i=new Image;i.src='../img/'+f;await i.decode();I[k]=i}));
  prepS0();spr('homme',I.homme,760,{s:.5});spr('fan',I.fan,760,{f:'grayscale(1) contrast(1.15)'});spr('mainNB',I.main,680,{f:'grayscale(1) contrast(1.15)'});spr('mainC',I.main,520);
  spr('immeuble',I.imm,1380);spr('villa',I.villa,1290,{s:.2});spr('ngP',I.ng,520);spr('ngG',I.ng,750);spr('euroG',I.euro,480);spr('goldG',I.gold,600);
  spr('bel',I.bel,280,{s:.3});spr('euro',I.euro,280,{s:.3});spr('gold',I.gold,280,{s:.3});spr('ngC',I.ng,280,{s:.3});
  spr('ln',I.logo,330,{s:0,m:4});spr('lb',I.lb,330,{s:0,m:4});spr('lm',I.logo,330,{s:0,m:4,f:'brightness(0)'});
  const svg=async(n,v,w,h,d)=>{const i=new Image;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*4}" height="${h*4}" viewBox="0 0 ${w} ${h}">${v}</svg>`);await i.decode();spr(n,i,d,{s:.22})};
  const go='<defs><radialGradient id="a" cx=".35" cy=".6"><stop offset="0" stop-color="#d9f1ff"/><stop offset=".45" stop-color="#5fb4ea"/><stop offset="1" stop-color="#1f6fb5"/></radialGradient></defs><path d="M50 4C62 34 94 56 94 84A44 44 0 0 1 6 84C6 56 38 34 50 4Z" fill="url(#a)"/>';
  await svg('goutte',go,100,130,130);await svg('goutteG',go,100,130,250);
  await svg('nuage','<defs><linearGradient id="a" x2="0" y2="1"><stop offset="0" stop-color="#dfe2e7"/><stop offset="1" stop-color="#7f8794"/></linearGradient></defs><path d="M50 120a40 40 0 0 1-4-80A56 56 0 0 1 150 36a42 42 0 0 1 4 84Z" fill="url(#a)"/>',200,130,480);
  await svg('soleil','<defs><radialGradient id="a" cx=".35" cy=".3"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#F7C92E"/><stop offset="1" stop-color="#e8930f"/></radialGradient></defs><g transform="translate(100 100)">'+[...Array(10)].map((_,i)=>`<rect x="-9" y="-98" width="18" height="30" rx="9" fill="#F5B820" transform="rotate(${i*36})"/>`).join('')+'<circle r="58" fill="url(#a)"/></g>',200,200,450);
  mur.width=1200;mur.height=1280;const q=mur.getContext('2d');q.imageSmoothingQuality='high';
  [['bel','#e7ecd2'],['euro',J],['gold',B],['ng','#d9e6ee'],['gold',R],['ng',B],['bel',J],['euro','#f7ded6'],['euro',B],['gold','#e9e3cf'],['ng',J],['bel',R]].forEach(([n,f],i)=>{const x=i%4*300,y=(i/4|0)*428;q.fillStyle=f;q.beginPath();q.roundRect(x,y,288,416,8);q.fill();const im=I[n],w=225,h=w*im.height/im.width;q.shadowColor='#0005';q.shadowBlur=20;q.shadowOffsetY=12;q.drawImage(im,x+31,y+(416-h)/2,w,h);q.shadowColor='transparent'});
})();
