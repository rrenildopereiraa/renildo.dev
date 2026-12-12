const { chromium } = require("playwright");
const [ext, ...sites] = process.argv.slice(2);
void (async () => {
  const ctx = await chromium.launchPersistentContext("", {
    headless: true,
    channel: "chromium",
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
    viewport: { width: 1440, height: 900 },
  });
  let [sw] = ctx.serviceWorkers();
  if (!sw) sw = await ctx.waitForEvent("serviceworker");
  const id = sw.url().split("/")[2];
  for (const site of sites) {
    const host = new URL(site).hostname;
    const page = await ctx.newPage();
    try {
      await page.goto(site, { waitUntil: "networkidle", timeout: 30000 });
    } catch {}
    await page.waitForTimeout(1500);
    const pop = await ctx.newPage();
    await pop.goto(`chrome-extension://${id}/src/popup/popup.html?tab=${encodeURIComponent(host)}`);
    await pop.waitForTimeout(3500);
    const names = await pop
      .$$eval("#list li", (l) => l.map((x) => x.innerText.split("\n")[0].trim()))
      .catch(() => []);
    console.log(`${host}: ${names.join(", ") || "(nothing)"}`);
    await pop.close();
    await page.close();
  }
  await ctx.close();
})();
