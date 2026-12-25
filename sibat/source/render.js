// node render3.js            -> vidéo complète ; node render3.js test 1.6 2.4 ... -> planche d'images
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs');
const N=702,W=4,test=process.argv[2]=='test';
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log(e.message);process.exit(1)});await p.goto('file://'+__dirname+'/ad.html');await p.evaluate(()=>ready);return p};
if(test){const p=await open();fs.mkdirSync('t',{recursive:true});let i=0;for(const t of process.argv.slice(3)){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`t/${String(i++).padStart(2,'0')}.jpg`,type:'jpeg'})}await b.close();return}
await Promise.all([...Array(W)].map(async(_,k)=>{const p=await open(),a=Math.round(N*k/W),z=Math.round(N*(k+1)/W);
 const f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','ultrafast','-crf','10','-pix_fmt','yuv420p',`seg${k}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let i=a;i<z;i++){await p.evaluate(t=>render(t),i/30);const s=await p.screenshot({type:'jpeg',quality:93});if(!f.stdin.write(s))await new Promise(r=>f.stdin.once('drain',r))}
 f.stdin.end();await new Promise(r=>f.on('close',r))}));await b.close();
fs.writeFileSync('seg.txt',[...Array(W)].map((_,k)=>`file seg${k}.mp4`).join('\n'))})();
