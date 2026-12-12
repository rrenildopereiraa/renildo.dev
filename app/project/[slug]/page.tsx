import { IconArrowLeft } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Layout } from "@/components/layout.tsx";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { OG_IMAGE } from "@/lib/metadata.ts";
import { getProjects, loadProject } from "@/lib/projects.ts";
import { site } from "@/site.config.ts";

const LONG_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) return {};

  const url = `/project/${project.slug}`;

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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [OG_IMAGE],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project || project.published === false) notFound();

  const { Content } = project;

  return (
    <Layout>
      <article className="pt:18">
        <Link
          href="/project"
          className="d:if ai:c g:2 fs:xs td:none c:text-dim h:c:accent tp:c tdu:150"
          style={MONO_STYLE}
        >
          <IconArrowLeft size={13} stroke={2.2} />
          Projects
        </Link>

        <h1 className="mt:5 mb:0 fs:3xl lh:2 tw:b c:text" style={DISPLAY_STYLE}>
          {project.title}
        </h1>
        <p className="mt:3 mb:0 fs:lg lh:4 tw:p c:text-dim">{project.description}</p>
        <p className="mt:3 mb:0 fs:xs c:text-dim" style={MONO_STYLE}>
          <time dateTime={project.createdAt}>{LONG_DATE.format(new Date(project.createdAt))}</time>
        </p>

        {project.ogImage ? (
          // biome-ignore lint/performance/noImgElement: the project's OG image is served by its own site
          <img
            src={project.ogImage}
            alt={`${project.title} preview`}
            width={1200}
            height={630}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="d:b w:100% h:auto mt:6 bw:1 bs:s bc:border br:lg"
          />
        ) : null}

        <div className="mt:8">
          <Content />
        </div>
      </article>
    </Layout>
  );
}
