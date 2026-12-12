const { chromium } = require("playwright");
const [ext, out, ...sites] = process.argv.slice(2);
void (async () => {
  const ctx = await chromium.launchPersistentContext("", {
    headless: true,
    channel: "chromium",
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  let [sw] = ctx.serviceWorkers();
  if (!sw) sw = await ctx.waitForEvent("serviceworker");
  const id = sw.url().split("/")[2];
  for (const [i, site] of sites.entries()) {
    const host = new URL(site).hostname;
    const page = await ctx.newPage();
    try {
      await page.goto(site, { waitUntil: "networkidle", timeout: 40000 });
    } catch {}
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${out}/${i}-page.png` });
    const pop = await ctx.newPage();
    await pop.setViewportSize({ width: 352, height: 600 });
    await pop.goto(`chrome-extension://${id}/src/popup/popup.html?tab=${encodeURIComponent(host)}`);
    await pop.waitForTimeout(4000);
    await pop.locator("body").screenshot({ path: `${out}/${i}-pop.png` });
    const n = await pop.$$eval("#list li", (l) => l.length);
    console.log(i, host, n);
    await pop.close();
    await page.close();
  }
  await ctx.close();
})();
