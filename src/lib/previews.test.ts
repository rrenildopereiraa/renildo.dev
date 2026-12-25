import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";

const PREVIEWS = "src/previews";
const names = readdirSync(PREVIEWS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

describe.each(names)("%s in CSS Modules", (name) => {
  const read = (file: string) => readFileSync(`${PREVIEWS}/${name}/modules/${file}`, "utf8");
  const component = read(`${name}.tsx`);
  const styles = read(`${name}.module.css`);
  const used = new Set([...component.matchAll(/styles\.(\w+)/g)].map((match) => match[1]));

  it("imports its own styles", () => {
    expect(component).toContain(`import styles from "./${name}.module.css";`);
  });

  it("styles every class it uses", () => {
    expect(used.size).toBeGreaterThan(0);
    for (const key of used) expect(styles).toMatch(new RegExp(`\\.${key}[^\\w-]`));
  });
});
