import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Layout } from "@/components/layout.tsx";
import { formatDate } from "@/lib/date.ts";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { postOgImage } from "@/lib/metadata.ts";
import { getPost, POSTS } from "@/lib/posts.ts";
import { site } from "@/site.config.ts";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  const images = [postOgImage(post)];
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.createdAt,
      authors: [site.name],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <Layout>
      <article>
        <header className="pt:12 @sm:pt:22">
          <h1 className="m:0 fs:4xl lh:1 tw:b c:text @sm:fs:5xl" style={DISPLAY_STYLE}>
            {post.title}
          </h1>
          <time
            dateTime={post.createdAt}
            className="d:b mt:5 fs:xs lh:4 c:text-dim"
            style={MONO_STYLE}
          >
            {formatDate(post.createdAt)}
          </time>
        </header>
        <post.Content />
      </article>
    </Layout>
  );
}
