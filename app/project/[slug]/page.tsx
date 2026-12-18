import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBrandGuide } from "@/brand/index.ts";
import { BrandPage } from "@/components/brand/brand-page.tsx";
import { OG_IMAGE } from "@/lib/metadata.ts";
import { getProjects, loadProject } from "@/lib/projects.ts";
import { site } from "@/site.config.ts";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) return {};

  const url = `/project/${project.slug}`;
  const guide = getBrandGuide(project.slug);
  const images = guide ? [{ url: guide.openGraph.image, width: 1200, height: 630 }] : [OG_IMAGE];

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.description,
      publishedTime: project.createdAt,
      authors: [site.name],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project || project.published === false) notFound();

  const guide = getBrandGuide(project.slug);
  if (!guide) notFound();

  return <BrandPage guide={guide} createdAt={project.createdAt} />;
}
