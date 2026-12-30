// Génère storyboard.png (6 vignettes 9:16). Usage : node storyboard.js <dossier node_modules>
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const nm=process.argv[2];
const font=(f,n)=>`data:font/woff2;base64,${fs.readFileSync(path.join(nm,'@fontsource',f,'files',n)).toString('base64')}`;
const face=(x,y,s,mouth=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-130 330Q-120 130 0 125Q120 130 130 330Z" fill="#e9e3da"/><rect x="-28" y="60" width="56" height="85" fill="#6b4230"/>
<ellipse cx="0" cy="0" rx="78" ry="98" fill="#8a5a40"/><path d="M-82 -25Q-88 -118 0 -115Q88 -118 82 -25Q50 -72 0 -70Q-50 -72 -82 -25Z" fill="#171010"/>
<circle cx="-28" cy="-8" r="8" fill="#140c08"/><circle cx="28" cy="-8" r="8" fill="#140c08"/>
<ellipse cx="0" cy="46" rx="24" ry="${mouth?17:6}" fill="#3a1713"/></g>`;
const wire='M60 560C200 420 330 640 210 690S90 560 250 540S480 700 330 730S120 790 290 800S520 640 560 760';
const wires=(o=1,w=9)=>`<path d="${wire}" fill="none" stroke="#e8e4df" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/><circle cx="60" cy="560" r="20" fill="#e8e4df" opacity="${o}"/><circle cx="560" cy="760" r="20" fill="#e8e4df" opacity="${o}"/>`;
const clock=(x,y,r,a)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#efe2c4" stroke="#a9812f" stroke-width="${r*.16}"/>${[...Array(12)].map((_,i)=>`<line transform="rotate(${i*30})" y1="${-r*.82}" y2="${-r*.68}" stroke="#3a2b14" stroke-width="4"/>`).join('')}<line transform="rotate(${a})" y2="${-r*.6}" stroke="#2a1c0a" stroke-width="7"/><line transform="rotate(${a*4})" y2="${-r*.4}" stroke="#2a1c0a" stroke-width="10"/></g>`;
const box=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="260" fill="url(#halo)"/>
<path d="M-125 -40Q-125 -190 0 -190Q125 -190 125 -40Z" fill="#dfe3ea"/><rect x="-135" y="-25" width="270" height="165" rx="70" fill="#f7f8fa"/>
<ellipse cx="0" cy="-22" rx="110" ry="24" fill="#2b2f36"/>
${[-48,48].map(d=>`<g transform="translate(${d} -92)"><ellipse rx="30" ry="36" fill="#fff" stroke="#c3c9d3" stroke-width="3"/><rect x="-10" y="22" width="20" height="62" rx="10" fill="#fff" stroke="#c3c9d3" stroke-width="3"/></g>`).join('')}<circle cy="55" r="8" fill="#4ea8ff"/></g>`;
const B=(y,t,s=88,c='#fff',x=320)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="M" font-weight="900" font-size="${s}" fill="${c}">${t}</text>`;
const C=(y,t,s=72,c='#fff')=>`<text x="320" y="${y}" text-anchor="middle" font-family="V" font-size="${s}" fill="${c}">${t}</text>`;
const glow=s=>`<g filter="url(#glow)">${s}</g>`;
const panels=[
['0–3 s · FACE','Combien de temps tu perds à démêler ça ?','#4a2f24','#120b0a',
 face(320,420,1.35)+wires(1,11)+B(150,'COMBIEN',92)+glow(C(240,'de temps perdu ?',70,'#9fd0ff'))],
['3–7 s · ILLUSTRATION','Chaque matin, tu tires, tu forces, ça gâte.','#e9dcc0','#b59a6c',
 clock(530,110,90,70)+clock(110,900,140,-40)+wires(1,13).replace(/#e8e4df/g,'#201714')+C(300,'chaque matin…',78,'#3a2410')+B(480,'ÇA GÂTE',104,'#8d1f14')],
['7–11 s · ILLUSTRATION','Et quand on t’appelle, tu cherches encore.','#1c2a36','#05080c',
 [150,220,290].map(r=>`<circle cx="320" cy="600" r="${r}" fill="none" stroke="#5fb0ff" stroke-width="4" opacity="${1-r/340}"/>`).join('')+
 `<rect x="220" y="420" width="200" height="380" rx="34" fill="#0d0f13" stroke="#8b96a5" stroke-width="5"/><text x="320" y="530" text-anchor="middle" font-family="M" font-size="30" fill="#fff">Appel entrant</text><text x="320" y="575" text-anchor="middle" font-family="M" font-weight="700" font-size="34" fill="#fff">CLIENT</text><circle cx="270" cy="730" r="30" fill="#d9463b"/><circle cx="370" cy="730" r="30" fill="#2fb45a"/>`+
 wires(.55,8)+B(170,'QUAND ON',62)+glow(C(270,'t’appelle…',96,'#9fd0ff'))],
['11–16 s · ILLUSTRATION','Avec ça, tu ouvres, c’est connecté.','#14243d','#03060d',
 box(320,560,1.25)+C(190,'tu ouvres…',80)+glow(B(920,'CONNECTÉ',80,'#7fc0ff'))],
['16–20 s · ILLUSTRATION','Tes mains restent libres.','#d98a43','#3a1c16',
 `<circle cx="320" cy="420" r="190" fill="#ffd28a" opacity=".55"/><path d="M0 760L70 640L190 760L330 620L470 760L570 660L640 730V1136H0Z" fill="#4a241c"/>
 <g fill="#140b09"><circle cx="320" cy="520" r="62"/><path d="M230 620Q320 570 410 620L400 830H240Z"/><path d="M245 825h60l-10 220h-60ZM335 825h60l15 220h-60Z"/><path d="M235 630L165 800h35L265 670ZM405 630L475 800h-35L375 670Z"/><path d="M130 805h95l15 120h-125ZM415 805h95l15 120h-125Z"/></g>
 <circle cx="262" cy="525" r="13" fill="#fff"/><circle cx="378" cy="525" r="13" fill="#fff"/>`+
 [40,75,110].map(r=>`<path d="M${250-r} ${525-r}q${-r*.5} ${r} 0 ${r*2}M${390+r} ${525-r}q${r*.5} ${r} 0 ${r*2}" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>`).join('')+
 C(170,'tes mains',92)+B(290,'LIBRES',110)],
['20–24 s · FACE','[Prix] francs. Écris-moi sur WhatsApp.','#4a2f24','#120b0a',
 face(320,430,1.2)+box(470,720,.55)+B(170,'[PRIX] F',96)+`<rect x="90" y="890" width="460" height="100" rx="50" fill="#25b35a"/>`+B(955,'Écris-moi sur WhatsApp',34)]];
const html=`<style>@font-face{font-family:M;font-weight:400;src:url(${font('montserrat','montserrat-latin-400-normal.woff2')})}
@font-face{font-family:M;font-weight:700;src:url(${font('montserrat','montserrat-latin-700-normal.woff2')})}
@font-face{font-family:M;font-weight:900;src:url(${font('montserrat','montserrat-latin-900-normal.woff2')})}
@font-face{font-family:V;src:url(${font('great-vibes','great-vibes-latin-400-normal.woff2')})}
body{margin:0;width:1140px;padding:30px;background:#f1efec;font-family:M;display:grid;grid-template-columns:repeat(3,360px);gap:30px}
h1{grid-column:1/-1;margin:0;font-size:32px;font-weight:900}b{display:block;font-size:17px;margin:12px 0 4px}p{margin:0;font-size:17px;line-height:1.4}svg{display:block;border-radius:24px}</style>
<h1>Écouteurs · « La minute perdue » · 24 s</h1>`+panels.map(([t,v,a,b,s],i)=>`<div><svg width="360" height="640" viewBox="0 0 640 1136"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="halo"><stop stop-color="#4ea8ff" stop-opacity=".7"/><stop offset="1" stop-color="#4ea8ff" stop-opacity="0"/></radialGradient><filter id="glow" x="-30%" y="-60%" width="160%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="12" flood-color="#3d9bff"/></filter></defs><rect width="640" height="1136" fill="url(#g${i})"/>${s}</svg><b>${i+1} · ${t}</b><p>« ${v} »</p></div>`).join('');
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1200,height:800},deviceScaleFactor:2});
await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'storyboard.png'),fullPage:true});await br.close();})();
