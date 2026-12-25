import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { highlight } from "@/lib/highlight.tsx";
import type { PreviewName } from "@/previews/index.ts";
import { LivePreview } from "./live-preview.tsx";
import { PreviewCode } from "./preview-code.tsx";

/** A file as the reader saves it, highlighted. */
async function readTab(label: string, name: string, path: string) {
  const file = join(process.cwd(), "src/previews", name, path);
  const code = (await readFile(file, "utf8")).trimEnd();
  return { label, code, lines: await highlight(code, path.endsWith(".css") ? "css" : "tsx") };
}

/** A live component above the source it runs from. */
export async function Preview({ name }: { name: PreviewName }) {
  const [component, theme, modulesComponent, modulesStyles] = await Promise.all([
    readTab("Component", name, "stylecent.tsx"),
    readTab("Styles", name, "theme.mjs"),
    readTab("Component", name, `modules/${name}.tsx`),
    readTab("Styles", name, `modules/${name}.module.css`),
  ]);

  return (
    <div className="p:1 br:xxl bw:1 bs:s bc:border bg:surface-2">
      <LivePreview name={name} />
      <PreviewCode
        files={{ stylecent: [component, theme], modules: [modulesComponent, modulesStyles] }}
      />
    </div>
  );
}
