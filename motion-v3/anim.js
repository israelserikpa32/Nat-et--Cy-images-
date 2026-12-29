const W=1080,H=1920,c=document.getElementById('c'),x=c.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(t,s,d)=>clamp((t-s)/d);
const out=p=>1-Math.pow(1-p,3), back=p=>1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
function rr(X,Y,w,h,r,f){x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=f;x.fill()}
function circ(X,Y,r,f){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=f;x.fill()}
function line(pts,w,col){x.beginPath();x.moveTo(...pts[0]);for(const p of pts.slice(1))x.lineTo(...p);x.lineWidth=w;x.strokeStyle=col;x.lineCap='round';x.lineJoin='round';x.stroke()}
function poly(pts,f){x.beginPath();x.moveTo(...pts[0]);for(const p of pts.slice(1))x.lineTo(...p);x.closePath();x.fillStyle=f;x.fill()}
function txt(s,X,Y,size,col,weight=800,align='center'){x.font=`${weight} ${size}px "Inter Display", Inter`;x.fillStyle=col;x.textAlign=align;x.textBaseline='middle';x.fillText(s,X,Y)}
function pop(p,X,Y,fn){if(p<=0)return;x.save();x.translate(X,Y);const s=back(p);x.scale(s,s);fn();x.restore()}
function words(arr,t,start,Y,size,col,step=.22){arr.forEach((w,i)=>pop(P(t,start+i*step,.35),W/2,Y+i*size*1.12,()=>txt(w,0,0,size,Array.isArray(col)?col[i]:col,900)))}
const SKIN='#7a4a30',HAIR='#1c1311';
/* personnage original en aplats ; (X,Y)=hanches */
function hero(X,Y,o){const {top='#f2a93b',bottom='#2f3a5f',mood='shock',sit=false,t=0}=o;x.save();x.translate(X,Y+Math.sin(t*3)*4);
 if(sit){line([[-45,0],[-210,70],[-190,250]],70,bottom);line([[45,0],[210,70],[190,250]],70,bottom);}
 else{line([[-50,0],[-60,330]],72,bottom);line([[50,0],[60,330]],72,bottom);}
 const fy=sit?262:345;rr(sit?-245:-112,fy-10,105,42,21,'#111');rr(sit?140:8,fy-10,105,42,21,'#111');
 poly([[-105,-290],[105,-290],[82,25],[-82,25]],top);
 let hand;if(sit)hand=[[[-95,-255],[-150,-130],[-60,-320]],[[95,-255],[150,-130],[60,-320]]];
 else if(mood==='happy')hand=[[[-95,-260],[-175,-150],[-90,-40]],[[95,-260],[190,-330],[150,-450]]];
 else hand=[[[-95,-260],[-190,-200],[-100,-350]],[[95,-260],[175,-130],[190,-20]]];
 line([[-20,-300],[20,-300]],46,SKIN);
 const hy=sit?-375:-405;
 circ(0,hy-25,112,HAIR);for(let i=-3;i<=3;i++)line([[i*30,hy-110+Math.abs(i)*9],[i*40,hy+(Math.abs(i)>1?70:-70)]],30,HAIR);
 circ(0,hy,88,SKIN);x.beginPath();x.arc(0,hy-18,90,3.35,6.07);x.fillStyle=HAIR;x.fill();
 const sad=mood!=='happy';
 if(mood==='sad'){line([[-48,hy+2],[-18,hy+8]],9,HAIR);line([[18,hy+8],[48,hy+2]],9,HAIR)}
 else{circ(-32,hy+2,mood==='shock'?15:10,'#fff');circ(32,hy+2,mood==='shock'?15:10,'#fff');circ(-32,hy+2,7,HAIR);circ(32,hy+2,7,HAIR)}
 line([[-52,hy-30],[-18,hy-(sad?40:28)]],8,HAIR);line([[18,hy-(sad?40:28)],[52,hy-30]],8,HAIR);
 x.beginPath();if(mood==='happy')x.arc(0,hy+28,28,.2,2.94);else if(mood==='shock')x.arc(0,hy+48,14,0,7);else x.arc(0,hy+66,26,3.6,5.8);x.lineWidth=9;x.strokeStyle='#3a1a14';x.stroke();
 for(const h of hand){line(h.slice(0,2),48,top);line(h.slice(1),38,SKIN);circ(...h[2],25,SKIN)}
 x.restore()}
function garment(X,Y,a,col,s=1){x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);poly([[-40,-70],[40,-70],[95,-35],[70,5],[45,-10],[55,80],[-55,80],[-45,-10],[-70,5],[-95,-35]],col);x.restore()}
const COLS=['#e8554d','#3fa7a0','#f2a93b','#8a5cc2','#e9e2d0','#4777c9'];
function room(bg,floor){x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=floor;x.fillRect(0,1500,W,420);
 rr(40,640,330,880,18,'#6b4530');rr(60,660,140,840,8,'#3b261c');rr(215,660,135,840,8,'#85583c');line([[65,730],[195,730]],7,'#c9b9a5');COLS.forEach((cl,i)=>garment(80+i*21,800+(i%2)*14,0,cl,.75))}
function clock(X,Y,r,m,shake){x.save();x.translate(X+shake,Y);circ(-r*.7,-r*.8,r*.35,'#e8554d');circ(r*.7,-r*.8,r*.35,'#e8554d');circ(0,0,r,'#e8554d');circ(0,0,r*.82,'#fff');
 const a=(7+m/60)/12*6.283,b=m/60*6.283;line([[0,0],[Math.sin(a)*r*.42,-Math.cos(a)*r*.42]],14,'#222');line([[0,0],[Math.sin(b)*r*.66,-Math.cos(b)*r*.66]],9,'#222');circ(0,0,12,'#222');x.restore()}
function cover(img,X,Y,w,h,r,zoom=1){x.save();x.beginPath();x.roundRect(X,Y,w,h,r);x.clip();const s=Math.max(w/img.width,h/img.height)*zoom;x.drawImage(img,X+(w-img.width*s)/2,Y+(h-img.height*s)*.04,img.width*s,img.height*s);x.restore()}
function render(t){const [a,b,cc,d,e,f,g]=T.starts;x.save();
 if(t<b){room('#f3d9b1','#c99a6b');const l=t-a;
  clock(840,700,165,12+Math.floor(l*1.5),Math.sin(t*60)*(l%1<.4?9:0));hero(650,1230,{mood:'shock',t});
  pop(P(t,.05,.35),W/2,270,()=>txt('7h12',0,0,240,'#2a1a12',900));
  pop(P(t,1.2,.4),W/2,470,()=>{rr(-390,-70,780,140,70,'#2a1a12');txt('📅  Entretien à 8h00',0,4,58,'#fff')})}
 else if(t<cc){const l=t-b,dur=cc-b,second=l>dur*.48;room(second?'#d9cbe8':'#f6c9bd','#b98a66');
  const zz=second?l-dur*.48:l;
  for(let i=0;i<9;i++){const p=(l*.8+i*.137)%1;garment(650+(i%2?1:-1)*p*(300+i*25),900-Math.sin(p*3.1)*420+p*600,p*7+i,COLS[i%6],.8)}
  hero(650,1230,{top:second?'#8a7f5c':'#e8554d',bottom:second?'#5b4a3a':'#2f3a5f',mood:'sad',t});
  pop(P(zz,.05,.3),W/2,330,()=>{x.rotate(second?.07:-.07);rr(-430,-115,860,230,30,'#c3252b');txt(second?'TROP VIEUX !':'TROP SERRÉ !',0,6,112,'#fff',900)})}
 else if(t<d){const l=t-cc;const k=1+out(P(l,0,3))*.07;x.translate(W/2,1100);x.scale(k,k);x.translate(-W/2,-1100);room('#4a4e69','#353348');
  for(let i=0;i<34;i++){const dy=out(P(l,i*.03,.5));garment(160+(i*263)%780,-100+dy*(1470+(i*71)%260+100),(i*1.7)%6,COLS[i%6],1.25)}
  hero(560,1300,{top:'#c9c6d6',bottom:'#2f3a5f',mood:'sad',sit:true,t:0});
  for(let i=0;i<8;i++)garment(130+i*125,1660+(i%3)*50,i*.9,COLS[(i+2)%6],1.3);
  x.restore();x.save();words(['UNE ARMOIRE','PLEINE…'],t,cc+.05,230,112,'#fff');words(['ET RIEN','À METTRE.'],t,cc+1.45,490,112,'#ffcf5c')}
 else if(t<e){const l=t-d;x.fillStyle='#17110d';x.fillRect(0,0,W,H);circ(W/2,H/2,out(P(l,0,.45))*1300,'#e9b872');circ(W/2,H/2,out(P(l,.12,.5))*1300,'#1d1612');
  pop(P(l,.2,.4),W/2,860,()=>txt('CHRIST',0,0,210,'#fff',900));pop(P(l,.38,.4),W/2,1050,()=>txt('BOUTIQUE',0,0,160,'#e9b872',900));
  rr(W/2-300*out(P(l,.6,.4)),1160,600*out(P(l,.6,.4)),10,5,'#e9b872')}
 else if(t<f){const l=t-e;x.fillStyle='#efe3d0';x.fillRect(0,0,W,H);circ(980,200,320,'#e9b872');circ(60,1780,260,'#7b2432');
  words(['DES TENUES','DE VILLE'],t,e+.05,230,118,'#1d1612',.18);pop(P(l,.6,.4),W/2,490,()=>{rr(-330,-55,660,110,55,'#1d1612');txt('PRÊTES À PORTER',0,3,54,'#e9b872')});
  IMG.forEach((im,i)=>{const p=out(P(l,.2+i*.22,.5)),X=80+(i%2)*480,Y=620+Math.floor(i/2)*620;x.save();x.translate(X+220+(1-p)*(i%2?900:-900),Y+295);x.rotate((i%2?1:-1)*.03);rr(-232,-307,464,614,34,'#fff');cover(im,-220,-295,440,590,26);x.restore()})}
 else if(t<g){const seg=(g-f)/3,i=Math.min(2,Math.floor((t-f)/seg)),l=t-f-i*seg;
  const bg=['#1f2c4d','#12604a','#7b2432'][i];x.fillStyle=bg;x.fillRect(0,0,W,H);
  for(let k=0;k<7;k++)circ(((k*310+t*90)%1400)-150,(k*433)%H,90+(k%3)*60,'rgba(255,255,255,.07)');
  const p=out(P(l,0,.35));rr(95+(1-p)*W,425,890,1320,54,'#fff');cover(IMG[i],110+(1-p)*W,440,860,1290,42,1+l*.06);
  const lab=['AU BUREAU','EN RENDEZ-VOUS','EN SORTIE'][i],nm=['Tailleur marine','Robe émeraude','Combinaison bordeaux'][i];
  pop(P(l,.08,.35),W/2,230,()=>txt(lab,0,0,i===1?104:136,'#fff',900));
  pop(P(l,.25,.35),W/2,1745,()=>{rr(-350,-60,700,120,60,'#e9b872');txt(nm,0,3,56,'#1d1612')})}
 else{const l=t-g;x.fillStyle='#1d1612';x.fillRect(0,0,W,H);
  IMG.forEach((im,i)=>cover(im,30+i*258,90+(1-out(P(l,i*.08,.5)))*-800,246,560,30));
  pop(P(l,.15,.4),W/2,810,()=>txt('CHRIST',0,0,170,'#fff',900));pop(P(l,.25,.4),W/2,970,()=>txt('BOUTIQUE',0,0,130,'#e9b872',900));
  pop(P(l,.5,.4),W/2,1230,()=>{const s=1+Math.sin(l*6)*.025;x.scale(s,s);rr(-470,-100,940,200,100,'#1fa855');txt('Écris STYLE sur WhatsApp',0,4,66,'#fff')});
  pop(P(l,.75,.4),W/2,1450,()=>txt('07 69 34 67 41',0,0,110,'#fff',900))}
 x.restore()}
