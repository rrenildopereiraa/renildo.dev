import type { MDXContent } from "mdx/types";
import TactileUi from "@/content/posts/tactile-ui.mdx";

export type Post = {
  slug: string;
  title: string;
  createdAt: string;
  Content: MDXContent;
};

/** Every post, newest first. */
export const POSTS: Post[] = [
  {
    slug: "tactile-ui",
    title: "Making a Tactile UI with Stylecent and Base UI",
    createdAt: "2026-12-25",
    Content: TactileUi,
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function postDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
