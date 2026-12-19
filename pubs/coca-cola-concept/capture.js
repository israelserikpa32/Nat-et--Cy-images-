// Usage: node capture.js <outDir> [fps] [t1,t2,...]
// Sans liste de temps : capture toute la timeline image par image.
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

(async () => {
  const out = process.argv[2];
  const fps = Number(process.argv[3] || 30);
  const only = process.argv[4] ? process.argv[4].split(",").map(Number) : null;
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto("file://" + path.join(__dirname, "index.html") + "#capture");
  await page.evaluate(() => document.fonts.ready);
  const stage = await page.$("#stage");
  const dur = await page.evaluate(() => window.DURATION);
  const times = only || Array.from({ length: Math.round(dur * fps) }, (_, i) => i / fps);
  for (let i = 0; i < times.length; i++) {
    await page.evaluate(t => window.seekTo(t), times[i]);
    const name = only ? `t${times[i].toFixed(2)}.jpg` : `f${String(i).padStart(4, "0")}.jpg`;
    await stage.screenshot({ path: path.join(out, name), type: "jpeg", quality: 92 });
  }
  await browser.close();
})();
