const { chromium } = require("playwright");
// node capture.cjs <ext> <out> <scenes.json>: for each scene, opens its site,
// then the real popup on it, set up as the scene says, and saves
// <n>-page.png and <n>-pop.png. A scene is
// { site, theme?, showCopy?, open?: "<technology>", inspect?: true, settings?: true }:
// `open` opens that technology's evidence, `inspect` then clicks its
// "Show on page", and `settings` opens the settings instead of the list.
const [ext, out, file] = process.argv.slice(2);
const scenes = require(require("path").resolve(file));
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
  for (const [i, s] of scenes.entries()) {
    const host = new URL(s.site).hostname;
    const page = await ctx.newPage();
    try {
      await page.goto(s.site, { waitUntil: "networkidle", timeout: 40000 });
    } catch {}
    await page.waitForTimeout(2500);
    const pop = await ctx.newPage();
    await pop.setViewportSize({ width: 352, height: 600 });
    const url = `chrome-extension://${id}/src/popup/popup.html?tab=${encodeURIComponent(host)}`;
    await pop.goto(url);
    await pop.evaluate(
      (v) => {
        localStorage.setItem("prisharp:settings", JSON.stringify(v));
      },
      {
        theme: s.theme ?? "light",
        showCopy: !!s.showCopy,
        format: "markdown",
        showInspect: true,
      },
    );
    await pop.goto(url);
    await pop.waitForTimeout(4000);
    if (s.open) {
      await pop.locator("#list button", { hasText: s.open }).first().click();
      await pop.waitForTimeout(600);
    }
    if (s.settings) {
      await pop.click("#open-settings");
      await pop.waitForTimeout(600);
    }
    if (s.inspect) {
      await pop.locator("#evidence button", { hasText: "Show on page" }).first().click();
      await page.waitForTimeout(900);
    }
    await page.screenshot({ path: `${out}/${i}-page.png` });
    // Chrome stops a popup at 600px tall and scrolls the rest, so a long
    // list is cut there, as it looks in the browser
    const h = await pop.evaluate(() => document.body.scrollHeight);
    await pop.screenshot({
      path: `${out}/${i}-pop.png`,
      clip: { x: 0, y: 0, width: 352, height: Math.min(h, 600) },
    });
    console.log(i, host, await pop.$$eval("#list li", (l) => l.length));
    await pop.close();
    await page.close();
  }
  await ctx.close();
})();
