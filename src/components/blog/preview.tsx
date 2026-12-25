import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { highlight } from "@/lib/highlight.tsx";
import { plainComponent, plainStyles } from "@/lib/plain-css.ts";
import type { PreviewName } from "@/previews/index.ts";
import { LivePreview } from "./live-preview.tsx";
import { PreviewPanel } from "./preview-panel.tsx";

type Source = { name: string; code: string };

/** Each version of a component, as the files a reader saves. */
async function readVersions(name: string): Promise<{ label: string; files: Source[] }[]> {
  const read = async (path: string) =>
    (await readFile(join(process.cwd(), "src/previews", name, path), "utf8")).trimEnd();

  const [stylecent, component, styles] = await Promise.all([
    read("stylecent.tsx"),
    read(`modules/${name}.tsx`),
    read(`modules/${name}.module.css`),
  ]);

  return [
    { label: "Stylecent", files: [{ name: `${name}.tsx`, code: stylecent }] },
    {
      label: "CSS",
      files: [
        { name: `${name}.tsx`, code: plainComponent(component, name) },
        { name: `${name}.css`, code: plainStyles(styles, name) },
      ],
    },
    {
      label: "CSS Modules",
      files: [
        { name: `${name}.tsx`, code: component },
        { name: `${name}.module.css`, code: styles },
      ],
    },
  ];
}

/** A live component and the source it runs from, ready to copy. */
export async function Preview({ name }: { name: PreviewName }) {
  const versions = await Promise.all(
    (await readVersions(name)).map(async ({ label, files }) => ({
      label,
      files: await Promise.all(
        files.map(async (file) => ({
          ...file,
          lines: await highlight(file.code, file.name.endsWith(".css") ? "css" : "tsx"),
        })),
      ),
    })),
  );

  return (
    <PreviewPanel versions={versions}>
      <LivePreview name={name} />
    </PreviewPanel>
  );
}
