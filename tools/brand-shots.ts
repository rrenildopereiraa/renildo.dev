// Captures the Product screenshots of every brand guide from the live pages.
// Run with `vp run brand:shots`, optionally followed by slugs to limit it.
import path from "node:path";
import { chromium } from "playwright";
import { BRAND_GUIDES } from "../src/brand/index.ts";

const only = process.argv.slice(2);
const guides = only.length ? BRAND_GUIDES.filter((g) => only.includes(g.slug)) : BRAND_GUIDES;

// PLAYWRIGHT_CHROMIUM points at a browser installed outside this project
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const guide of guides) {
  for (const shot of guide.screenshots) {
    await page.goto(shot.url, { waitUntil: "networkidle", timeout: 60_000 });
    // let entrance animations finish before the capture
    await page.waitForTimeout(4000);
    await page.screenshot({ path: path.join("public", shot.image) });
    console.log(`${guide.slug}: ${shot.image}`);
  }
}

await browser.close();
