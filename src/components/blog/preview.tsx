import { readFile } from "node:fs/promises";
import { join } from "node:path";
import CodeBlock from "@/components/ui/code-block.tsx";
import { highlight } from "@/lib/highlight.tsx";
import type { PreviewName } from "@/previews/index.ts";
import { LivePreview } from "./live-preview.tsx";

/** The files in a preview's folder that show as code, one per tab. */
const TABS = [
  { label: "Stylecent", file: "stylecent.tsx" },
  { label: "Plain CSS", file: "plain.tsx" },
];

/** A live component with the source it runs from under it, ready to copy. */
export async function Preview({ name }: { name: PreviewName }) {
  const tabs = await Promise.all(
    TABS.map(async ({ label, file }) => {
      const source = await readFile(join(process.cwd(), "src/previews", name, file), "utf8");
      const code = source.trimEnd();
      return { label, code, lines: await highlight(code) };
    }),
  );

  return (
    <div className="br:xl o:h bw:1 bs:s bc:border bg:surface">
      <LivePreview name={name} />
      <CodeBlock
        tabs={tabs}
        maxLines={14}
        shape="pill"
        lineNumbers={false}
        className="br:0 bw:0 bg:surface bs-o:none"
      />
    </div>
  );
}
