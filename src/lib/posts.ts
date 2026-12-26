import type { MDXContent } from "mdx/types";
import TactileUi from "@/content/posts/tactile-ui.mdx";

export type Post = {
  slug: string;
  title: string;
  /** Shown in search results and link previews, never on the page. */
  description: string;
  createdAt: string;
  Content: MDXContent;
};

/** Every post, newest first. */
export const POSTS: Post[] = [
  {
    slug: "tactile-ui",
    title: "Making a Tactile UI with Stylecent and Base UI",
    description:
      "Buttons, charts, messages and an onboarding flow you can press and play with. Try each one live, then copy its code.",
    createdAt: "2026-12-25",
    Content: TactileUi,
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
