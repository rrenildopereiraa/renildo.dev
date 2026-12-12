import Link from "next/link";
import { LIFT } from "@/lib/colors.ts";
import { getProjects, type Project } from "@/lib/projects.ts";
import { ProjectIcon } from "./project-icon.tsx";

/**
 * Project cards, newest first, two to a row. A project with a preview image
 * shows it on top, so cards in a row match.
 */
export async function ProjectList() {
  const projects = await getProjects();

  return (
    <div className="d:g g:3 @sm:gtc:2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const preview = !!project.ogImage;

  return (
    <Link
      href={`/project/${project.slug}`}
      className="d:f fd:c br:xl o:h bw:1 bs:s bc:border bg:surface td:none c:text tp:a tdu:150 h:bc:accent/40 fv:os:s fv:oo:2 fv:oc:accent"
      style={{ boxShadow: `0 1px 2px ${LIFT}` }}
    >
      {preview ? (
        // biome-ignore lint/performance/noImgElement: served by the project's own site
        <img
          src={project.ogImage}
          alt=""
          loading="lazy"
          className="d:b w:100% of:c bbw:1 bs:s bc:border bg:surface-2"
          style={{ aspectRatio: "1200 / 630" }}
        />
      ) : null}
      <span className="d:f ai:s g:3 p:4">
        <ProjectIcon project={project} size={preview ? 10 : 8} />
        <span className="d:b min-w:0">
          <span className="d:b fw:600 fs:sm">{project.title}</span>
          <span className="d:b mt:1 fs:sm lh:4 c:text-dim">{project.description}</span>
        </span>
      </span>
    </Link>
  );
}
