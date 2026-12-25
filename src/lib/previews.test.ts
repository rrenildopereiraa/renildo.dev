import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import shared from "../previews/theme.mjs";
import site from "../../stylecent.config.mjs";

const PREVIEWS = "src/previews";
const names = readdirSync(PREVIEWS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

// what the site has and the shared theme leaves out
const missing = (kind: "colors" | "boxShadow") =>
  Object.keys(site.theme?.[kind] ?? {}).filter((key) => !(key in (shared.theme?.[kind] ?? {})));

describe("the shared theme", () => {
  it("is the site's own", () => {
    expect(site.theme?.colors).toMatchObject(shared.theme?.colors ?? {});
    expect(site.theme?.easings).toMatchObject(shared.theme?.easings ?? {});
    expect(site.theme?.boxShadow).toMatchObject(shared.theme?.boxShadow ?? {});
  });
});

describe.each(names)("%s", (name) => {
  const code = readFileSync(`${PREVIEWS}/${name}/component.tsx`, "utf8");

  it("needs nothing the shared theme does not have", () => {
    for (const color of missing("colors")) {
      expect(code).not.toMatch(new RegExp(`\\b(bg|c|bc|oc|s|f):${color}(?![\\w-])`));
    }
    for (const shadow of missing("boxShadow")) expect(code).not.toContain(`bs-o:${shadow}`);
  });

  it("imports only React and Base UI", () => {
    for (const [, from] of code.matchAll(/from "([^"]+)"/g)) {
      expect(from).toMatch(/^(react|@base-ui\/react\/.+)$/);
    }
  });
});
