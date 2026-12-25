import CodeBlock, { type CodeBlockTab } from "@/components/ui/code-block.tsx";
import { Tabs } from "@/previews/tabs/stylecent.tsx";

/** A component's code in its two stylings, behind the same tabs the post is about. */
export function PreviewCode({
  stylecent,
  modules,
}: {
  stylecent: CodeBlockTab[];
  modules: CodeBlockTab[];
}) {
  const block = (tabs: CodeBlockTab[]) => (
    <CodeBlock tabs={tabs} lineNumbers={false} maxLines={14} />
  );

  return (
    <div className="pt:2">
      <Tabs
        label="Styling"
        tabs={[
          { label: "Stylecent", content: block(stylecent) },
          { label: "CSS Modules", content: block(modules) },
        ]}
      />
    </div>
  );
}
