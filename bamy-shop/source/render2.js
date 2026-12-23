const {chromium}=require('playwright'),{spawn}=require('child_process');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
await Promise.all([['','Bamy_Shop_demo.mp4'],['?clean','Bamy_Shop_sans_mention.mp4']].map(async([q,name])=>{
 const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log(e.message);process.exit(1)});await p.goto('file://'+__dirname+'/ad2.html'+q);
 await p.evaluate(async()=>{await Promise.all([...document.fonts].map(f=>f.load()));await Promise.all([...document.images].filter(i=>i.getAttribute('src')).map(i=>i.decode()))});
 const f=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-r','30','-i','-','-i','mix.wav','-c:v','libx264','-crf','21','-maxrate','3800k','-bufsize','7600k','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',name],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<853;i++){await p.evaluate(t=>render(t),i/30);const s=await p.screenshot({type:'jpeg',quality:92});if(!f.stdin.write(s))await new Promise(r=>f.stdin.once('drain',r))}
 f.stdin.end();await new Promise(r=>f.on('close',r))}));
await b.close()})();
