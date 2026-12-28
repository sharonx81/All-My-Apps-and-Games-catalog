const { chromium } = require('playwright');
const path = require('path');
const out = path.resolve(process.argv[2]);
(async () => {
  const b = await chromium.launch();
  const shot = async (name, hash, width, height, file) => {
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto('file://' + path.join(__dirname, name + '.html') + hash);
    await p.screenshot({ path: path.join(out, file), type: 'jpeg', quality: 86 });
    await p.close();
  };
  for (const n of ['roulette', 'cube', 'graham']) {
    await shot(n, '', 1200, 900, n + '.jpg');
    await shot(n, '#icon', 512, 512, n + '-icon.jpg');
  }
  await shot('toggle', '', 1200, 900, 'toggle.jpg');
  await b.close();
})();
