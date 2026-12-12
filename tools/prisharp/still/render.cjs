const { chromium } = require("playwright");
// node render.js <dir> <host>...: renders teardown-<host>.png in <dir> for each
// <n>-page.png and <n>-pop.png that capture.js saved there, in the same order.
const [dir, ...hosts] = process.argv.slice(2);
const items = hosts.map((host, n) => [String(n), host]);
void (async () => {
  const b = await chromium.launch();
  const p = await b.newPage({
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 2,
  });
  for (const [n, url] of items) {
    await p.goto(`${require("node:url").pathToFileURL(dir).href}/teardown.html?n=${n}&url=${url}`);
    await p.waitForSelector("body[data-ready]");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({
      path: `${dir}/teardown-${url.replace(/\W+/g, "-")}.jpg`,
    });
  }
  await b.close();
})();
