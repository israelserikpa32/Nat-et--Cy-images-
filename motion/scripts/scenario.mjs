// Scénario illustré → pages JPEG + PDF. Usage : node motion/scripts/scenario.mjs <client>/scenario/scenario.html
import {createRequire} from 'module';
import {execFileSync} from 'child_process';
import path from 'path';
const {chromium} = createRequire(import.meta.url)('playwright');
const file = path.resolve(process.argv[2]), dir = path.dirname(file);
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 1.5});
const miss = [];
p.on('requestfailed', (r) => miss.push(r.url()));
await p.goto('file://' + file, {waitUntil: 'load'});
await p.evaluate(() => document.fonts.ready);
const out = [];
for (const [i, s] of (await p.locator('.page').all()).entries()) {
  const f = path.join(dir, `page-${i + 1}.jpg`);
  await s.screenshot({path: f, type: 'jpeg', quality: 86});
  out.push(f);
}
await b.close();
execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nI=[Image.open(f).convert("RGB") for f in sys.argv[2:]]\nI[0].save(sys.argv[1],save_all=True,append_images=I[1:],resolution=150,quality=86)', path.join(dir, 'scenario.pdf'), ...out]);
if (miss.length) console.error('Images introuvables :', miss);
console.log(out.length, 'pages →', path.join(dir, 'scenario.pdf'));
