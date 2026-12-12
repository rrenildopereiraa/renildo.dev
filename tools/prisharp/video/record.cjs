// node record.js <ext dir> <story file in ext> <site url> <site match> <out dir>
const { chromium } = require("playwright");
const fs = require("fs");
// node record.cjs <ext copy> <story file in it> <site url> <site host> <out dir> [<more site urls>...]
// The host is only for the reader: the story opens the popup on it. A story
// that shows more than one site gets each site's screenshot in
// window.siteShots, in the order given, and every site stays open in a tab
// so the popup can read it. Each site's tab gets the count Prisharp puts on
// its icon, read from the browser, in window.siteBadges.
// VIEWPORT=<width>x<height> sets the size the sites are seen at
// (1360x748 by default), for a story that shows a narrower window.
const [ext, story, site, , outDir, ...more] = process.argv.slice(2);
const FPS = 30;
const [VW, VH] = (process.env.VIEWPORT ?? "1360x748").split("x").map(Number);
void (async () => {
  fs.rmSync(`${outDir}/frames`, { recursive: true, force: true });
  fs.mkdirSync(`${outDir}/frames`, { recursive: true });
  const ctx = await chromium.launchPersistentContext("", {
    headless: true,
    channel: "chromium",
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
    viewport: { width: VW, height: VH },
    deviceScaleFactor: 2,
  });
  let [sw] = ctx.serviceWorkers();
  if (!sw) sw = await ctx.waitForEvent("serviceworker");
  const id = sw.url().split("/")[2];
  const origin = `chrome-extension://${id}`;

  const shots = [];
  for (const url of [site, ...more]) {
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2500);
    shots.push((await page.screenshot()).toString("base64"));
  }
  const siteShot = shots[0];

  const st = await ctx.newPage();
  await st.setViewportSize({ width: 1920, height: 1080 });
  await st.goto(`${origin}/stage.html`);
  await st.evaluate(() =>
    localStorage.setItem(
      "prisharp:settings",
      JSON.stringify({ showCopy: true, format: "markdown" }),
    ),
  );
  await st.addScriptTag({ url: `${origin}/${story}` });
  await st.evaluate(
    (b64) =>
      new Promise((r) => {
        const i = document.getElementById("site");
        i.onload = r;
        i.src = `data:image/png;base64,${b64}`;
      }),
    siteShot,
  );
  await st.evaluate((all) => {
    window.siteShots = all.map((b) => `data:image/png;base64,${b}`);
  }, shots);
  // the count on each site's icon, as the extension set it: wait until every
  // tab has one, or 20 seconds
  const hosts = [site, ...more].map((u) => new URL(u).host);
  const badges = await st.evaluate(async (hosts) => {
    const read = async () => {
      const tabs = await chrome.tabs.query({});
      return Promise.all(
        hosts.map(async (h) => {
          const tab = tabs.find((t) => t.url && new URL(t.url).host === h);
          return tab ? chrome.action.getBadgeText({ tabId: tab.id }) : "";
        }),
      );
    };
    for (let i = 0; i < 40; i++) {
      const b = await read();
      if (b.every(Boolean)) return b;
      await new Promise((r) => setTimeout(r, 500));
    }
    return read();
  }, hosts);
  console.log(
    "Counts on the icon:",
    hosts.map((h, i) => `${h} ${badges[i] || "(none)"}`).join(", "),
  );
  await st.evaluate((b) => {
    window.siteBadges = b;
  }, badges);
  await st.evaluate(() => document.fonts.ready);
  const duration = await st.evaluate(() => window.DURATION);

  const events = [];
  for (let n = 0; n < duration * FPS; n++) {
    const t = n / FPS;
    const ev = await st.evaluate((t) => window.seek(t), t);
    events.push(...ev);
    if (ev.length) {
      // let the real popup do what the click asked
      await st.waitForTimeout(250);
    }
    // after opening, wait for the popup to finish reading the page. A story
    // that opens the popup more than once marks each with an "open" event
    // and sets window.__want to the host it asked for.
    if (ev.some(([, k]) => k === "open")) {
      await st.waitForFunction(
        () => {
          const f = document.getElementById("frame");
          return (
            f.contentWindow?.location.search.includes(window.__want) &&
            f.contentDocument?.querySelector("#list:not([hidden]) li")
          );
        },
        null,
        { timeout: 30000 },
      );
      await st.waitForTimeout(300);
    }
    if (!more.length && t >= 1.45 && t < 1.45 + 1 / FPS) {
      await st.waitForFunction(
        () =>
          document.getElementById("frame").contentDocument?.querySelector("#list:not([hidden]) li"),
        null,
        { timeout: 30000 },
      );
    }
    if (
      ev.some(([, k]) => k === "click") &&
      t >= 3.5 &&
      t < 3.5 + 1 / FPS &&
      (await st.evaluate(() => typeof window.setMarkdown === "function"))
    ) {
      const text = await st.evaluate(() => window.__copied);
      await st.evaluate((x) => window.setMarkdown(x), text);
      fs.writeFileSync(`${outDir}/clipboard.txt`, text);
    }
    await st.evaluate((t) => window.seek(t), t);
    await st.screenshot({
      path: `${outDir}/frames/${String(n).padStart(5, "0")}.jpg`,
      type: "jpeg",
      quality: 94,
      scale: "css",
    });
  }
  fs.writeFileSync(`${outDir}/events.json`, JSON.stringify({ duration, events }));
  await ctx.close();
})();
