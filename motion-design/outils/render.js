// Rendu image par image d'une page qui expose window.renderAt(seconde) et window.ready (Promise).
// Captures : node render.js page.html --shots 0,0.5,1.2 --out dossier [--prefix scene-01-]
// Video    : node render.js page.html --video sortie.mp4 [--audio son.wav] [--from 0 --to 15] [--fps 30]
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const a = process.argv.slice(2), page0 = path.resolve(a[0]);
const opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
const fps = +opt('fps', 30), from = +opt('from', 0), to = +opt('to', 15);
async function open() {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => { console.error('ERREUR PAGE', e.message); process.exitCode = 1; });
  await p.goto('file://' + page0); await p.evaluate(() => window.ready);
  return [b, p];
}
(async () => {
  if (opt('shots')) {
    const out = path.resolve(opt('out', '.')); fs.mkdirSync(out, { recursive: true });
    const [b, p] = await open();
    for (const t of opt('shots').split(',')) {
      await p.evaluate(t => window.renderAt(t), +t);
      await p.screenshot({ path: path.join(out, `${opt('prefix', '')}${(+t).toFixed(2)}s.png`) });
    }
    return b.close();
  }
  const n = Math.round((to - from) * fps), W = Math.min(4, os.cpus().length), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rendu-'));
  await Promise.all([...Array(W).keys()].map(async w => {
    const [b, p] = await open();
    for (let i = w; i < n; i += W) {
      await p.evaluate(t => window.renderAt(t), from + i / fps);
      await p.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 95 });
    }
    await b.close();
  }));
  const au = opt('audio'), out = path.resolve(opt('video'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', fps, '-i', path.join(tmp, '%05d.jpg'), ...(au ? ['-ss', from, '-i', au] : []),
    '-t', to - from, '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-pix_fmt', 'yuv420p', ...(au ? ['-c:a', 'aac', '-b:a', '160k'] : []), '-movflags', '+faststart', out], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true }); console.log('OK', out, n, 'images');
})();
