import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { highlight } from "@/lib/highlight.tsx";
import type { PreviewName } from "@/previews/index.ts";
import { PreviewCode } from "./preview-code.tsx";
import { LivePreview } from "./live-preview.tsx";

/** The versions of each component. `path` is in the preview's folder, `name` what the reader saves it as. */
const versions = (name: string) => [
  { label: "Stylecent", files: [{ name: `${name}.tsx`, path: "stylecent.tsx" }] },
  {
    label: "CSS Modules",
    files: [
      { name: `${name}.tsx`, path: `modules/${name}.tsx` },
      { name: `${name}.module.css`, path: `modules/${name}.module.css` },
    ],
  },
];

/** A live component with the source it runs from under it, ready to copy. */
export async function Preview({ name }: { name: PreviewName }) {
  const code = await Promise.all(
    versions(name).map(async ({ label, files }) => ({
      label,
      files: await Promise.all(
        files.map(async (file) => {
          const source = await readFile(
            join(process.cwd(), "src/previews", name, file.path),
            "utf8",
          );
          const text = source.trimEnd();
          const lang = file.path.endsWith(".css") ? "css" : "tsx";
          return { name: file.name, code: text, lines: await highlight(text, lang) };
        }),
      ),
    })),
  );

  return (
    <div className="p:1 br:xl bw:1 bs:s bc:border bg:surface-2">
      <LivePreview name={name} />
      <PreviewCode versions={code} />
    </div>
  );
}
