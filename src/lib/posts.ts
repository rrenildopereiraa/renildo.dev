import type { MDXContent } from "mdx/types";
import Components from "@/content/posts/components.mdx";

export type Post = {
  slug: string;
  title: string;
  createdAt: string;
  Content: MDXContent;
};

/** Every post, newest first. */
export const POSTS: Post[] = [
  {
    slug: "components",
    title: "16 components made with Stylecent",
    createdAt: "2026-12-25",
    Content: Components,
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
