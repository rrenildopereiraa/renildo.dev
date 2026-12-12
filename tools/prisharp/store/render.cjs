const { chromium } = require("playwright");
// node render.cjs <dir> <host>...: renders store-<n>.png in <dir>, 1280×800 as
// the Chrome Web Store asks, for each <n>-page.png and <n>-pop.png that
// capture.cjs saved there, in the same order.
const [dir, ...hosts] = process.argv.slice(2);
void (async () => {
  const b = await chromium.launch();
  const p = await b.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  });
  for (const [n, host] of hosts.entries()) {
    await p.goto(`file://${dir}/store.html?n=${n}&url=${host}`);
    await p.waitForSelector("body[data-ready]");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${dir}/store-${n + 1}.png` });
  }
  await b.close();
})();
