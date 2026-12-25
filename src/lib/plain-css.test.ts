import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { plainComponent, plainStyles } from "./plain-css.ts";

const PREVIEWS = "src/previews";
const names = readdirSync(PREVIEWS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

describe.each(names)("%s in plain CSS", (name) => {
  const read = (file: string) => readFileSync(`${PREVIEWS}/${name}/modules/${file}`, "utf8");
  const component = plainComponent(read(`${name}.tsx`), name);
  const styles = plainStyles(read(`${name}.module.css`), name);

  it("keeps nothing of CSS Modules", () => {
    expect(component).toContain(`import "./${name}.css";`);
    expect(component).not.toMatch(/styles|\.module\.css/);
  });

  it("styles every class it uses", () => {
    const used = component.match(new RegExp(`(?<=["\` ])${name}(-\\w+)?(?=["\` ])`, "g")) ?? [];
    expect(used.length).toBeGreaterThan(0);
    for (const className of used) expect(styles).toMatch(new RegExp(`\\.${className}[^\\w-]`));
  });
});
