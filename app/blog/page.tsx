import type { Metadata } from "next";
import { Layout } from "@/components/layout.tsx";
import { PostList } from "@/components/post-list.tsx";
import { DISPLAY_STYLE } from "@/lib/fonts.ts";
import { OG_IMAGE } from "@/lib/metadata.ts";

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
      <div className="mt:12">
        <PostList heading="h2" />
      </div>
    </Layout>
  );
}
