import { IconArrowLeft } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DottedRule } from "@/components/dotted-rule.tsx";
import { Layout } from "@/components/layout.tsx";
import { DISPLAY_STYLE, MONO_STYLE } from "@/lib/fonts.ts";
import { OG_IMAGE } from "@/lib/metadata.ts";
import { getProjects } from "@/lib/projects.ts";

const DESCRIPTION = "Every public project I have created in my lifetime.";

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: { canonical: "/project" },
  openGraph: {
    type: "website",
    url: "/project",
    title: "Projects",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <Layout>
      <article className="pt:18">
        <Link
          href="/"
          className="d:if ai:c g:2 fs:xs td:none c:text-dim h:c:accent tp:c tdu:150"
          style={MONO_STYLE}
        >
          <IconArrowLeft size={13} stroke={2.2} />
          Home
        </Link>

        <h1 className="mt:5 mb:0 fs:3xl lh:2 tw:b c:text" style={DISPLAY_STYLE}>
          Projects
        </h1>
        <p className="mt:3 mb:8 fs:lg lh:4 tw:p c:text-dim">{DESCRIPTION}</p>

        <div className="d:g">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/project/${project.slug}`}
              className="d:b mx:-2 px:2 py:3 br:lg td:none tp:c tdu:150 h:bg:surface-2"
            >
              <span className="d:f ai:c g:4">
                <span className="fs:sm c:text">{project.title}</span>
                <DottedRule className="f:1" />
                <span className="fs:xs c:text-dim" style={MONO_STYLE}>
                  {project.createdAt.slice(0, 4)}
                </span>
              </span>
              <span className="d:b mt:1 fs:sm lh:4 c:text-dim">{project.description}</span>
            </Link>
          ))}
        </div>
      </article>
    </Layout>
  );
}
