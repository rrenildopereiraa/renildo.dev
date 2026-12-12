const { chromium } = require("playwright");
// node tiles.cjs <dir> [<n>]: renders tile-small.png (440×280) and
// tile-large.png (1400×560) in <dir>, the store's promotional tiles. The large
// one shows <n>-pop.png from capture.cjs, the first scene unless <n> is given.
const [dir, n = "0"] = process.argv.slice(2);
void (async () => {
  const b = await chromium.launch();
  for (const [size, width, height] of [
    ["small", 440, 280],
    ["large", 1400, 560],
  ]) {
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto(`file://${dir}/tile.html?size=${size}&pop=${n}`);
    await p.waitForSelector("body[data-ready]");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${dir}/tile-${size}.png` });
    await p.close();
  }
  await b.close();
})();
