import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, it } from "vite-plus/test";

const build = fileURLToPath(new URL("./build.mjs", import.meta.url));

// A file added to swipe/ without a rebuild would be missing from the gallery.
it("swipe/ matches its files", () => {
  const run = spawnSync(process.execPath, [build, "--check"], { encoding: "utf8" });
  expect(run.stderr).toBe("");
  expect(run.status).toBe(0);
});
