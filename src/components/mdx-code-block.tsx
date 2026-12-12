import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import CodeBlock from "./ui/code-block.tsx";

type WithChildren = { children?: ReactNode };

/** The plain text of a highlighted tree, for the copy button. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<WithChildren>(node)) return textOf(node.props.children);
  return "";
}

/**
 * A Shiki `<pre>` from the MDX pipeline, drawn by the site's code block: the
 * highlighted lines stay as Shiki made them, and the copy button gets the text.
 */
export function MdxCodeBlock({ children }: WithChildren) {
  const code = Children.toArray(children).find(isValidElement) as
    | ReactElement<WithChildren>
    | undefined;
  const lines = Children.toArray(code?.props.children).filter(isValidElement);

  return (
    <div className="mt:0 mb:4">
      <CodeBlock code={textOf(lines).trimEnd() || textOf(code)} lines={lines} lineNumbers={false} />
    </div>
  );
}
