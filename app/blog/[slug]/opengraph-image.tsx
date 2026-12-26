import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard } from "@/components/og-card.tsx";
import { formatDate } from "@/lib/date.ts";
import { ogFonts } from "@/lib/og-fonts.ts";
import { getPost, POSTS } from "@/lib/posts.ts";
import { site } from "@/site.config.ts";

export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return new ImageResponse(
    <OgCard
      eyebrow={site.name}
      title={post.title}
      description={post.description}
      footnote={formatDate(post.createdAt)}
    />,
    { ...size, fonts: ogFonts() },
  );
}
