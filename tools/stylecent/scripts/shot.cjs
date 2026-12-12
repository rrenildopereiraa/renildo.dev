const { chromium } = require("playwright");
void (async () => {
  const [file, out, w, h, scale = 2] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
  await p.goto("file://" + process.cwd() + "/scenes/" + file);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: out });
  await b.close();
})();
