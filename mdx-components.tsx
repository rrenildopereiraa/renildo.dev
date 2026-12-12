import type { MDXComponents } from "mdx/types";
import { mdxComponents } from "./src/components/mdx-components.tsx";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxComponents, ...components };
}
