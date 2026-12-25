import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { highlight } from "@/lib/highlight.tsx";
import type { PreviewName } from "@/previews/index.ts";
import { PreviewFrame } from "./preview-frame.tsx";

/** A file as the reader saves it, highlighted. */
async function readTab(label: string, path: string) {
  const code = (await readFile(join(process.cwd(), "src/previews", path), "utf8")).trimEnd();
  return { label, code, lines: await highlight(code, "tsx") };
}

/** A live component above the source it runs from, and the theme they all share. */
export async function Preview({ name }: { name: PreviewName }) {
  const files = await Promise.all([
    readTab("Component", `${name}/component.tsx`),
    readTab("Styles", "theme.mjs"),
  ]);

  return <PreviewFrame name={name} files={files} />;
}
