import type { Metadata } from "next";
import Link from "next/link";
import { Layout } from "@/components/layout.tsx";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { OG_IMAGE } from "@/lib/metadata.ts";
import { POSTS, postDate } from "@/lib/posts.ts";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "Blog", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "Blog", images: [OG_IMAGE] },
};

export default function BlogPage() {
  return (
    <Layout>
      <h1 className="m:0 pt:12 fs:4xl lh:1 tw:b c:text @sm:pt:22 @sm:fs:5xl" style={DISPLAY_STYLE}>
        Blog
      </h1>
      <ul className="m:0 mt:12 p:0 lst:none btw:1 bs:s bc:border">
        {POSTS.map((post) => (
          <li key={post.slug} className="bbw:1 bs:s bc:border">
            <Link
              href={`/blog/${post.slug}`}
              className="d:f ai:b jc:sb g:4 fw:w py:4 td:none c:text h:c:accent tp:c tdu:150 fv:os:s fv:ow:2 fv:oc:accent"
            >
              <h2 className="m:0 fw:600 ls:2 fs:sm">{post.title}</h2>
              <time dateTime={post.createdAt} className="fs:xs lh:4 c:text-dim" style={MONO_STYLE}>
                {postDate(post.createdAt)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
