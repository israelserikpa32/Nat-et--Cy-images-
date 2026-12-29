const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const T=JSON.parse(fs.readFileSync('timing.json'));
const imgs=[1,2,3,4].map(i=>'data:image/png;base64,'+fs.readFileSync(`t${i}.png`).toString('base64'));
const b=await chromium.launch(),pg=await b.newPage(),errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.setContent('<canvas id=c width=1080 height=1920></canvas><script>const T='+JSON.stringify(T)+';'+fs.readFileSync('anim.js','utf8')+'</script>');
await pg.evaluate(async u=>{window.IMG=await Promise.all(u.map(s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s})));await document.fonts.load('900 100px "Inter Display"')},imgs);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-f','f32le','-ar','44100','-ac','1','-i','mix.f32','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','-c:v','libx264','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart','/home/user/Nat-et--Cy-images-/christ-boutique-v3-motion.mp4'],{stdio:['pipe','inherit','inherit']});
for(let n=0;n<Math.floor(T.total*30);n++){const d=await pg.evaluate(t=>{render(t);return c.toDataURL('image/jpeg',.92).slice(23)},n/30);if(errs.length)throw errs[0];
 if(!ff.stdin.write(Buffer.from(d,'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();ff.on('close',c=>console.log('exit',c));await b.close()})();
