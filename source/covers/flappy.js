// Makes Flappy Roadster's cover and logo from the running game. Usage: node flappy.js <Flappy-Roadster folder> <img folder>
const { chromium } = require('playwright');
const path = require('path');
const [src, out] = process.argv.slice(2).map(p => path.resolve(p));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.25 });
  await p.goto('file://' + path.join(src, 'index.html'));
  await p.waitForTimeout(1200);
  await p.addStyleTag({ content: '.ui{display:none!important}' });
  for (let i = 0; i < 5; i++) {
    await p.keyboard.press('Space');
    await p.waitForTimeout(480);
  }
  const shot = await p.screenshot();
  const crop = (x, y, w, h, W, H) => p.evaluate(async ([s, x, y, w, h, W, H]) => {
    const im = new Image();
    im.src = 'data:image/png;base64,' + s;
    await im.decode();
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    c.getContext('2d').drawImage(im, x * 1.25, y * 1.25, w * 1.25, h * 1.25, 0, 0, W, H);
    return c.toDataURL('image/jpeg', .86).split(',')[1];
  }, [shot.toString('base64'), x, y, w, h, W, H]);
  const save = (n, d) => require('fs').writeFileSync(path.join(out, n), Buffer.from(d, 'base64'));
  save('flappy.jpg', await crop(200, 0, 960, 720, 1200, 900));
  save('flappy-icon.jpg', await crop(248, 20, 180, 180, 256, 256));
  await b.close();
})();
