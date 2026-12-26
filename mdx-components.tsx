import type { MDXComponents } from "mdx/types";
import { Preview } from "@/components/blog/preview.tsx";
import { SectionTitle } from "@/components/blog/section-title.tsx";

export function useMDXComponents(): MDXComponents {
  return { h2: SectionTitle, Preview };
}
